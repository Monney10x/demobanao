#!/usr/bin/env python3
"""DemoBanao pipeline v5: website URL -> animated motion-graphic demo MP4.

Process (InstaDemo-jaisa flow, apna design/code):
  link paste -> page analyze -> scene script (editable JSON) ->
  Hindi/English narration (edge-tts free, word timing ke saath; fallback gTTS) ->
  HTML scene templates headless Chromium me frame-by-frame render ->
  ffmpeg se final MP4. Paid API ek bhi nahi.

Scene types: hook (bada text), site (ASAL website screenshot browser-frame me,
zoom/scroll/cursor editing + card overlay), pills, card, beforeafter, end.
Asal page pehle fetch karke apne Chromium me render hota hai (assets inline,
scroll animation + asal button par cursor click); na bane to free Microlink
screenshot, phir bhi na mile to banaye hue scene. Sach: ye live recording
nahi, asal page ka render hai — asal recording site par tab-capture se hoti hai. Card pop-bounce, scene transition fade/slide,
shabd ek-ek karke, aur generated whoosh/pop/click sound effect bhi hain.
Har scene ki lambai uski narration ke audio time se set hoti hai, aur
headline ke shabd audio ke word-timing par highlight hote hain.

Usage:
  python3 pipeline.py <url> [--lang hi|en] [--out file.mp4]
  python3 pipeline.py <url> --script scenes.json --out file.mp4   # apni script
  python3 pipeline.py <url> --script-out scenes.json              # sirf script banao, edit karo
  python3 pipeline.py <url> --brand brand.json --aspect 9:16 --music subtle
  python3 pipeline.py --order order.json   # Studio se aaya pura order (url andar)
Brand Kit: brand.json {name, primary, accent, background, font} — scene rang badalte hain.
Music: apne code se generated free pad (koi paid/copyright track nahi), awaz ke neeche.
"""
import argparse, asyncio, json, math, os, re, struct, subprocess, sys, tempfile, wave
from html.parser import HTMLParser
from urllib.parse import urlparse

import requests

FPS = 20
ASPECTS = {"16:9": (1280, 720), "9:16": (720, 1280), "1:1": (960, 960)}
DEFAULT_BRAND = {"name": "DemoBanao", "primary": "#ff7a1a", "accent": "#ffb020",
                 "background": "#0b0e17", "font": "Inter,system-ui,'Segoe UI',Roboto,sans-serif"}
# Edit options (video ready hone ke baad site ke Edit panel se badalte hain).
# Background: 6 style. txt/sub us background par padhne layak rang.
BG_STYLES = {
    "raat":    {"css": "radial-gradient(900px 600px at 85% -10%,#1d2745 0%,#0b0e17 55%)",
                "txt": "#eef1f8", "sub": "#9aa6c2"},
    "baingani": {"css": "linear-gradient(140deg,#34105e 0%,#140726 60%,#20083d 100%)",
                 "txt": "#f5efff", "sub": "#c9b8ec"},
    "neela":   {"css": "linear-gradient(160deg,#07306b 0%,#04101f 68%)",
                "txt": "#eaf4ff", "sub": "#a8c8ec"},
    "hara":    {"css": "linear-gradient(160deg,#07402a 0%,#04150c 68%)",
                "txt": "#eafff2", "sub": "#a3d9b8"},
    "sunset":  {"css": "linear-gradient(150deg,#571238 0%,#1c0716 55%,#421806 100%)",
                "txt": "#fff2e8", "sub": "#ecbfa8"},
    "safed":   {"css": "linear-gradient(160deg,#ffffff 0%,#e6ebf6 100%)",
                "txt": "#141a2a", "sub": "#4a5570"},
}
# Font: HF par fonts-noto pakka hai, isliye Noto parivar hi rakha hai.
FONT_STYLES = {
    "modern":     {"css": "'Noto Sans',system-ui,'Segoe UI',Roboto,sans-serif", "style": "normal"},
    "serif":      {"css": "'Noto Serif',Georgia,serif", "style": "normal"},
    "mono":       {"css": "'Noto Sans Mono','DejaVu Sans Mono',monospace", "style": "normal"},
    "bolditalic": {"css": "'Noto Sans',system-ui,sans-serif", "style": "italic"},
}
TEXT_COLORS = {"default": None, "safed": "#ffffff", "peela": "#ffd60a",
               "narangi": "#ff8a3d", "hara": "#3ddc84", "gulabi": "#ff6bb5",
               "neela": "#4da3ff", "kala": "#141a2a"}
TEXT_SIZES = {"chhota": "0.82", "normal": "1", "bada": "1.16"}
MOCKUPS = ("browser", "mobile", "none")
MUSIC_STYLES = ("none", "subtle", "calm", "upbeat", "cinematic", "happy")

def resolve_style(brand, style):
    """Edit setting ko asal CSS values me badlo. Galat value = default,
    video kabhi setting ki wajah se fail nahi hoga."""
    style = style or {}
    bg_key = style.get("bg") if style.get("bg") in BG_STYLES else None
    if bg_key:
        bg = BG_STYLES[bg_key]
        bg_css, txt, sub = bg["css"], bg["txt"], bg["sub"]
    elif brand.get("background") and brand["background"] != DEFAULT_BRAND["background"]:
        bg_css = f"radial-gradient(900px 600px at 85% -10%,#1d2745 0%,{brand['background']} 55%)"
        txt, sub = "#eef1f8", "#9aa6c2"
    else:
        bg = BG_STYLES["raat"]; bg_css, txt, sub = bg["css"], bg["txt"], bg["sub"]
    tc = TEXT_COLORS.get(style.get("text_color") or "default")
    if tc:
        txt = tc
    if bg_key == "safed" and txt == "#ffffff":
        txt = "#141a2a"  # safed par safed text dikhega hi nahi
    fs = FONT_STYLES.get(style.get("font_style") or "")
    font_css = fs["css"] if fs else brand["font"]
    hstyle = fs["style"] if fs else "normal"
    hs = TEXT_SIZES.get(style.get("text_size") or "normal", "1")
    mockup = style.get("mockup") if style.get("mockup") in MOCKUPS else "browser"
    return {"bg_css": bg_css, "txt": txt, "sub": sub, "font": font_css,
            "hstyle": hstyle, "hs": hs, "mockup": mockup}

W, H = ASPECTS["16:9"]
import shutil as _shutil
EXE_CANDIDATES = [os.environ.get("CHROMIUM_PATH", ""),
    _shutil.which("chromium") or "", _shutil.which("chromium-browser") or "",
    _shutil.which("google-chrome") or "",
    "/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome"]
VOICES = {"hi": "hi-IN-SwaraNeural", "en": "en-IN-NeerjaNeural"}

def _find_ffmpeg():
    """System ffmpeg pehle (HF packages.txt se), na mile to imageio-ffmpeg
    ka free binary (pip se aata hai). Dono na mile to 'ffmpeg' naam hi rakho,
    error saaf dikhega."""
    exe = _shutil.which("ffmpeg")
    if exe:
        return exe
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return "ffmpeg"

FFMPEG = _find_ffmpeg()
FFPROBE = _shutil.which("ffprobe") or ""

# ---------------------------------------------------------------- page read
CTA_RE = re.compile(r"\b(create|join|start|sign\s?up|get started|try|buy|download|"
                    r"register|book|log\s?in|sign\s?in)\b", re.I)

class PageParser(HTMLParser):
    """Page par asal me jo hai wahi uthao: title, heading, para, button/link
    ke naam, meta description. Script isi par chalegi, andaze par nahi."""
    def __init__(self):
        super().__init__()
        self.title = ""; self.headings = []; self.paras = []
        self.buttons = []; self.description = ""
        self._tag = None; self._buf = []
    def handle_starttag(self, tag, attrs):
        if tag == "meta":
            a = dict(attrs)
            if (a.get("name") or "").lower() == "description" and a.get("content"):
                self.description = " ".join(a["content"].split()).strip()
        if tag in ("title", "h1", "h2", "h3", "p", "a", "button"):
            self._tag = tag; self._buf = []
    def handle_data(self, data):
        if self._tag:
            self._buf.append(data)
    def handle_endtag(self, tag):
        if tag == self._tag:
            text = " ".join("".join(self._buf).split()).strip()
            if text:
                if tag == "title" and not self.title:
                    self.title = text
                elif tag in ("h1", "h2", "h3") and 3 < len(text) < 90:
                    self.headings.append(text)
                elif tag == "p" and len(text) > 40:
                    self.paras.append(text)
                elif tag in ("a", "button") and 1 < len(text) < 40:
                    if text not in self.buttons:
                        self.buttons.append(text)
            self._tag = None

def find_cta(parser):
    """Asal CTA button ka naam, sirf tab jab page par asal me mila ho.
    Na mile to None — script click/login ki baat hi nahi karegi."""
    # pehle shuru karne wala button, login sabse aakhir me
    for pat in (r"create|join|get started|sign\s?up|register",
                r"start|try|buy|download|book",
                r"log\s?in|sign\s?in"):
        for b in parser.buttons:
            if re.search(r"\b(?:" + pat + r")\b", b, re.I):
                return b
    return None

def fetch_page(url):
    validate_url(url)
    r = requests.get(url, timeout=30, headers={"User-Agent": "Mozilla/5.0 DemoBanao/2.0"})
    r.raise_for_status()
    p = PageParser(); p.feed(r.text)
    return p



def validate_url(url):
    """Sirf public http/https link — private/localhost/internal roko."""
    import ipaddress
    p = urlparse(url)
    if p.scheme not in ("http", "https") or not p.hostname:
        raise ValueError("Sirf http/https wala public link chalega")
    host = p.hostname.lower()
    if host in ("localhost",) or host.endswith((".local", ".internal", ".lan")):
        raise ValueError("Private/local link nahi chalega")
    if os.environ.get("DEMOBANAO_ALLOW_FAKE_DNS") == "1":
        return url  # sirf local VM test; HF server par ye env nahi hoga
    import socket
    try:
        infos = socket.getaddrinfo(host, None)
    except Exception:
        raise ValueError("Website ka address nahi mila")
    if not infos:
        raise ValueError("Website ka address nahi mila")
    for info in infos:
        ip = ipaddress.ip_address(info[4][0])
        if not ip.is_global:
            raise ValueError("Private IP wala link nahi chalega")
    return url

def fetch_dom_render(url, workdir):
    """Asal page fetch karke assets inline karo, apne Chromium me render karke
    full-page screenshot + asal CTA button ki jagah lo. Return dict ya None."""
    import base64
    from urllib.parse import urljoin
    try:
        validate_url(url)
        r = requests.get(url, timeout=30, headers={"User-Agent": "Mozilla/5.0 DemoBanao/5.0"})
        r.raise_for_status()
        html = r.text
        if len(html) > 3_000_000:
            return None
        def inline_asset(m):
            tag, attr, ref = m.group(0), m.group(1), m.group(2)
            if ref.startswith(("data:", "#", "mailto:", "tel:", "javascript:")):
                return tag
            try:
                asset_url = urljoin(url, ref); validate_url(asset_url)
                a = requests.get(asset_url, timeout=20,
                                 headers={"User-Agent": "Mozilla/5.0 DemoBanao/5.0"})
                if a.status_code != 200 or len(a.content) > 1_500_000:
                    return ""
                ct = a.headers.get("content-type", "application/octet-stream").split(";")[0]
                if tag.startswith("<link"):
                    return "<style>" + a.text + "</style>" if "css" in ct else ""
                if tag.startswith("<script"):
                    return "<script>" + a.text + "</" + "script>"
                return tag.replace(ref, "data:" + ct + ";base64," +
                                   base64.b64encode(a.content).decode())
            except Exception:
                return ""
        def _wrap(m, gi):
            class M:
                def group(self, i, m=m, gi=gi):
                    return m.group(0) if i == 0 else m.group(gi)
            return inline_asset(M())
        q = chr(34) + chr(39)
        html = re.sub(r"<link[^>]+rel=[" + q + r"]stylesheet[" + q + r"][^>]*href=[" + q + r"]([^" + q + r"]+)[" + q + r"][^>]*>",
                      lambda m: _wrap(m, 1), html)
        html = re.sub(r"<link[^>]+href=[" + q + r"](https://fonts\.[^" + q + r"]+)[" + q + r"][^>]*>", "", html)
        html = re.sub(r"<script[^>]+src=[" + q + r"]([^" + q + r"]+)[" + q + r"][^>]*>\s*</script>",
                      lambda m: _wrap(m, 1), html)
        html = re.sub(r"<img([^>]+)src=[" + q + r"]([^" + q + r"]+)[" + q + r"]",
                      lambda m: _wrap(m, 2), html)
        page_path = os.path.join(workdir, "site-page.html")
        with open(page_path, "w", encoding="utf-8") as f:
            f.write(html)
        from playwright.sync_api import sync_playwright
        exe = next((e for e in EXE_CANDIDATES if os.path.exists(e)), None)
        with sync_playwright() as p:
            kw = {"args": ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"]}
            if exe:
                kw["executable_path"] = exe
            b = p.chromium.launch(**kw)
            pg = b.new_page(viewport={"width": 1280, "height": 800})
            pg.goto("file://" + page_path)
            pg.wait_for_timeout(900)
            info = pg.evaluate("""() => {
              const els=[...document.querySelectorAll('a,button')].filter(e=>e.offsetParent&&e.innerText.trim());
              const cta=els.find(e=>/\b(create|join|start|sign\\s?up|get started|try|buy|download|register|book|log\\s?in|sign\\s?in)\b/i.test(e.innerText.trim()));
              let btn=null;
              if(cta){const r=cta.getBoundingClientRect();
                btn={x:(r.x+r.width/2)/innerWidth, y:(r.y+scrollY+r.height/2)/document.body.scrollHeight,
                     text:cta.innerText.trim().slice(0,40)};}
              return {w:innerWidth,h:document.body.scrollHeight,btn:btn};}""")
            shot = os.path.join(workdir, "site-dom.png")
            pg.screenshot(path=shot, full_page=True)
            b.close()
        if os.path.getsize(shot) < 20000:
            return None
        print(f"   asal page render hua (DOM, {info['w']}x{info['h']}, button: {info['btn']})")
        return {"path": shot, "ratio": info["h"] / info["w"], "btn": info["btn"]}
    except Exception as e:
        print("   DOM render fail, Microlink try hoga:", str(e)[:120])
        return None

def fetch_screenshot(url, workdir):
    """Asal site ka screenshot free Microlink se (koi key nahi). Full-page pehle,
    fail ho to normal. Return (path, ratio) ya (None, None)."""
    from urllib.parse import quote
    if os.environ.get("DEMOBANAO_NO_MICROLINK") == "1":
        return None
    validate_url(url)
    for full in (True, False):
        api = ("https://api.microlink.io?url=" + quote(url, safe="") +
               "&screenshot=true&meta=false&embed=screenshot.url" +
               ("&screenshot.fullPage=true" if full else ""))
        try:
            r = requests.get(api, timeout=60, headers={"User-Agent": "Mozilla/5.0 DemoBanao/4.0"})
            if r.status_code == 200 and r.headers.get("content-type", "").startswith("image") and len(r.content) > 20000:
                path = os.path.join(workdir, "site-shot.png")
                with open(path, "wb") as f:
                    f.write(r.content)
                print(f"   asal site screenshot mila ({'full-page' if full else 'normal'}, {len(r.content)//1024} KB)")
                return path
        except Exception as e:
            print("   screenshot try fail:", e)
    print("   screenshot nahi mila — banaye hue scene chalenge")
    return None

def make_sfx(path, scene_durs, scenes):
    """Free generated sound effect: scene badalne par whoosh, card par pop,
    site scene me cursor click. Awaz se neeche rahega (mix me volume kam)."""
    import random
    sr = 44100
    total = sum(scene_durs) + 0.5
    n = int(total * sr)
    buf = [0.0] * n
    rnd = random.Random(7)
    def add(start, dur, fn, vol):
        i0 = int(start * sr)
        for i in range(int(dur * sr)):
            if 0 <= i0 + i < n:
                buf[i0 + i] += fn(i / sr, dur) * vol
    t = 0.0
    for i, (d, s) in enumerate(zip(scene_durs, scenes)):
        if i > 0:  # whoosh: noise sweep upar jata hua
            add(t - 0.12, 0.45, lambda x, dur: (rnd.random() * 2 - 1) *
                math.sin(math.pi * x / dur) ** 2 * (0.4 + 0.6 * x / dur), 0.20)
        # pop: card/headline aane par
        add(t + 0.32, 0.16, lambda x, dur: math.sin(2 * math.pi * (520 + 900 * x / dur) * x) *
            math.exp(-x * 22), 0.30)
        if s.get("type") == "site":  # cursor click
            add(t + d * 0.55, 0.07, lambda x, dur: (rnd.random() * 2 - 1) * math.exp(-x * 90), 0.35)
            add(t + d * 0.55 + 0.02, 0.12, lambda x, dur: math.sin(2 * math.pi * 880 * x) *
                math.exp(-x * 30), 0.18)
        t += d
    frames = b"".join(struct.pack("<hh", int(max(-1, min(1, v)) * 32767),
                                  int(max(-1, min(1, v)) * 32767)) for v in buf)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(sr)
        wf.writeframes(frames)

# ---------------------------------------------------------------- script
def template_script(parser, url, lang):
    """Script sirf page par asal me jo mila usi par: title, heading, para,
    asal button ka naam. Login/click/feature tabhi bolo jab page par asal
    me dikha ho. Jo nahi mila wo bilkul mat bolo, andaza kabhi nahi."""
    name = parser.title.split("|")[0].split("—")[0].strip() or urlparse(url).netloc
    host = urlparse(url).netloc
    heads, seen = [], set()
    for h in parser.headings:
        if h.lower() not in seen and h.lower() != name.lower():
            seen.add(h.lower()); heads.append(h)
    heads = heads[:4]
    desc = parser.description.strip()
    if len(desc) > 160:
        desc = desc[:157].rsplit(" ", 1)[0] + "…"
    para = ""
    for p in parser.paras:
        if 40 < len(p) < 220 and not re.search(
                r"notice|fallback|javascript|cookie|enable|browser", p, re.I):
            para = p; break
    cta = find_cta(parser)
    hi = lang == "hi"
    scenes = []
    # hook: naam + page ki apni description (mili ho to), warna seedhi baat
    if desc:
        narr = (f"Ye hai {name}. Page par likha hai — {desc}" if hi
                else f"This is {name}. The page says: {desc}")
    elif heads:
        narr = (f"Ye hai {name}. Page ki pehli heading hai — {heads[0]}." if hi
                else f"This is {name}. The first heading on the page is: {heads[0]}.")
    else:
        narr = (f"Ye hai {name}, {host} par. Chaliye dekhte hain is page par kya hai." if hi
                else f"This is {name}, at {host}. Let's see what is on this page.")
    scenes.append({"type": "hook", "headline": name, "sub": host, "narration": narr})
    # asal site scroll: jo dikh raha hai wahi bolo, heading ka naam lo
    if heads:
        narr = (f"Ye rahi asal website. Screen par heading dikh rahi hai — {heads[0]}. "
                "Neeche scroll karke poora page dekh sakte hain." if hi
                else f"Here is the real website. The heading on screen reads: {heads[0]}. "
                     "Scroll down to see the full page.")
    else:
        narr = ("Ye rahi asal website, jaise browser me dikhegi. Neeche scroll karke dekhiye." if hi
                else "Here is the real website, as it looks in the browser. Scroll down to see more.")
    scenes.append({"type": "site", "headline": "Ye rahi asal website" if hi else "Here is the real website",
                   "focus": "scroll", "caption": ("Asal site — " if hi else "The real site — ") + host,
                   "narration": narr})
    # page ki asal headings, quote ki tarah — feature ka dawa nahi
    if len(heads) >= 2:
        scenes.append({"type": "pills",
                       "headline": "Page par ye likha hai" if hi else "Written on the page",
                       "items": heads[:3],
                       "narration": (f"{name} ke page par ye heading hain — " + ", ".join(heads[:3]) + "."
                                     if hi else
                                     f"The headings on the {name} page are: " + ", ".join(heads[:3]) + ".")})
    # page ka asal para, jaisa likha hai
    if para:
        scenes.append({"type": "card",
                       "headline": "Page par saaf likha hai" if hi else "In the page's own words",
                       "card_title": name, "items": [para[:90]],
                       "narration": (f"Page par likha hai — {para}" if hi
                                     else f"The page says: {para}")})
    # click wala scene SIRF asal button mila ho tab, naam ke saath
    if cta:
        scenes.append({"type": "site",
                       "headline": f'"{cta}" button' if hi else f'The "{cta}" button',
                       "focus": "zoom",
                       "caption": (f'Button ka naam: {cta}' if hi else f'Button name: {cta}'),
                       "narration": (f'Page par "{cta}" naam ka button dikh raha hai. '
                                     "Aage badhna ho to wahi button hai." if hi
                                     else f'There is a button on the page called "{cta}". '
                                          "That is where you would go next.")})
    # bachi headings, phir bhi quote style me
    rest = heads[3:] if len(heads) > 3 else []
    if rest:
        scenes.append({"type": "card",
                       "headline": "Aur ye bhi likha hai" if hi else "Also on the page",
                       "card_title": name, "items": rest,
                       "narration": ("Page par ye bhi likha hai — " + ", ".join(rest) + "." if hi
                                     else "Also written on the page: " + ", ".join(rest) + ".")})
    scenes.append({"type": "end", "headline": name, "sub": host,
                   "narration": (f"To ye tha {name} ka chhota sa demo. Link screen par hai, khud jaa kar dekho."
                                 if hi else
                                 f"That was a quick demo of {name}. The link is on screen — go take a look.")})
    return name, scenes

# ---------------------------------------------------------------- voice
async def _edge_tts(text, voice, out):
    import edge_tts
    words = []
    proxy = os.environ.get("https_proxy") or os.environ.get("HTTPS_PROXY")
    comm = edge_tts.Communicate(text, voice, proxy=proxy, rate="+16%",
                                boundary="WordBoundary")
    with open(out, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                words.append({"t": chunk["offset"] / 1e7, "w": chunk["text"]})
    return words

def make_voice(text, lang, out):
    """edge-tts (free) pehle; fail ho to gTTS (free). Word timing bhi deta hai."""
    try:
        words = asyncio.run(_edge_tts(text, VOICES[lang], out))
        if os.path.getsize(out) > 1000:
            return words, "edge-tts"
    except Exception as e:
        print("   edge-tts fail, gTTS use hoga:", e)
    from gtts import gTTS
    gTTS(text, lang=lang).save(out)
    return [], "gTTS"

def duration(path):
    if FFPROBE:
        out = subprocess.check_output(
            [FFPROBE, "-v", "error", "-show_entries", "format=duration",
             "-of", "csv=p=0", path]).decode().strip()
        return float(out)
    # ffprobe na ho to ffmpeg -i ke stderr se Duration padho
    p = subprocess.run([FFMPEG, "-i", path], stdout=subprocess.PIPE,
                       stderr=subprocess.STDOUT, text=True)
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", p.stdout or "")
    if not m:
        raise RuntimeError("Audio/video ki lambai nahi mili: " + path)
    return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))

# ---------------------------------------------------------------- scene HTML
SCENE_HTML = r"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box;font-family:var(--font)}
:root{--acc:__PRIMARY__;--acc2:__ACCENT__;--font:__FONT__;--txt:__TXT__;--sub:__SUB__;--hs:__HS__;--hstyle:__HSTYLE__}
body{width:__W__px;height:__H__px;overflow:hidden;background:__BG_CSS__;color:var(--txt);position:relative}
.glow{position:absolute;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--acc) 22%,transparent),transparent 65%);right:-120px;top:-160px}
.stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:70px 90px;text-align:center}
.kicker{font-size:21px;font-weight:800;letter-spacing:4px;color:var(--acc2);text-transform:uppercase;margin-bottom:22px}
h1{font-size:calc(76px*var(--hs));line-height:1.12;font-weight:900;letter-spacing:-1px;max-width:1050px;font-style:var(--hstyle)}
h1 .w{opacity:.28;transition:none;will-change:transform}
h1 .w.on{opacity:1}
h1 .w.hl{background:linear-gradient(90deg,var(--acc),var(--acc2));color:#161006;border-radius:14px;padding:0 16px}
.sub{margin-top:26px;font-size:30px;color:var(--sub);font-weight:600}
.pills{display:flex;flex-direction:column;gap:26px;margin-top:48px;align-items:center}
.pill{background:#e5484d;color:#fff;font-size:36px;font-weight:800;padding:16px 42px;border-radius:999px;box-shadow:0 14px 34px rgba(229,72,77,.35)}
.card{background:#141926;border:1px solid #232b42;border-radius:22px;padding:40px 48px;margin-top:44px;min-width:640px;text-align:left;box-shadow:0 24px 60px rgba(0,0,0,.45)}
.card .ct{font-size:34px;font-weight:900;margin-bottom:20px}
.card .row{display:flex;align-items:center;gap:16px;font-size:29px;font-weight:650;padding:13px 0;border-top:1px solid #232b42;color:#dbe2f2}
.card .tick{width:34px;height:34px;border-radius:50%;background:rgba(46,204,113,.18);color:#2ecc71;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;flex:none}
.ba{display:flex;gap:44px;margin-top:48px;align-items:stretch}
.ba .col{border-radius:22px;padding:34px 42px;min-width:400px;text-align:left}
.ba .before{background:#1a1420;border:1px solid #3a2430}
.ba .after{background:#101c17;border:1px solid #1f3d2c}
.ba .lab{font-size:22px;font-weight:900;letter-spacing:3px;text-transform:uppercase;margin-bottom:18px}
.ba .before .lab{color:#e5484d}.ba .after .lab{color:#2ecc71}
.ba .item{font-size:31px;font-weight:700;padding:9px 0;color:#dbe2f2}
.arrow{align-self:center;font-size:56px;color:var(--acc2);font-weight:900}
.logo{width:118px;height:118px;border-radius:30px;background:linear-gradient(135deg,var(--acc),var(--acc2));display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:900;color:#161006;margin-bottom:34px;box-shadow:0 20px 50px color-mix(in srgb,var(--acc) 45%,transparent)}
#cursor{position:absolute;width:30px;height:30px;z-index:9;filter:drop-shadow(0 3px 6px rgba(0,0,0,.6))}

.browser{width:88%;max-width:1120px;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 34px 90px rgba(0,0,0,.55),0 0 0 1px #232b42;text-align:left}
.bbar{display:flex;align-items:center;gap:8px;background:#171d2e;padding:11px 16px}
.bdot{width:13px;height:13px;border-radius:50%}
.burl{flex:1;background:#0b0e17;color:#9aa6c2;font-size:17px;font-weight:650;border-radius:8px;padding:6px 14px;margin-left:10px;white-space:nowrap;overflow:hidden}
.bview{position:relative;overflow:hidden;height:__BVH__px;background:#e8e8e8}
.browser.mobile{width:min(44%,450px);border-radius:40px;border:11px solid #10131e;box-shadow:0 34px 90px rgba(0,0,0,.55)}
body.portrait .browser.mobile{width:80%}
body.square .browser.mobile{width:52%}
.mbar{display:flex;align-items:center;justify-content:center;gap:10px;background:#10131e;padding:10px 16px}
.mnotch{width:96px;height:20px;border-radius:99px;background:#232838}
.murl{color:#9aa6c2;font-size:15px;font-weight:650;white-space:nowrap;overflow:hidden}
.browser.none{width:97%;max-width:1190px;border-radius:12px}
body.portrait .browser.none{width:97%}
.bview img{position:absolute;left:0;top:0;width:100%;display:block;will-change:transform}
.ripple{position:absolute;width:54px;height:54px;border-radius:50%;border:4px solid var(--acc);transform:translate(-50%,-50%);pointer-events:none;z-index:8}
.sitecard{position:absolute;left:56px;bottom:104px;max-width:560px;background:rgba(13,17,29,.985);border:1px solid #2a3552;border-left:6px solid var(--acc);border-radius:16px;padding:20px 26px;text-align:left;box-shadow:0 22px 50px rgba(0,0,0,.5);z-index:7}
.sitecard{color:#fff}.sitecard .sh{font-size:calc(38px*var(--hs));font-weight:900;line-height:1.15;font-style:var(--hstyle)}
.sitecard .ss{font-size:22px;color:#9aa6c2;font-weight:650;margin-top:6px}
body.portrait .browser{width:94%}
body.portrait .sitecard{left:28px;right:28px;max-width:none;bottom:150px}
body.portrait .sitecard .sh{font-size:calc(32px*var(--hs))}
body.square .sitecard{bottom:120px}
.card{box-shadow:0 28px 70px rgba(0,0,0,.55)}
.caption .cw{opacity:.45}.caption .cw.on{opacity:1;color:var(--acc2)}
.caption{position:absolute;left:0;right:0;bottom:0;padding:20px 120px 26px;text-align:center;font-size:27px;font-weight:650;color:#fff;background:linear-gradient(transparent,rgba(5,7,12,.88) 45%)}
body.portrait .stage{padding:80px 44px}
body.portrait h1{font-size:calc(56px*var(--hs))!important}
body.portrait .card{min-width:0;width:100%;padding:32px 30px}
body.portrait .card .row{font-size:25px}
body.portrait .pill{font-size:29px;padding:14px 30px}
body.portrait .ba{flex-direction:column;gap:22px;width:100%}
body.portrait .ba .col{min-width:0}
body.portrait .arrow{transform:rotate(90deg)}
body.portrait .caption{padding:18px 30px 24px;font-size:23px}
body.portrait .sub{font-size:26px}
body.square .stage{padding:60px 56px}
body.square h1{font-size:calc(60px*var(--hs))!important}
body.square .card{min-width:0;width:100%}
body.square .ba{gap:24px}
body.square .ba .col{min-width:0;padding:28px 30px}
body.square .caption{padding:18px 40px 24px}
</style></head><body class="__ASPECT_CLASS__">
<div class="glow"></div><div class="stage" id="stage"></div>
<div class="caption" id="cap"></div>
<svg id="cursor" viewBox="0 0 24 24"><path d="M4 2 L20 12 L12.5 13.5 L16 21 L13 22.5 L9.5 15 L4 19 Z" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>
<script>
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let S=null;
function headlineHTML(text,hlIdx,t){
  const back=x=>{x=Math.min(1,Math.max(0,x));const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
  return text.split(/\s+/).map((w,i)=>{
    let cls='w'+(i<=hlIdx?' on':'')+(i===hlIdx&&hlIdx>=0?' hl':'');
    const p=back(((t||0)-i*.11)/.38);
    return `<span class="${cls}" style="display:inline-block;opacity:${Math.min(1,Math.max(0,p))};transform:translateY(${(1-p)*26}px) scale(${.7+.3*p})">${esc(w)}</span>`;
  }).join(' ');
}
let DUR=5, SHOT='__SHOT__', HOST='__HOST__', BTN=__BTN__, MOCK='__MOCKUP__';
window.setScene=function(scene,caption,dur){
  S=scene; DUR=dur||5;
  const capEl=document.getElementById('cap');
  capEl.innerHTML=(caption||'').split(/\s+/).filter(Boolean).map(w=>`<span class="cw">${esc(w)}</span>`).join(' ');
  window.render(0,-1);
};
window.render=function(t,hlIdx){
  document.querySelectorAll('.ripple').forEach(e=>e.remove());
  const st=document.getElementById('stage');
  const ease=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
  const back=x=>{x=Math.min(1,Math.max(0,x));const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
  const pop=(start,dur)=>{const p=back((t-start)/dur);const fl=t>start+dur?Math.sin((t-start-dur)*1.7)*4:0;
    return `opacity:${Math.min(1,Math.max(0,p))};transform:perspective(900px) rotateX(${(1-Math.min(1,p))*9}deg) rotateY(${-(1-Math.min(1,p))*6}deg) translateY(${(1-p)*52+fl}px) scale(${.9+.1*p})`;};
  // scene transition: fade + slide in, aakhir me fade out (achanak cut nahi)
  const fin=ease(t/.38), fout=ease((DUR-t)/.32);
  st.style.opacity=Math.min(fin,Math.max(0,fout));
  st.style.transform=`translateY(${(1-fin)*34}px)`;
  let html='';
  if(S.type==='hook'){
    html=`<div class="kicker" style="${pop(0,.5)}">${esc(S.kicker||'Demo')}</div>
      <h1>${headlineHTML(S.headline,hlIdx,t)}</h1>
      ${S.sub?`<div class="sub" style="${pop(.45,.5)}">${esc(S.sub)}</div>`:''}`;
  }else if(S.type==='pills'){
    html=`<h1 style="font-size:calc(62px*var(--hs))">${headlineHTML(S.headline,hlIdx,t)}</h1><div class="pills">`+
      S.items.map((it,i)=>`<div class="pill" style="${pop(.35+i*.55,.45)};transform:rotate(${i%2?1.6:-1.6}deg) translateY(${(1-ease((t-(.35+i*.55))/.45))*46}px)">${esc(it)}</div>`).join('')+`</div>`;
  }else if(S.type==='card'){
    html=`<h1 style="font-size:calc(60px*var(--hs))">${headlineHTML(S.headline,hlIdx,t)}</h1>
      <div class="card" style="${pop(.3,.55)}"><div class="ct">${esc(S.card_title||'')}</div>`+
      S.items.map((it,i)=>`<div class="row" style="${pop(.7+i*.5,.4)}"><span class="tick">✓</span>${esc(it)}</div>`).join('')+`</div>`;
  }else if(S.type==='beforeafter'){
    html=`<h1 style="font-size:calc(60px*var(--hs))">${headlineHTML(S.headline,hlIdx,t)}</h1>
      <div class="ba">
        <div class="col before" style="${pop(.3,.5)}"><div class="lab">Pehle</div>${S.before.map(x=>`<div class="item">✕&nbsp; ${esc(x)}</div>`).join('')}</div>
        <div class="arrow" style="${pop(.8,.4)}">→</div>
        <div class="col after" style="${pop(1.05,.5)}"><div class="lab">Ab</div>${S.after.map(x=>`<div class="item">✓&nbsp; ${esc(x)}</div>`).join('')}</div>
      </div>`;
  }else if(S.type==='site'){
    const p=ease(Math.min(1,Math.max(0,(t-.25)/Math.max(.1,DUR-1.1))));
    const zoom=S.focus==='zoom';
    const sc=zoom?1+.34*p:1.02+.05*p;
    const imgH=SHOT_RATIO*100; // % of frame width
    const bar=MOCK==='mobile'
      ?`<div class="mbar"><span class="mnotch"></span><span class="murl">${esc(HOST)}</span></div>`
      :MOCK==='none'?''
      :`<div class="bbar"><span class="bdot" style="background:#e5484d"></span><span class="bdot" style="background:#ffb020"></span><span class="bdot" style="background:#2ecc71"></span><span class="burl">🔒 ${esc(HOST)}</span></div>`;
    html=`<div class="browser ${MOCK}" style="${pop(0,.6)}">${bar}
      <div class="bview" id="bview"><img id="shot" src="${SHOT}" alt=""></div></div>
      <div class="sitecard" style="${pop(.45,.55)}"><div class="sh">${headlineHTML(S.headline,hlIdx,t)}</div>${S.sub?`<div class="ss">${esc(S.sub)}</div>`:''}</div>`;
    st.innerHTML=html;
  // caption karaoke: shabd awaz ke time ke hisaab se roshan
  const cws=document.querySelectorAll('#cap .cw');
  if(cws.length){const on=Math.floor(Math.min(1,t/Math.max(.1,DUR-.3))*cws.length);
    cws.forEach((el,i)=>el.classList.toggle('on',i<=on));}
    const bv=document.getElementById('bview'),im=document.getElementById('shot');
    const fw=bv.clientWidth, fh=bv.clientHeight, ih=fw*SHOT_RATIO;
    const maxPan=Math.max(0,ih*sc-fh);
    const panY=zoom?maxPan*.10*p:maxPan*.34*p;
    const panX=zoom?-(fw*sc-fw)*.55*p:-(fw*sc-fw)/2;
    im.style.transform=`translate(${panX}px,${-panY}px) scale(${sc})`;
    im.style.transformOrigin='0 0';
    // cursor frame ke andar button ki ore, click par ripple
    const cur=document.getElementById('cursor');
    const r=bv.getBoundingClientRect();
    const cp=ease(Math.min(1,t/(DUR*.55)));
    let cx,cy;
    if(BTN){ // asal button ki jagah (DOM render se mili) — pan/zoom ke hisaab se
      const dw=fw*sc, dh=fw*SHOT_RATIO*sc;
      const bx=r.left+panX+BTN.x*dw, by=r.top-panY+BTN.y*dh;
      cx=r.left+r.width*.25+(bx-r.left-r.width*.25)*cp;
      cy=r.top+r.height*.78+(by-r.top-r.height*.78)*cp;
    }else{ // button pata nahi — jhootha click nahi, cursor sirf ghumega
      cx=r.left+r.width*(.25+.49*cp); cy=r.top+r.height*(.78-.34*cp);
    }
    cur.style.left=cx+'px';cur.style.top=cy+'px';
    const ct=DUR*.55, pulse=(t>ct&&t<ct+.4)?1-.25*Math.sin((t-ct)/.4*Math.PI):1;
    cur.style.transform=`scale(${pulse})`;cur.style.opacity=1;
    if(BTN&&t>ct&&t<ct+.7){const rp=document.createElement('div');rp.className='ripple';
      const q=(t-ct)/.7;rp.style.left=cx+'px';rp.style.top=cy+'px';
      rp.style.transform=`translate(-50%,-50%) scale(${.4+1.5*q})`;rp.style.opacity=1-q;
      document.body.appendChild(rp);}
    return;
  }else if(S.type==='end'){
    html=`<div class="logo" style="${pop(0,.55)}">${esc((S.headline||'D').trim()[0]||'D')}</div>
      <h1 style="font-size:calc(68px*var(--hs))">${headlineHTML(S.headline,hlIdx,t)}</h1>
      ${S.sub?`<div class="sub" style="color:var(--acc2);font-size:36px;${pop(.5,.5)}">${esc(S.sub)}</div>`:''}`;
  }
  st.innerHTML=html;
  // caption karaoke: shabd awaz ke time ke hisaab se roshan
  const cws=document.querySelectorAll('#cap .cw');
  if(cws.length){const on=Math.floor(Math.min(1,t/Math.max(.1,DUR-.3))*cws.length);
    cws.forEach((el,i)=>el.classList.toggle('on',i<=on));}
  // cursor: neeche-daaein se beech ki ore smooth safar, aakhir me halka click-pulse
  const p=ease(Math.min(1,t/2.2));
  const cx=innerWidth*.82+(innerWidth*.5-innerWidth*.82)*p, cy=innerHeight*.83+(innerHeight*.6-innerHeight*.83)*p + Math.sin(t*2.1)*7;
  const cur=document.getElementById('cursor');
  const pulse=(t>2.3&&t<2.75)?1-.22*Math.sin((t-2.3)/.45*Math.PI):1;
  cur.style.left=cx+'px'; cur.style.top=cy+'px';
  cur.style.transform=`scale(${pulse})`;
  cur.style.opacity=S.type==='end'?0:1;
};
</script></body></html>"""

def render_scene_frames(page, scene, caption, dur, words, outdir, start_idx):
    """Scene ko frame-by-frame render karo; headline highlight audio word-time par."""
    page.evaluate("([s,c,d]) => window.setScene(s,c,d)", [scene, caption, dur])
    n_words = len(scene["headline"].split())
    n_frames = max(1, int(round(dur * FPS)))
    for f in range(n_frames):
        t = f / FPS
        if words:
            spoken = sum(1 for w in words if w["t"] <= t)
            hl = min(n_words - 1, int(spoken / max(1, len(words)) * n_words)) if spoken else -1
        else:
            hl = min(n_words - 1, int(t / dur * n_words)) if t > 0.15 else -1
        page.evaluate("([t,hl]) => window.render(t,hl)", [t, hl])
        page.screenshot(path=os.path.join(outdir, f"f{start_idx+f:05d}.jpg"),
                        type="jpeg", quality=88)
    return start_idx + n_frames

def scene_html(brand, aspect, shot_uri="", shot_ratio=0.625, host="", btn=None, style=None):
    cls = {"16:9": "", "9:16": "portrait", "1:1": "square"}[aspect]
    w, h = ASPECTS[aspect]
    bvh = {"16:9": 470, "9:16": 760, "1:1": 560}[aspect]
    st = resolve_style(brand, style)
    html = (SCENE_HTML.replace("__W__", str(w)).replace("__H__", str(h))
            .replace("__PRIMARY__", brand["primary"]).replace("__ACCENT__", brand["accent"])
            .replace("__BG_CSS__", st["bg_css"]).replace("__FONT__", st["font"])
            .replace("__TXT__", st["txt"]).replace("__SUB__", st["sub"])
            .replace("__HS__", st["hs"]).replace("__HSTYLE__", st["hstyle"])
            .replace("__MOCKUP__", st["mockup"])
            .replace("__ASPECT_CLASS__", cls)
            .replace("__BVH__", str(bvh)).replace("__SHOT__", shot_uri)
            .replace("__HOST__", host).replace("__BTN__", json.dumps(btn) if btn else "null"))
    html = html.replace("let DUR=5,", f"let DUR=5, SHOT_RATIO={shot_ratio},")
    return html

def make_music(path, total_dur, mood):
    """Free generated pad music (apna code, koi track/API nahi).
    5 style: subtle (halka), calm (shant), upbeat (tez),
    cinematic (gehra, dheere), happy (khush, chamakdaar)."""
    sr = 44100
    chords = {"subtle": [(220.0,261.63,329.63),(174.61,220.0,261.63),(130.81,196.0,261.63),(196.0,246.94,293.66)],
              "calm":   [(174.61,220.0,261.63),(146.83,174.61,220.0),(130.81,164.81,196.0),(164.81,196.0,246.94)],
              "upbeat": [(261.63,329.63,392.0),(220.0,261.63,329.63),(174.61,220.0,261.63),(196.0,293.66,392.0)],
              "cinematic": [(110.0,164.81,220.0),(87.31,130.81,174.61),(98.0,146.83,196.0),(82.41,123.47,164.81)],
              "happy":  [(261.63,329.63,392.0),(293.66,369.99,440.0),(349.23,440.0,523.25),(392.0,493.88,587.33)]}[mood]
    chord_dur = {"upbeat": 2.0, "happy": 1.6, "cinematic": 4.5}.get(mood, 3.2)
    frames = []
    n = int(total_dur * sr)
    for i in range(n):
        t = i / sr
        chord = chords[int(t // chord_dur) % len(chords)]
        ct = (t % chord_dur) / chord_dur
        env = min(1.0, ct * 4) * min(1.0, (1 - ct) * 4 + 0.25)
        v = 0.0
        for f in chord:
            v += math.sin(2 * math.pi * f * t) + 0.35 * math.sin(2 * math.pi * f * 2 * t)
        if mood in ("upbeat", "happy"):  # arpeggio chamak (happy me tez)
            rate = 6 if mood == "happy" else 4
            step = int(t * rate) % 3
            v += 0.5 * math.sin(2 * math.pi * chord[step] * 4 * t) * max(0.0, 1 - (t * rate % 1))
        if mood == "cinematic":  # gehra bass, film jaisa vajan
            v += 0.9 * math.sin(2 * math.pi * chord[0] / 2 * t)
        fade = min(1.0, t / 1.2, max(0.0, (total_dur - t) / 1.8))
        v = v / 4.2 * env * fade
        frames.append(struct.pack("<hh", int(v * 32767), int(v * 32767)))
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(sr)
        wf.writeframes(b"".join(frames))

# ---------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("url", nargs="?", default="")
    ap.add_argument("--order", help="Studio order JSON (url, lang, aspect, music, captions, brand, scenes)")
    ap.add_argument("--brand", help="brand.json (name, primary, accent, background, font)")
    ap.add_argument("--aspect", default="16:9", choices=list(ASPECTS))
    ap.add_argument("--music", default="subtle", choices=list(MUSIC_STYLES))
    ap.add_argument("--bg", default=None, choices=list(BG_STYLES),
                    help="background style: raat/baingani/neela/hara/sunset/safed")
    ap.add_argument("--font-style", default=None, choices=list(FONT_STYLES),
                    help="font: modern/serif/mono/bolditalic")
    ap.add_argument("--text-color", default="default", choices=list(TEXT_COLORS))
    ap.add_argument("--text-size", default="normal", choices=list(TEXT_SIZES))
    ap.add_argument("--mockup", default="browser", choices=list(MOCKUPS),
                    help="site frame: browser/mobile/none")
    ap.add_argument("--captions", default="on", choices=["on", "off"])
    ap.add_argument("--lang", default="hi", choices=["hi", "en"])
    ap.add_argument("--out", default="demo.mp4")
    ap.add_argument("--script", help="apni scene script JSON (editable)")
    ap.add_argument("--script-out", help="sirf script JSON likho, video mat banao")
    args = ap.parse_args()
    order = {}
    if args.order:
        with open(args.order, encoding="utf-8") as f:
            order = json.load(f)
        args.url = order.get("url", args.url)
        args.lang = order.get("lang", args.lang)
        args.aspect = order.get("aspect", args.aspect)
        args.music = order.get("music", args.music)
        args.captions = order.get("captions", args.captions)
        args.out = order.get("out", args.out)
        args.bg = order.get("bg", args.bg)
        args.font_style = order.get("font_style", order.get("fontStyle", args.font_style))
        args.text_color = order.get("text_color", order.get("textColor", args.text_color))
        args.text_size = order.get("text_size", order.get("textSize", args.text_size))
        args.mockup = order.get("mockup", args.mockup)
    if not args.url:
        ap.error("url do ya --order order.json do")
    brand = dict(DEFAULT_BRAND)
    brand_src = order.get("brand") or args.brand
    if isinstance(brand_src, dict):
        brand.update(brand_src)
    elif brand_src:
        with open(brand_src, encoding="utf-8") as f:
            brand.update(json.load(f))
    elif os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), "brand.json")):
        with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "brand.json"), encoding="utf-8") as f:
            brand.update(json.load(f))
    style = {"bg": args.bg, "font_style": args.font_style,
             "text_color": args.text_color, "text_size": args.text_size,
             "mockup": args.mockup}
    print(f"Brand: {brand['name']} {brand['primary']}/{brand['accent']} | aspect {args.aspect} | music {args.music} | captions {args.captions} | style {style}")

    validate_url(args.url)
    print("1/5 page analyze:", args.url)
    parser = fetch_page(args.url)
    if order.get("scenes"):
        scenes = order["scenes"]; name = order.get("name", parser.title)
    elif args.script:
        with open(args.script, encoding="utf-8") as f:
            data = json.load(f)
        scenes = data["scenes"] if isinstance(data, dict) else data
        name = data.get("name", parser.title) if isinstance(data, dict) else parser.title
    else:
        name, scenes = template_script(parser, args.url, args.lang)
    print(f"2/5 script: {len(scenes)} scene | site: {name}")
    for s in scenes:
        print(f"   [{s['type']}] {s['headline']}  ||  {s['narration']}")
    if args.script_out:
        with open(args.script_out, "w", encoding="utf-8") as f:
            json.dump({"name": name, "url": args.url, "scenes": scenes}, f,
                      ensure_ascii=False, indent=2)
        print("Script likh di:", args.script_out, "— edit karke --script se chalao")
        return

    workdir = tempfile.mkdtemp(prefix="demobanao_", dir=os.environ.get("DEMOBANAO_WORKDIR") or os.getcwd())
    print("3/5 narration (free awaz)")
    audios, scene_durs, scene_words = [], [], []
    for i, s in enumerate(scenes):
        a = os.path.join(workdir, f"a{i}.mp3")
        words, engine = make_voice(s["narration"], args.lang, a)
        d = duration(a) + 0.45
        audios.append(a); scene_durs.append(d); scene_words.append(words)
        print(f"   scene {i+1}: {d:.1f}s ({engine}, {len(words)} word-timing)")

    print("4/5 asal site screenshot + scene render")
    shot_uri, shot_ratio, shot_btn = "", 0.625, None
    if any(s.get("type") == "site" for s in scenes):
        dom = fetch_dom_render(args.url, workdir)
        shot_path = dom["path"] if dom else fetch_screenshot(args.url, workdir)
        if shot_path:
            import base64
            if dom:
                shot_ratio, shot_btn = dom["ratio"], dom["btn"]
            else:
                from PIL import Image
                with Image.open(shot_path) as im:
                    sw, sh = im.size
                shot_ratio = sh / sw
            with open(shot_path, "rb") as f:
                shot_uri = "data:image/png;base64," + base64.b64encode(f.read()).decode()
        else:  # screenshot na mile to site scene ko card scene bana do (sach)
            for s in scenes:
                if s.get("type") == "site":
                    s["type"] = "card"; s.setdefault("card_title", name)
                    s.setdefault("items", [urlparse(args.url).netloc])
    from playwright.sync_api import sync_playwright
    exe = next((e for e in EXE_CANDIDATES if os.path.exists(e)), None)
    frames_dir = os.path.join(workdir, "frames"); os.makedirs(frames_dir)
    html_path = os.path.join(workdir, "scene.html")
    with open(html_path, "w", encoding="utf-8") as f:
        f.write(scene_html(brand, args.aspect, shot_uri, shot_ratio, urlparse(args.url).netloc, shot_btn, style))
    idx = 0
    with sync_playwright() as p:
        kw = {"args": ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"]}
        if exe:
            kw["executable_path"] = exe
        b = p.chromium.launch(**kw)
        w_px, h_px = ASPECTS[args.aspect]
        pg = b.new_page(viewport={"width": w_px, "height": h_px})
        pg.goto("file://" + html_path)
        pg.wait_for_timeout(900)  # screenshot image load hone do
        for i, s in enumerate(scenes):
            idx = render_scene_frames(pg, s, s.get("caption", "") if args.captions == "on" else "", scene_durs[i],
                                      scene_words[i], frames_dir, idx)
            print(f"   scene {i+1} render done ({idx} frame kul)")
        b.close()

    print("5/5 ffmpeg join")
    # audio: har scene ke baad 0.45s khamoshi ke saath jodo
    concat_audio = os.path.join(workdir, "voice.m4a")
    inputs, filters = [], []
    for i, a in enumerate(audios):
        inputs += ["-i", a]
        filters.append(f"[{i}:a]apad=pad_dur=0.45[a{i}]")
    filters.append("".join(f"[a{i}]" for i in range(len(audios))) +
                   f"concat=n={len(audios)}:v=0:a=1[voice]")
    subprocess.run([FFMPEG, "-y", "-v", "error", *inputs,
                    "-filter_complex", ";".join(filters), "-map", "[voice]",
                    "-c:a", "aac", concat_audio], check=True)
    # music + sound effect (whoosh/pop/click) dono awaz ke neeche
    sfx_path = os.path.join(workdir, "sfx.wav")
    make_sfx(sfx_path, scene_durs, scenes)
    mix_inputs = ["-i", concat_audio, "-i", sfx_path]
    if args.music != "none":  # voice2 sirf music ducking ke liye chahiye;
        # mute (music none) me asplit ka dusra hissa khali reh kar ffmpeg
        # fail karta tha — isliye mute me seedha voice lo.
        mix_filters = ["[0:a]asplit=2[voice1][voice2]", "[1:a]volume=0.55[sfx]"]
        mix_labels = ["[voice1]", "[sfx]"]
    else:
        mix_filters = ["[1:a]volume=0.55[sfx]"]
        mix_labels = ["[0:a]", "[sfx]"]
    if args.music != "none":
        music_path = os.path.join(workdir, "music.wav")
        make_music(music_path, sum(scene_durs) + 0.5, args.music)
        mix_inputs += ["-i", music_path]
        mix_filters.append("[2:a][voice2]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=400[duck];[duck]volume=0.55[m]")
        mix_labels.append("[m]")
        print(f"   background music: {args.music} (generated free, awaz ke neeche)")
    print("   sound effect: whoosh/pop/click (generated free, awaz ke neeche)")
    mixed = os.path.join(workdir, "mixed.m4a")
    total_dur = sum(scene_durs)
    mix_filters.append("".join(mix_labels) +
                       f"amix=inputs={len(mix_labels)}:duration=first:normalize=0,"
                       f"loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.3,"
                       f"afade=t=out:st={max(0,total_dur-1.0):.2f}:d=1.0[a]")
    subprocess.run([FFMPEG, "-y", "-v", "error", *mix_inputs,
                    "-filter_complex", ";".join(mix_filters), "-map", "[a]",
                    "-c:a", "aac", mixed], check=True)
    audio_in = [mixed]
    subprocess.run([FFMPEG, "-y", "-v", "error", "-framerate", str(FPS),
                    "-i", os.path.join(frames_dir, "f%05d.jpg"), "-i", audio_in[0],
                    "-c:v", "libx264", "-preset", "medium", "-crf", "20",
                    "-pix_fmt", "yuv420p", "-c:a", "aac", "-shortest",
                    "-movflags", "+faststart", args.out], check=True)
    print("DONE:", args.out, f"{duration(args.out):.1f}s",
          f"{os.path.getsize(args.out)/1e6:.1f}MB")
    import shutil
    shutil.rmtree(workdir, ignore_errors=True)  # temp file saaf

if __name__ == "__main__":
    main()
