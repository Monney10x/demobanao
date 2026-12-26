import dns from "node:dns/promises";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import express from "express";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const SITE_DIR = path.join(__dirname, "site");
const BRAND_PATH = path.join(__dirname, "brand.json");
const RAW_UPSTREAM = (process.env.DEMOBANAO_SERVER_URL || "https://raju124-demobanao.hf.space").trim();

function resolveUpstreamOrigin(raw) {
  try {
    const u = new URL(raw);
    if (u.protocol === "https:" || u.protocol === "http:") {
      return u.origin + u.pathname.replace(/\/+$/, "");
    }
  } catch {
    // Fall through to default
  }
  return "https://raju124-demobanao.hf.space";
}

const UPSTREAM_SERVER = resolveUpstreamOrigin(RAW_UPSTREAM);

const DEFAULT_BRAND = {
  name: "DemoBanao",
  primary: "#ff7a1a",
  accent: "#ffb020",
  background: "#0b0e17",
  font: "Inter,system-ui,'Segoe UI',Roboto,sans-serif",
};

function loadBrand() {
  try {
    const parsed = JSON.parse(fs.readFileSync(BRAND_PATH, "utf-8"));
    return { ...DEFAULT_BRAND, ...parsed };
  } catch {
    return { ...DEFAULT_BRAND };
  }
}

const ALLOWED_LANGS = new Set(["hi", "en"]);
const ALLOWED_ASPECTS = new Set(["16:9", "9:16", "1:1"]);
const ALLOWED_MUSIC = new Set(["none", "subtle", "calm", "upbeat", "cinematic", "happy"]);
const ALLOWED_BG = new Set(["auto", "raat", "baingani", "neela", "hara", "sunset", "safed"]);
const ALLOWED_FONTS = new Set(["modern", "serif", "mono", "bolditalic"]);
const ALLOWED_TEXT_COLORS = new Set([
  "default",
  "safed",
  "peela",
  "narangi",
  "hara",
  "gulabi",
  "neela",
  "kala",
]);
const ALLOWED_TEXT_SIZES = new Set(["chhota", "normal", "bada"]);
const ALLOWED_MOCKUPS = new Set(["browser", "mobile", "none"]);
const ALLOWED_LENGTHS = new Set([15, 30, 60]);

const SESSION_RE = /^[a-zA-Z0-9_-]{4,80}$/;

// In-memory store for lightweight local Gradio-compatible jobs (e.g. server_check)
const localJobs = new Map();
const MAX_LOCAL_JOBS = 200;

function recordLocalJob(session, value) {
  if (localJobs.size >= MAX_LOCAL_JOBS) {
    const oldestKey = localJobs.keys().next().value;
    if (oldestKey !== undefined) localJobs.delete(oldestKey);
  }
  localJobs.set(session, { ...value, createdAt: Date.now() });
}

// Periodically prune stale local jobs
setInterval(() => {
  const cutoff = Date.now() - 10 * 60 * 1000;
  for (const [k, v] of localJobs.entries()) {
    if (v.createdAt < cutoff) localJobs.delete(k);
  }
}, 5 * 60 * 1000).unref();

// ---------------------------------------------------------------- URL validation (SSRF guard)
function ipv4ToInt(ip) {
  const parts = ip.split(".").map((n) => Number(n));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return null;
  }
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
}

function isPublicIpv4(ip) {
  const n = ipv4ToInt(ip);
  if (n === null) return false;
  const inRange = (cidrBase, prefix) => {
    const base = ipv4ToInt(cidrBase);
    const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    return (n & mask) === (base & mask);
  };
  if (inRange("0.0.0.0", 8)) return false;
  if (inRange("10.0.0.0", 8)) return false;
  if (inRange("100.64.0.0", 10)) return false; // CGNAT
  if (inRange("127.0.0.0", 8)) return false;
  if (inRange("169.254.0.0", 16)) return false; // Link-local / cloud metadata
  if (inRange("172.16.0.0", 12)) return false;
  if (inRange("192.0.0.0", 24)) return false;
  if (inRange("192.0.2.0", 24)) return false;
  if (inRange("192.168.0.0", 16)) return false;
  if (inRange("198.18.0.0", 15)) return false;
  if (inRange("198.51.100.0", 24)) return false;
  if (inRange("203.0.113.0", 24)) return false;
  if (inRange("224.0.0.0", 4)) return false; // Multicast
  if (inRange("240.0.0.0", 4)) return false; // Reserved + broadcast
  return true;
}

function isPublicIp(rawIp) {
  const ip = rawIp.toLowerCase();
  const ver = net.isIP(ip);
  if (ver === 4) return isPublicIpv4(ip);
  if (ver !== 6) return false;

  // IPv4-mapped IPv6 (e.g. ::ffff:127.0.0.1 or ::ffff:7f00:1)
  if (ip.startsWith("::ffff:")) {
    const tail = ip.slice(7);
    if (net.isIP(tail) === 4) return isPublicIpv4(tail);
    const hexMatch = tail.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
    if (hexMatch) {
      const hi = parseInt(hexMatch[1], 16);
      const lo = parseInt(hexMatch[2], 16);
      const mapped = `${(hi >> 8) & 255}.${hi & 255}.${(lo >> 8) & 255}.${lo & 255}`;
      return isPublicIpv4(mapped);
    }
    return false;
  }

  // Loopback, unspecified, link-local, unique-local, multicast
  if (ip === "::" || ip === "::1") return false;
  if (ip.startsWith("fc") || ip.startsWith("fd")) return false; // fc00::/7
  if (/^fe[89ab]/.test(ip)) return false; // fe80::/10
  if (ip.startsWith("ff")) return false; // ff00::/8
  if (ip.startsWith("2001:db8:")) return false; // Documentation
  return true;
}

async function validatePublicUrl(rawUrl) {
  if (typeof rawUrl !== "string") {
    throw new Error("Only http and https website links work");
  }
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2000) {
    throw new Error("That link looks wrong or is too long");
  }
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error("That link looks wrong, paste the full link with https://");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only http and https website links work");
  }
  if (parsed.username || parsed.password) {
    throw new Error("Do not paste a password link, use a public link");
  }
  const rawHost = parsed.hostname.toLowerCase();
  const host = rawHost.startsWith("[") && rawHost.endsWith("]") ? rawHost.slice(1, -1) : rawHost;
  if (
    host === "localhost" ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".lan") ||
    (net.isIP(host) === 0 && !host.includes("."))
  ) {
    throw new Error("That is a private or local link, paste a public website link");
  }
  if (net.isIP(host) !== 0) {
    if (!isPublicIp(host)) {
      throw new Error("That is a private network link, paste a public website link");
    }
    return parsed.href;
  }

  let addresses;
  try {
    addresses = await dns.lookup(host, { all: true, verbatim: true });
  } catch {
    throw new Error("Website address could not be resolved");
  }
  if (!addresses || addresses.length === 0) {
    throw new Error("Website address could not be resolved");
  }
  for (const entry of addresses) {
    if (!isPublicIp(entry.address)) {
      throw new Error("That is a private network link, paste a public website link");
    }
  }
  return parsed.href;
}

// ---------------------------------------------------------------- Page parser & script builder (ported from server/pipeline.py)
function decodeHtmlEntities(str) {
  return String(str || "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : "";
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const n = parseInt(hex, 16);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : "";
    });
}

function stripTags(html) {
  return decodeHtmlEntities(
    String(html || "")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim();
}

function parsePageHtml(html) {
  const clean = String(html || "")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ");

  const titleMatch = clean.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? stripTags(titleMatch[1]) : "";

  let description = "";
  const metaMatches = clean.matchAll(/<meta\b[^>]*>/gi);
  for (const m of metaMatches) {
    const tag = m[0];
    const nameMatch = tag.match(/\bname\s*=\s*["']([^"']+)["']/i);
    const contentMatch = tag.match(/\bcontent\s*=\s*["']([^"']+)["']/i);
    if (nameMatch && nameMatch[1].toLowerCase() === "description" && contentMatch) {
      description = decodeHtmlEntities(contentMatch[1]).replace(/\s+/g, " ").trim();
      break;
    }
  }

  const headings = [];
  for (const m of clean.matchAll(/<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const text = stripTags(m[2]);
    if (text.length > 3 && text.length < 90) headings.push(text);
  }

  const paras = [];
  for (const m of clean.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = stripTags(m[1]);
    if (text.length > 40) paras.push(text);
  }

  const buttons = [];
  const btnSet = new Set();
  for (const m of clean.matchAll(/<(a|button)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const text = stripTags(m[2]);
    if (text.length > 1 && text.length < 40 && !btnSet.has(text)) {
      btnSet.add(text);
      buttons.push(text);
    }
  }

  return { title, description, headings, paras, buttons };
}

function findCta(buttons) {
  const patterns = [
    /\b(?:create|join|get started|sign\s?up|register)\b/i,
    /\b(?:start|try|buy|download|book)\b/i,
    /\b(?:log\s?in|sign\s?in)\b/i,
  ];
  for (const pat of patterns) {
    for (const b of buttons) {
      if (pat.test(b)) return b;
    }
  }
  return null;
}

function templateScript(parser, url, lang) {
  const host = new URL(url).hostname;
  const rawName = (parser.title || "").split("|")[0].split("—")[0].trim();
  const name = rawName || host;

  const heads = [];
  const seen = new Set();
  for (const h of parser.headings) {
    const low = h.toLowerCase();
    if (!seen.has(low) && low !== name.toLowerCase()) {
      seen.add(low);
      heads.push(h);
    }
  }
  const topHeads = heads.slice(0, 4);

  let desc = (parser.description || "").trim();
  if (desc.length > 160) {
    desc = desc.slice(0, 157).replace(/\s+\S*$/, "") + "…";
  }

  let para = "";
  for (const p of parser.paras) {
    if (
      p.length > 40 &&
      p.length < 220 &&
      !/notice|fallback|javascript|cookie|enable|browser/i.test(p)
    ) {
      para = p;
      break;
    }
  }

  const cta = findCta(parser.buttons);
  const hi = lang === "hi";
  const scenes = [];

  let hookNarr;
  if (desc) {
    hookNarr = hi
      ? `Ye hai ${name}. Page par likha hai — ${desc}`
      : `This is ${name}. The page says: ${desc}`;
  } else if (topHeads.length) {
    hookNarr = hi
      ? `Ye hai ${name}. Page ki pehli heading hai — ${topHeads[0]}.`
      : `This is ${name}. The first heading on the page is: ${topHeads[0]}.`;
  } else {
    hookNarr = hi
      ? `Ye hai ${name}, ${host} par. Chaliye dekhte hain is page par kya hai.`
      : `This is ${name}, at ${host}. Let's see what is on this page.`;
  }
  scenes.push({ type: "hook", headline: name, sub: host, narration: hookNarr });

  const siteNarr = topHeads.length
    ? hi
      ? `Ye rahi asal website. Screen par heading dikh rahi hai — ${topHeads[0]}. Neeche scroll karke poora page dekh sakte hain.`
      : `Here is the real website. The heading on screen reads: ${topHeads[0]}. Scroll down to see the full page.`
    : hi
      ? "Ye rahi asal website, jaise browser me dikhegi. Neeche scroll karke dekhiye."
      : "Here is the real website, as it looks in the browser. Scroll down to see more.";
  scenes.push({
    type: "site",
    headline: hi ? "Ye rahi asal website" : "Here is the real website",
    focus: "scroll",
    caption: (hi ? "Asal site — " : "The real site — ") + host,
    narration: siteNarr,
  });

  if (topHeads.length >= 2) {
    const items = topHeads.slice(0, 3);
    scenes.push({
      type: "pills",
      headline: hi ? "Page par ye likha hai" : "Written on the page",
      items,
      narration: hi
        ? `${name} ke page par ye heading hain — ${items.join(", ")}.`
        : `The headings on the ${name} page are: ${items.join(", ")}.`,
    });
  }

  if (para) {
    scenes.push({
      type: "card",
      headline: hi ? "Page par saaf likha hai" : "In the page's own words",
      card_title: name,
      items: [para.slice(0, 90)],
      narration: hi ? `Page par likha hai — ${para}` : `The page says: ${para}`,
    });
  }

  if (cta) {
    scenes.push({
      type: "site",
      headline: hi ? `"${cta}" button` : `The "${cta}" button`,
      focus: "zoom",
      caption: hi ? `Button ka naam: ${cta}` : `Button name: ${cta}`,
      narration: hi
        ? `Page par "${cta}" naam ka button dikh raha hai. Aage badhna ho to wahi button hai.`
        : `There is a button on the page called "${cta}". That is where you would go next.`,
    });
  }

  const rest = topHeads.slice(3);
  if (rest.length) {
    scenes.push({
      type: "card",
      headline: hi ? "Aur ye bhi likha hai" : "Also on the page",
      card_title: name,
      items: rest,
      narration: hi
        ? `Page par ye bhi likha hai — ${rest.join(", ")}.`
        : `Also written on the page: ${rest.join(", ")}.`,
    });
  }

  scenes.push({
    type: "end",
    headline: name,
    sub: host,
    narration: hi
      ? `To ye tha ${name} ka chhota sa demo. Link screen par hai, khud jaa kar dekho.`
      : `That was a quick demo of ${name}. The link is on screen — go take a look.`,
  });

  return { name, scenes };
}

async function fetchPublicHtml(initialUrl) {
  let currentUrl = await validatePublicUrl(initialUrl);
  const maxRedirects = 4;
  for (let hop = 0; hop <= maxRedirects; hop++) {
    const res = await fetch(currentUrl, {
      redirect: "manual",
      headers: { "User-Agent": "Mozilla/5.0 DemoBanao/2.0" },
      signal: AbortSignal.timeout(15000),
    });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location");
      if (!loc) throw new Error("Redirect without location header");
      const nextUrl = new URL(loc, currentUrl).href;
      currentUrl = await validatePublicUrl(nextUrl);
      continue;
    }
    if (!res.ok) {
      throw new Error(`Website responded with status ${res.status}`);
    }
    const contentLength = Number(res.headers.get("content-length") || 0);
    if (contentLength > 3_000_000) {
      throw new Error("Website page is too large to analyze");
    }
    const reader = res.body?.getReader();
    if (!reader) return { url: currentUrl, html: "" };
    const chunks = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > 3_000_000) {
        await reader.cancel();
        throw new Error("Website page is too large to analyze");
      }
      chunks.push(value);
    }
    const buf = Buffer.concat(chunks.map((c) => Buffer.from(c)));
    return { url: currentUrl, html: buf.toString("utf-8") };
  }
  throw new Error("Too many redirects");
}

function rewriteRelativeFileUrls(payload) {
  if (!payload || !payload.output || !Array.isArray(payload.output.data)) return payload;
  const absolutize = (u) => {
    if (typeof u === "string" && u.startsWith("/")) {
      return UPSTREAM_SERVER + u;
    }
    return u;
  };
  for (const item of payload.output.data) {
    if (item && typeof item === "object") {
      if (typeof item.url === "string") item.url = absolutize(item.url);
      if (item.video && typeof item.video === "object" && typeof item.video.url === "string") {
        item.video.url = absolutize(item.video.url);
      }
    }
  }
  return payload;
}

// ---------------------------------------------------------------- Express app
const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "64kb" }));

app.get(["/health", "/api/health"], (_req, res) => {
  res.json({
    ok: true,
    service: "demobanao",
    upstreamConfigured: Boolean(UPSTREAM_SERVER),
  });
});

app.get("/api/brand", (_req, res) => {
  res.json(loadBrand());
});

app.post("/api/script", async (req, res) => {
  try {
    const rawUrl = req.body?.url;
    const lang = ALLOWED_LANGS.has(req.body?.lang) ? req.body.lang : "hi";
    const { url, html } = await fetchPublicHtml(rawUrl);
    const parsed = parsePageHtml(html);
    const { name, scenes } = templateScript(parsed, url, lang);
    res.json({ name, url, lang, scenes });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Could not analyze page" });
  }
});

// Gradio-compatible config metadata (mirrors server/app.py: 0=server_check, 1=make_video)
app.get(["/config", "/gradio_api/config"], (_req, res) => {
  res.json({
    title: "DemoBanao — Website se demo video, FREE",
    mode: "blocks",
    proxy_upstream: UPSTREAM_SERVER,
    dependencies: [
      { id: 0, api_name: "server_check" },
      { id: 1, api_name: "make_video" },
    ],
  });
});

// Gradio-compatible queue join endpoint
app.post("/gradio_api/queue/join", async (req, res) => {
  const { data, fn_index, session_hash } = req.body || {};
  if (typeof session_hash !== "string" || !SESSION_RE.test(session_hash)) {
    return res.status(400).json({ error: "Invalid session hash" });
  }

  // fn_index 0: server_check
  if (fn_index === 0) {
    const eventId = crypto.randomBytes(8).toString("hex");
    recordLocalJob(session_hash, {
      type: "server_check",
      eventId,
      message: `Node.js server is running. Video rendering upstream: ${UPSTREAM_SERVER}`,
    });
    return res.json({ event_id: eventId });
  }

  // fn_index 3: generate script (3 fields: [url, lang, length])
  if (fn_index === 3) {
    if (!Array.isArray(data) || data.length < 3) {
      return res.status(400).json({ error: "Invalid script request payload" });
    }
    let scriptUrl;
    try {
      scriptUrl = await validatePublicUrl(data[0]);
    } catch (err) {
      return res.status(400).json({ error: err instanceof Error ? err.message : "Invalid website link" });
    }
    const scriptLenNum = Number(data[2]);
    const scriptForward = [
      scriptUrl,
      ALLOWED_LANGS.has(data[1]) ? data[1] : "hi",
      ALLOWED_LENGTHS.has(scriptLenNum) ? scriptLenNum : 60,
    ];
    try {
      const upstreamRes = await fetch(`${UPSTREAM_SERVER}/gradio_api/queue/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: scriptForward,
          fn_index: 3,
          session_hash,
        }),
        signal: AbortSignal.timeout(25000),
      });
      const text = await upstreamRes.text();
      if (!upstreamRes.ok) {
        return res.status(502).json({
          error: `Upstream video server returned ${upstreamRes.status}`,
        });
      }
      let json;
      try {
        json = JSON.parse(text);
      } catch {
        return res.status(502).json({ error: "Upstream video server returned invalid JSON" });
      }
      return res.json(json);
    } catch {
      return res.status(503).json({
        error: "Video rendering server is currently unreachable or waking up. Please try again in a moment.",
      });
    }
  }

  // fn_index 1 (10 fields), fn_index 2 (11 fields), or fn_index 4 (12 fields w/ edited script packet)
  if ((fn_index !== 1 && fn_index !== 2 && fn_index !== 4) || !Array.isArray(data) || data.length < 5) {
    return res.status(400).json({ error: "Invalid request payload" });
  }
  if (fn_index === 4 && data.length < 12) {
    return res.status(400).json({ error: "Script packet is required for video generation" });
  }

  let validatedUrl;
  try {
    validatedUrl = await validatePublicUrl(data[0]);
  } catch (err) {
    return res.status(400).json({ error: err instanceof Error ? err.message : "Invalid website link" });
  }

  const parsedLen = Number(data[10]);
  const safeLen = ALLOWED_LENGTHS.has(parsedLen) ? parsedLen : 60;

  const sanitizedData = [
    validatedUrl,
    ALLOWED_LANGS.has(data[1]) ? data[1] : "hi",
    ALLOWED_ASPECTS.has(data[2]) ? data[2] : "16:9",
    ALLOWED_MUSIC.has(data[3]) ? data[3] : "subtle",
    Boolean(data[4]),
    ALLOWED_BG.has(data[5]) ? data[5] : "auto",
    ALLOWED_FONTS.has(data[6]) ? data[6] : "modern",
    ALLOWED_TEXT_COLORS.has(data[7]) ? data[7] : "default",
    ALLOWED_TEXT_SIZES.has(data[8]) ? data[8] : "normal",
    ALLOWED_MOCKUPS.has(data[9]) ? data[9] : "browser",
  ];

  // Validate script packet size for fn_index 4 (allow object, array, or string up to 250KB)
  let scriptPacket;
  if (fn_index === 4) {
    scriptPacket = data[11];
    const packetType = typeof scriptPacket;
    if (scriptPacket === null || (packetType !== "string" && packetType !== "object")) {
      return res.status(400).json({ error: "Invalid script packet format" });
    }
    try {
      const serialized = packetType === "string" ? scriptPacket : JSON.stringify(scriptPacket);
      if (!serialized || serialized.length > 250000) {
        return res.status(400).json({ error: "Script packet size is invalid" });
      }
    } catch {
      return res.status(400).json({ error: "Invalid script packet" });
    }
  }

  // Match legacy 5-item fallback, 11-item fn_index 2, or 12-item fn_index 4 with script packet
  const forwardData =
    fn_index === 4
      ? [...sanitizedData, safeLen, scriptPacket]
      : data.length === 5
        ? sanitizedData.slice(0, 5)
        : fn_index === 2 || data.length >= 11
          ? [...sanitizedData, safeLen]
          : sanitizedData;

  try {
    const upstreamRes = await fetch(`${UPSTREAM_SERVER}/gradio_api/queue/join`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: forwardData,
        fn_index,
        session_hash,
      }),
      signal: AbortSignal.timeout(25000),
    });

    const text = await upstreamRes.text();
    if (!upstreamRes.ok) {
      return res.status(502).json({
        error: `Upstream video server returned ${upstreamRes.status}`,
      });
    }
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      return res.status(502).json({ error: "Upstream video server returned invalid JSON" });
    }
    return res.json(json);
  } catch (err) {
    return res.status(503).json({
      error: "Video rendering server is currently unreachable or waking up. Please try again in a moment.",
    });
  }
});

// Gradio-compatible SSE queue data endpoint
app.get("/gradio_api/queue/data", async (req, res) => {
  const session = req.query.session_hash;
  if (typeof session !== "string" || !SESSION_RE.test(session)) {
    return res.status(400).json({ error: "Invalid session hash" });
  }

  // Handle local server_check job
  const localJob = localJobs.get(session);
  if (localJob) {
    localJobs.delete(session);
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    const payload = {
      msg: "process_completed",
      event_id: localJob.eventId,
      success: true,
      output: { data: [localJob.message] },
    };
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
    return res.end();
  }

  const controller = new AbortController();
  req.on("close", () => controller.abort());

  try {
    const upstreamRes = await fetch(
      `${UPSTREAM_SERVER}/gradio_api/queue/data?session_hash=${encodeURIComponent(session)}`,
      {
        headers: { Accept: "text/event-stream" },
        signal: controller.signal,
      }
    );

    if (!upstreamRes.ok || !upstreamRes.body) {
      return res.status(502).json({ error: `Upstream status stream failed (${upstreamRes.status})` });
    }

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    const reader = upstreamRes.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const blocks = buffer.split("\n\n");
      buffer = blocks.pop() || "";

      for (const block of blocks) {
        const trimmed = block.trim();
        if (!trimmed.startsWith("data:")) {
          res.write(block + "\n\n");
          continue;
        }
        try {
          const parsed = JSON.parse(trimmed.slice(5).trim());
          if (parsed.msg === "process_completed") {
            rewriteRelativeFileUrls(parsed);
          }
          res.write(`data: ${JSON.stringify(parsed)}\n\n`);
        } catch {
          res.write(block + "\n\n");
        }
      }
    }

    if (buffer.trim()) {
      res.write(buffer + "\n\n");
    }
    res.end();
  } catch (err) {
    if (controller.signal.aborted) return;
    if (!res.headersSent) {
      return res.status(502).json({ error: "Connection to upstream video server was interrupted." });
    }
    res.write(
      `data: ${JSON.stringify({
        msg: "process_completed",
        success: false,
        output: { error: "Connection to the video server broke. Try again." },
      })}\n\n`
    );
    res.end();
  }
});

// Static frontend files (site/index.html, site/dashboard.html)
app.use(express.static(SITE_DIR, { extensions: ["html"] }));

app.get(["/", "/editor", "/studio"], (_req, res) => {
  res.sendFile(path.join(SITE_DIR, "index.html"));
});

// Fallback JSON error handler
app.use((err, _req, res, _next) => {
  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body" });
  }
  console.error("[DemoBanao] Unhandled error:", err?.message || err);
  return res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, HOST, () => {
  console.log(`[DemoBanao] Running at http://${HOST}:${PORT} (upstream: ${UPSTREAM_SERVER})`);
});
