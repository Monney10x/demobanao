(function () {
  var SERVER = "";
  var $ = function (id) { return document.getElementById(id); };

  var urlInput = $("srvUrl");
  var genBtn = $("srvBtn");
  var genStatus = $("srvStatus");
  var genBar = $("srvBar");
  var genProg = $("srvProg");

  var studioWrap = $("editor");
  var studioEl = $("srvStudio");
  var backBtn = $("stBack");
  var inlineResult = $("srvResult");
  var inlineVid = $("srvVideo");
  var inlineDl = $("srvDl");
  var openEditBtn = $("srvOpenEdit");
  var studioHost = $("stHost");
  var dlBtn = $("stDl");
  var rebuildBtn = $("stRebuild");
  var stageEl = $("stStage");
  var stageBackdrop = $("stBackdrop");
  var frameEl = $("stFrame");
  var chromeUrl = $("stChromeUrl");
  var viewportEl = $("stViewport");
  var vid = $("stVideo");
  var emptyTitle = $("stEmptyTitle");
  var captionPreview = $("stCaption");
  var busyOverlay = $("stBusy");
  var busyBar = $("stBusyBar");
  var busyMsg = $("stBusyMsg");
  var playBtn = $("stPlay");
  var playIcon = $("stPlayIcon");
  var pauseIcon = $("stPauseIcon");
  var timeEl = $("stTime");
  var timeDurEl = $("stTimeDur");
  var tlLaneEl = $("stTlLane");
  var seekEl = $("stSeek");
  var noteEl = $("stNote");
  var textColorName = $("stColorName");
  var capChk = $("stCaptionChk");

  if (!studioEl || !vid) return;

  var BG_STYLES = {
    raat: {
      css: "radial-gradient(900px 600px at 85% -10%,#1d2745 0%,#0b0e17 55%)",
      txt: "#eef1f8"
    },
    baingani: {
      css: "linear-gradient(140deg,#34105e 0%,#140726 60%,#20083d 100%)",
      txt: "#f5efff"
    },
    neela: {
      css: "linear-gradient(160deg,#07306b 0%,#04101f 68%)",
      txt: "#eaf4ff"
    },
    hara: {
      css: "linear-gradient(160deg,#07402a 0%,#04150c 68%)",
      txt: "#eafff2"
    },
    sunset: {
      css: "linear-gradient(150deg,#571238 0%,#1c0716 55%,#421806 100%)",
      txt: "#fff2e8"
    },
    safed: {
      css: "linear-gradient(160deg,#ffffff 0%,#e6ebf6 100%)",
      txt: "#141a2a"
    }
  };

  var FONT_STYLES = {
    modern: { css: '"DM Sans",system-ui,sans-serif', style: "normal", weight: "500" },
    serif: { css: '"Noto Serif",Georgia,serif', style: "normal", weight: "500" },
    mono: { css: '"IBM Plex Mono",ui-monospace,monospace', style: "normal", weight: "400" },
    bolditalic: { css: '"DM Sans",system-ui,sans-serif', style: "italic", weight: "600" }
  };

  var TEXT_COLORS = {
    default: { hex: null, label: "Default" },
    safed: { hex: "#ffffff", label: "White" },
    peela: { hex: "#ffd60a", label: "Yellow" },
    narangi: { hex: "#ff8a3d", label: "Orange" },
    hara: { hex: "#3ddc84", label: "Green" },
    gulabi: { hex: "#ff6bb5", label: "Pink" },
    neela: { hex: "#4da3ff", label: "Blue" },
    kala: { hex: "#141a2a", label: "Black" }
  };

  var TEXT_SIZES = { chhota: "12px", normal: "14px", bada: "17px" };

  var state = {
    aspect: "16:9",
    music: "subtle",
    captions: true,
    bg: "raat",
    font: "modern",
    textColor: "default",
    textSize: "normal",
    mockup: "browser"
  };

  var renderedState = null;
  var activeTab = "music";
  var lastUrl = "";
  var busy = false;
  var t0 = 0;
  var timer = null;
  var seeking = false;

  function cloneState(s) {
    return {
      aspect: s.aspect,
      music: s.music,
      captions: Boolean(s.captions),
      bg: s.bg,
      font: s.font,
      textColor: s.textColor,
      textSize: s.textSize,
      mockup: s.mockup
    };
  }

  function isDirty() {
    if (!renderedState) return false;
    return (
      state.aspect !== renderedState.aspect ||
      state.music !== renderedState.music ||
      Boolean(state.captions) !== Boolean(renderedState.captions) ||
      state.bg !== renderedState.bg ||
      state.font !== renderedState.font ||
      state.textColor !== renderedState.textColor ||
      state.textSize !== renderedState.textSize ||
      state.mockup !== renderedState.mockup
    );
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    var total = Math.floor(sec);
    var m = Math.floor(total / 60);
    var s = total % 60;
    return m + ":" + (s < 10 ? "0" + s : s);
  }

  function hostFromUrl(raw) {
    try {
      return new URL(raw).hostname;
    } catch {
      return "";
    }
  }

  function sayGen(msg, isErr) {
    if (!genStatus) return;
    genStatus.textContent = msg;
    genStatus.className = "status" + (isErr ? " err" : "");
  }

  function sayStudio(msg, isErr) {
    if (!noteEl) return;
    noteEl.textContent = msg;
    noteEl.className = "db-st-note" + (isErr ? " is-err" : "");
  }

  function setBusyProgress(pct, msg) {
    var clamped = Math.max(4, Math.min(100, pct));
    if (genBar) genBar.style.transform = "scaleX(" + clamped / 100 + ")";
    if (busyBar) busyBar.style.transform = "scaleX(" + clamped / 100 + ")";
    if (msg && busyMsg) busyMsg.textContent = msg;
  }

  function elapsed() {
    var s = Math.floor((Date.now() - t0) / 1000);
    return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
  }

  function syncGenBtn() {
    if (genBtn && !busy && urlInput) {
      genBtn.disabled = !urlInput.value.trim();
    }
  }

  function syncStudioUI() {
    // Active rail tab and single visible panel
    studioEl.querySelectorAll("[data-tab]").forEach(function (btn) {
      var on = btn.dataset.tab === activeTab;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    studioEl.querySelectorAll("[data-pane]").forEach(function (pane) {
      pane.classList.toggle("is-active", pane.dataset.pane === activeTab);
    });

    // Music selection
    studioEl.querySelectorAll("[data-music]").forEach(function (row) {
      row.classList.toggle("is-active", row.dataset.music === state.music);
    });

    // Background tile selection
    studioEl.querySelectorAll("[data-bg]").forEach(function (btn) {
      var on = btn.dataset.bg === state.bg;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    // Font buttons
    studioEl.querySelectorAll("[data-font]").forEach(function (btn) {
      var on = btn.dataset.font === state.font;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    // Text color dots
    studioEl.querySelectorAll("[data-color]").forEach(function (btn) {
      var on = btn.dataset.color === state.textColor;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (textColorName) {
      textColorName.textContent = (TEXT_COLORS[state.textColor] || TEXT_COLORS.default).label;
    }

    // Text size buttons
    studioEl.querySelectorAll("[data-text-size]").forEach(function (btn) {
      var on = btn.dataset.textSize === state.textSize;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    // Captions checkbox
    if (capChk) capChk.checked = Boolean(state.captions);

    // Frame cards
    studioEl.querySelectorAll("[data-mockup]").forEach(function (btn) {
      var on = btn.dataset.mockup === state.mockup;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    // Aspect ratio cards
    studioEl.querySelectorAll("[data-aspect]").forEach(function (btn) {
      var on = btn.dataset.aspect === state.aspect;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    // Live stage visual preview (Background, Frame, Size, Text/Captions)
    var bgSpec = BG_STYLES[state.bg] || BG_STYLES.raat;
    if (stageBackdrop) {
      stageBackdrop.style.background = bgSpec.css;
    } else if (stageEl) {
      stageEl.style.background = bgSpec.css;
    }

    if (frameEl) {
      frameEl.classList.toggle("is-aspect-916", state.aspect === "9:16");
      frameEl.classList.toggle("is-aspect-11", state.aspect === "1:1");
      frameEl.classList.toggle("is-frame-browser", state.mockup === "browser");
      frameEl.classList.toggle("is-frame-mobile", state.mockup === "mobile");
      frameEl.classList.toggle("is-frame-none", state.mockup === "none");
    }

    var fontSpec = FONT_STYLES[state.font] || FONT_STYLES.modern;
    var colorSpec = TEXT_COLORS[state.textColor] || TEXT_COLORS.default;
    var captionColor = colorSpec.hex || bgSpec.txt;
    if (state.bg === "safed" && captionColor.toLowerCase() === "#ffffff") {
      captionColor = "#141a2a";
    }
    var captionBg =
      state.bg === "safed" && captionColor.toLowerCase() === "#141a2a"
        ? "rgba(255,255,255,0.88)"
        : "rgba(12,11,10,0.80)";

    if (captionPreview) {
      captionPreview.classList.toggle("is-hidden", !state.captions);
      captionPreview.style.fontFamily = fontSpec.css;
      captionPreview.style.fontStyle = fontSpec.style;
      captionPreview.style.fontWeight = fontSpec.weight;
      captionPreview.style.fontSize = TEXT_SIZES[state.textSize] || "14px";
      captionPreview.style.color = captionColor;
      captionPreview.style.background = captionBg;
    }

    if (emptyTitle) {
      emptyTitle.style.fontFamily = fontSpec.css;
      emptyTitle.style.fontStyle = fontSpec.style;
      emptyTitle.style.color = bgSpec.txt === "#141a2a" && !viewportEl.classList.contains("has-video")
        ? "#efe9de"
        : "";
    }

    if (viewportEl) {
      viewportEl.classList.toggle("is-text-preview", activeTab === "text");
    }

    var host = hostFromUrl(lastUrl || (urlInput ? urlInput.value.trim() : ""));
    if (chromeUrl) chromeUrl.textContent = host || "your-website.com";
    if (studioHost) studioHost.textContent = host || "";

    // Rebuild button state: orange when changed from last rendered video
    var dirty = isDirty();
    if (rebuildBtn) {
      rebuildBtn.disabled = busy || !lastUrl;
      rebuildBtn.classList.toggle("is-dirty", Boolean(lastUrl && dirty && !busy));
    }

    if (dlBtn) {
      var hasDl = Boolean(dlBtn.getAttribute("href"));
      dlBtn.classList.toggle("is-disabled", !hasDl);
    }

    if (!busy && lastUrl) {
      sayStudio(
        dirty
          ? "Changes ready Select Rebuild video to render again"
          : "Your video is ready Download it now because it is not stored forever",
        false
      );
    }
  }

  function openEditor() {
    if (!studioWrap || !lastUrl) return;
    if (inlineVid && !inlineVid.paused) inlineVid.pause();
    var syncTimePos = inlineVid ? inlineVid.currentTime || 0 : 0;
    studioWrap.classList.add("is-open");
    document.body.classList.add("db-editor-open");
    if (vid && syncTimePos > 0 && Number.isFinite(vid.duration) && syncTimePos < vid.duration) {
      vid.currentTime = syncTimePos;
    }
    syncPlayState();
    syncTime();
    syncStudioUI();
  }

  function closeEditor() {
    if (!studioWrap) return;
    stopPreview();
    if (vid && !vid.paused) vid.pause();
    studioWrap.classList.remove("is-open");
    document.body.classList.remove("db-editor-open");
  }

  if (openEditBtn) openEditBtn.addEventListener("click", openEditor);
  if (backBtn) backBtn.addEventListener("click", closeEditor);
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && studioWrap && studioWrap.classList.contains("is-open")) {
      closeEditor();
    }
  });

  // ---- Playback bar ----
  function syncPlayState() {
    var hasVideo = viewportEl.classList.contains("has-video");
    playBtn.disabled = !hasVideo;
    seekEl.disabled = !hasVideo;
    var playing = hasVideo && !vid.paused && !vid.ended;
    playIcon.style.display = playing ? "none" : "block";
    pauseIcon.style.display = playing ? "block" : "none";
    playBtn.setAttribute("aria-label", playing ? "Pause video" : "Play video");
  }

  function updateRuler(dur) {
    var ticks = [
      $("stTick0"),
      $("stTick1"),
      $("stTick2"),
      $("stTick3"),
      $("stTick4")
    ];
    ticks.forEach(function (el, idx) {
      if (!el) return;
      el.textContent = formatTime((dur * idx) / 4);
    });
  }

  function setSeekPct(pct) {
    var clamped = Math.max(0, Math.min(100, pct));
    seekEl.style.setProperty("--seek-pct", clamped + "%");
    if (tlLaneEl) tlLaneEl.style.setProperty("--seek-pct", clamped + "%");
  }

  function syncTime() {
    var cur = vid.currentTime || 0;
    var dur = Number.isFinite(vid.duration) ? vid.duration : 0;
    timeEl.textContent = formatTime(cur);
    if (timeDurEl) timeDurEl.textContent = formatTime(dur);
    updateRuler(dur);
    if (!seeking) {
      var pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
      seekEl.value = String(pct);
      setSeekPct(pct);
    }
  }

  function togglePlay() {
    if (!viewportEl.classList.contains("has-video")) return;
    if (vid.paused || vid.ended) {
      vid.play().catch(function () {});
    } else {
      vid.pause();
    }
  }

  playBtn.addEventListener("click", togglePlay);
  viewportEl.addEventListener("click", function () {
    if (viewportEl.classList.contains("has-video")) togglePlay();
  });

  vid.addEventListener("play", syncPlayState);
  vid.addEventListener("pause", syncPlayState);
  vid.addEventListener("ended", syncPlayState);
  vid.addEventListener("loadedmetadata", function () {
    syncTime();
    syncPlayState();
  });
  vid.addEventListener("timeupdate", syncTime);

  seekEl.addEventListener("input", function () {
    seeking = true;
    var pct = Number(seekEl.value) || 0;
    setSeekPct(pct);
    var dur = Number.isFinite(vid.duration) ? vid.duration : 0;
    if (dur > 0) {
      vid.currentTime = (pct / 100) * dur;
      timeEl.textContent = formatTime(vid.currentTime);
    }
  });
  seekEl.addEventListener("change", function () {
    seeking = false;
  });

  // ---- WebAudio music preview (same generated styles as pipeline.py) ----
  var CHORDS = {
    subtle: { c: [[220, 261.63, 329.63], [174.61, 220, 261.63]], d: 1.9, arp: 0 },
    calm: { c: [[174.61, 220, 261.63], [146.83, 174.61, 220]], d: 2.2, arp: 0 },
    upbeat: { c: [[261.63, 329.63, 392], [220, 261.63, 329.63]], d: 1.4, arp: 4 },
    cinematic: { c: [[110, 164.81, 220], [87.31, 130.81, 174.61]], d: 2.6, arp: 0, bass: true },
    happy: { c: [[261.63, 329.63, 392], [349.23, 440, 523.25]], d: 1.2, arp: 6 }
  };

  var audioCtx = null;
  var previewNodes = [];
  var previewTimer = null;
  var playingMusicKey = null;

  function stopPreview() {
    previewNodes.forEach(function (n) {
      try { n.stop(); } catch {}
    });
    previewNodes = [];
    clearTimeout(previewTimer);
    playingMusicKey = null;
    studioEl.querySelectorAll("[data-preview]").forEach(function (b) {
      b.textContent = "Preview";
      b.classList.remove("is-playing");
    });
  }

  function playPreview(styleKey, btnEl) {
    if (playingMusicKey === styleKey) {
      stopPreview();
      return;
    }
    stopPreview();
    if (styleKey === "none") {
      sayStudio("Voice only with no background music", false);
      return;
    }
    var spec = CHORDS[styleKey];
    if (!spec) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var master = audioCtx.createGain();
      master.gain.value = 0.16;
      master.connect(audioCtx.destination);
      var t0a = audioCtx.currentTime + 0.05;
      spec.c.forEach(function (chord, ci) {
        var start = t0a + ci * spec.d;
        chord.forEach(function (f) {
          var o = audioCtx.createOscillator();
          var g = audioCtx.createGain();
          o.type = "sine";
          o.frequency.value = f;
          g.gain.setValueAtTime(0, start);
          g.gain.linearRampToValueAtTime(0.5, start + 0.35);
          g.gain.setValueAtTime(0.5, start + spec.d - 0.4);
          g.gain.linearRampToValueAtTime(0, start + spec.d);
          o.connect(g);
          g.connect(master);
          o.start(start);
          o.stop(start + spec.d + 0.05);
          previewNodes.push(o);
        });
        if (spec.bass) {
          var bo = audioCtx.createOscillator();
          var bg = audioCtx.createGain();
          bo.type = "sine";
          bo.frequency.value = chord[0] / 2;
          bg.gain.setValueAtTime(0, start);
          bg.gain.linearRampToValueAtTime(0.8, start + 0.4);
          bg.gain.linearRampToValueAtTime(0, start + spec.d);
          bo.connect(bg);
          bg.connect(master);
          bo.start(start);
          bo.stop(start + spec.d + 0.05);
          previewNodes.push(bo);
        }
        if (spec.arp) {
          for (var k = 0; k < spec.d * spec.arp; k++) {
            var ao = audioCtx.createOscillator();
            var ag = audioCtx.createGain();
            var at = start + k / spec.arp;
            ao.type = "sine";
            ao.frequency.value = chord[k % 3] * 4;
            ag.gain.setValueAtTime(0.22, at);
            ag.gain.exponentialRampToValueAtTime(0.001, at + 0.22);
            ao.connect(ag);
            ag.connect(master);
            ao.start(at);
            ao.stop(at + 0.25);
            previewNodes.push(ao);
          }
        }
      });
      playingMusicKey = styleKey;
      btnEl.textContent = "Stop";
      btnEl.classList.add("is-playing");
      previewTimer = setTimeout(stopPreview, spec.c.length * spec.d * 1000 + 300);
    } catch {
      sayStudio("Audio preview could not play in this browser", true);
    }
  }

  // ---- Studio interaction wiring ----
  studioEl.querySelectorAll("[data-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeTab = btn.dataset.tab;
      syncStudioUI();
    });
  });

  studioEl.querySelectorAll("[data-music-pick]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.music = btn.dataset.musicPick;
      if ($("srvMusic") && !lastUrl) $("srvMusic").value = state.music;
      syncStudioUI();
    });
  });

  studioEl.querySelectorAll("[data-preview]").forEach(function (btn) {
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      playPreview(btn.dataset.preview, btn);
    });
  });

  studioEl.querySelectorAll("[data-bg]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.bg = btn.dataset.bg;
      syncStudioUI();
    });
  });

  studioEl.querySelectorAll("[data-font]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.font = btn.dataset.font;
      syncStudioUI();
    });
  });

  studioEl.querySelectorAll("[data-color]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.textColor = btn.dataset.color;
      syncStudioUI();
    });
  });

  studioEl.querySelectorAll("[data-text-size]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.textSize = btn.dataset.textSize;
      syncStudioUI();
    });
  });

  if (capChk) {
    capChk.addEventListener("change", function () {
      state.captions = capChk.checked;
      if ($("srvCap") && !lastUrl) $("srvCap").checked = state.captions;
      syncStudioUI();
    });
  }

  studioEl.querySelectorAll("[data-mockup]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.mockup = btn.dataset.mockup;
      syncStudioUI();
    });
  });

  studioEl.querySelectorAll("[data-aspect]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.aspect = btn.dataset.aspect;
      if ($("srvAspect") && !lastUrl) $("srvAspect").value = state.aspect;
      syncStudioUI();
    });
  });

  // Keep generator form in sync with studio before first render
  if ($("srvAspect")) {
    $("srvAspect").addEventListener("change", function () {
      if (!lastUrl) {
        state.aspect = $("srvAspect").value;
        syncStudioUI();
      }
    });
  }
  if ($("srvMusic")) {
    $("srvMusic").addEventListener("change", function () {
      if (!lastUrl) {
        state.music = $("srvMusic").value;
        syncStudioUI();
      }
    });
  }
  if ($("srvCap")) {
    $("srvCap").addEventListener("change", function () {
      if (!lastUrl) {
        state.captions = $("srvCap").checked;
        syncStudioUI();
      }
    });
  }

  // ---- URL check + Gradio Queue API (fn_index 1, 10 fields) ----
  function checkUrl(raw) {
    var u;
    try {
      u = new URL(raw.trim());
    } catch {
      return "That link looks wrong, paste the full link with https://";
    }
    if (u.protocol !== "http:" && u.protocol !== "https:") {
      return "Only http and https website links work";
    }
    if (u.username || u.password) {
      return "Do not paste a password link, use a public link";
    }
    var h = u.hostname.toLowerCase();
    if (h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || h.indexOf(".") < 0) {
      return "That is a private or local link, paste a public website link";
    }
    var m = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (m) {
      var a = +m[1];
      var b = +m[2];
      if (a === 10 || a === 127 || a === 0 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 169 && b === 254)) {
        return "That is a private network link, paste a public website link";
      }
    }
    if (h.indexOf(":") >= 0 || h.charAt(0) === "[") {
      return "That link will not work, paste a normal website link";
    }
    return null;
  }

  function sleep(ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  async function joinQueue(data, session) {
    for (var i = 0; i < 8; i++) {
      try {
        var res = await fetch(SERVER + "/gradio_api/queue/join", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: data, fn_index: 1, session_hash: session })
        });
        if (res.ok) {
          var j = await res.json();
          if (j.event_id) return j.event_id;
        } else if (res.status === 400) {
          var bad = await res.json().catch(function () { return {}; });
          throw new Error(bad.error || "Invalid link or settings");
        }
        var waitMsg = "Server is waking up, retry " + (i + 1) + " · time " + elapsed();
        sayGen(waitMsg);
        sayStudio(waitMsg);
      } catch (e) {
        if (e && /Invalid link|private|public|http/i.test(e.message || "")) throw e;
        var retryMsg = "Server is waking up, retry " + (i + 1) + " · time " + elapsed();
        sayGen(retryMsg);
        sayStudio(retryMsg);
      }
      setBusyProgress(6 + i * 3, "Waking up video server");
      await sleep(15000);
    }
    throw new Error("Server did not wake up. Wait a minute and try again.");
  }

  async function watchQueue(session) {
    var res = await fetch(SERVER + "/gradio_api/queue/data?session_hash=" + encodeURIComponent(session));
    if (!res.ok || !res.body) {
      throw new Error("Could not get server status (" + res.status + "). Try again.");
    }
    var reader = res.body.getReader();
    var dec = new TextDecoder();
    var buf = "";
    while (true) {
      var chunk = await reader.read();
      if (chunk.done) break;
      buf += dec.decode(chunk.value, { stream: true });
      var parts = buf.split("\n\n");
      buf = parts.pop();
      for (var i = 0; i < parts.length; i++) {
        var line = parts[i].trim();
        if (line.indexOf("data:") !== 0) continue;
        var ev;
        try {
          ev = JSON.parse(line.slice(5).trim());
        } catch {
          continue;
        }
        if (ev.msg === "estimation") {
          var pos = typeof ev.rank === "number" ? ev.rank : null;
          var qMsg = pos && pos > 0
            ? "In queue, " + pos + " ahead · time " + elapsed()
            : "Queued, starting soon · time " + elapsed();
          sayGen(qMsg);
          sayStudio(qMsg);
          setBusyProgress(12, qMsg);
        } else if (ev.msg === "process_starts") {
          var sMsg = "Making your video · time " + elapsed();
          sayGen(sMsg);
          sayStudio(sMsg);
          setBusyProgress(30, "Recording site and adding voice");
        } else if (ev.msg === "progress" && ev.progress_data && ev.progress_data.length) {
          var p = ev.progress_data[ev.progress_data.length - 1];
          if (typeof p.progress === "number") {
            setBusyProgress(30 + p.progress * 60, "Rendering your video");
          }
          var pMsg = "Making your video · time " + elapsed();
          sayGen(pMsg);
          sayStudio(pMsg);
        } else if (ev.msg === "process_completed") {
          if (ev.success && ev.output && ev.output.data && ev.output.data.length) {
            return ev.output.data;
          }
          var why = ev.output && ev.output.error ? ev.output.error : "Video could not be made.";
          var err = new Error(why + " Check the link and try again.");
          if (/input values/.test(why)) err.legacyRetry = true;
          throw err;
        }
      }
    }
    throw new Error("Connection to the server broke. Try again.");
  }

  function buildPayloadData(isRebuild) {
    var lang = $("srvLang") ? $("srvLang").value : "hi";
    if (!isRebuild && urlInput) {
      state.aspect = $("srvAspect") ? $("srvAspect").value : state.aspect;
      state.music = $("srvMusic") ? $("srvMusic").value : state.music;
      state.captions = $("srvCap") ? $("srvCap").checked : state.captions;
    }
    return [
      (isRebuild ? lastUrl : urlInput.value).trim(),
      lang,
      state.aspect,
      state.music,
      Boolean(state.captions),
      state.bg,
      state.font,
      state.textColor,
      state.textSize,
      state.mockup
    ];
  }

  async function runRender(isRebuild) {
    if (busy) return;
    var rawUrl = isRebuild ? lastUrl : (urlInput ? urlInput.value : "");
    var bad = checkUrl(rawUrl || "");
    if (bad) {
      sayGen(bad, true);
      sayStudio(bad, true);
      if (urlInput) urlInput.focus();
      return;
    }

    busy = true;
    stopPreview();
    if (genBtn) genBtn.disabled = true;
    if (rebuildBtn) {
      rebuildBtn.disabled = true;
      rebuildBtn.classList.remove("is-dirty");
    }
    if (genProg) genProg.style.display = "block";
    busyOverlay.classList.add("is-show");
    setBusyProgress(5, "Sending to the server");

    t0 = Date.now();
    timer = setInterval(function () {
      if (genStatus && genStatus.textContent.indexOf("time") >= 0) {
        genStatus.textContent = genStatus.textContent.replace(/time [0-9:]+/, "time " + elapsed());
      }
      if (noteEl && noteEl.textContent.indexOf("time") >= 0) {
        noteEl.textContent = noteEl.textContent.replace(/time [0-9:]+/, "time " + elapsed());
      }
    }, 1000);

    var startMsg = "Sending to the server · time 0:00";
    sayGen(startMsg);
    sayStudio(startMsg);

    try {
      var session = "db" + Math.random().toString(36).slice(2) + Date.now().toString(36);
      var data = buildPayloadData(isRebuild);
      var snapshot = cloneState(state);

      await joinQueue(data, session);
      setBusyProgress(12, "Waiting in queue");

      var out;
      try {
        out = await watchQueue(session);
      } catch (e2) {
        if (!e2.legacyRetry) throw e2;
        var legacyMsg = "Rebuilding with basic settings · time " + elapsed();
        sayGen(legacyMsg);
        sayStudio(legacyMsg);
        session = "db" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        await joinQueue(data.slice(0, 5), session);
        out = await watchQueue(session);
      }

      var playUrl = out[0] && out[0].video && out[0].video.url;
      var dlUrl = (out[1] && out[1].url) || playUrl;
      if (!playUrl) {
        throw new Error("Video was made but the link is missing. Try again.");
      }

      lastUrl = rawUrl.trim();
      renderedState = snapshot;

      if (inlineVid) {
        inlineVid.src = playUrl;
      }
      if (inlineDl) {
        inlineDl.href = dlUrl;
      }
      if (inlineResult) {
        inlineResult.classList.add("is-show");
      }

      vid.src = playUrl;
      viewportEl.classList.add("has-video");
      if (dlBtn) {
        dlBtn.href = dlUrl;
        dlBtn.classList.remove("is-disabled");
      }
      setBusyProgress(100, "Video ready");
      sayGen("Your video is ready Play it below or open Edit this video");
      sayStudio("Your video is ready Download it now because it is not stored forever");

      if (!isRebuild && inlineResult) {
        inlineResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      syncPlayState();
      syncTime();
    } catch (e) {
      if (genProg) genProg.style.display = "none";
      var msg = (e && e.message) || "Something went wrong. Try again.";
      sayGen(msg, true);
      sayStudio(msg, true);
    } finally {
      clearInterval(timer);
      busy = false;
      busyOverlay.classList.remove("is-show");
      syncGenBtn();
      syncStudioUI();
    }
  }

  if (genBtn) genBtn.addEventListener("click", function () { runRender(false); });
  if (rebuildBtn) rebuildBtn.addEventListener("click", function () { runRender(true); });
  if (urlInput) {
    urlInput.addEventListener("input", function () {
      syncGenBtn();
      syncStudioUI();
    });
    syncGenBtn();
  }

  // Prefill URL from ?url= query parameter
  var q = new URLSearchParams(location.search).get("url");
  if (q && urlInput && !urlInput.value) {
    urlInput.value = q;
    syncGenBtn();
  }

  syncPlayState();
  syncTime();
  syncStudioUI();
})();
