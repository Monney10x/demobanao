(function () {
  var SERVER = "https://raju124-demobanao.hf.space";
  var $ = function (id) { return document.getElementById(id); };

  var urlInput = $("srvUrl");
  var genBtn = $("srvBtn");
  var genStatus = $("srvStatus");
  var genBar = $("srvBar");
  var genProg = $("srvProg");
  var inlineResult = $("srvResult");
  var inlineVid = $("srvVideo");
  var inlineDl = $("srvDl");
  var openEditBtn = $("srvOpenEdit");
  var navStudioBtn = $("navStudioBtn");

  var studioWrap = $("editor");
  var studioEl = $("srvStudio");
  var studioBody = $("stBody");
  if (!studioWrap || !studioEl || !studioBody) return;

  var backBtn = $("stBack");
  var undoBtn = $("stUndo");
  var redoBtn = $("stRedo");
  var resetBtn = $("stReset");
  var collapseDrawerBtn = $("stCollapseDrawer");
  var toggleLayersBtn = $("stToggleLayers");
  var studioHost = $("stHost");
  var dlBtn = $("stDl");
  var rebuildBtn = $("stRebuild");

  var stageBackdrop = $("stBackdrop");
  var stageBlur = $("stBlurLayer");
  var frameEl = $("stFrame");
  var browserChrome = $("stChromeBrowser");
  var mobileChrome = $("stChromeMobile");
  var chromeUrl = $("stChromeUrl");
  var viewportEl = $("stViewport");
  var vid = $("stVideo");
  var dropzone = $("stDropzone");
  var filePickBtn = $("stFileBtn");
  var fileInput = $("stFileInput");
  var captionPreview = $("stCaption");
  var busyOverlay = $("stBusy");
  var busyBar = $("stBusyBar");
  var busyMsg = $("stBusyMsg");

  var playBtn = $("stPlay");
  var playIcon = $("stPlayIcon");
  var pauseIcon = $("stPauseIcon");
  var skipBackBtn = $("stSkipBack");
  var skipFwdBtn = $("stSkipFwd");
  var timeEl = $("stTime");
  var timeDurEl = $("stTimeDur");
  var fitBtn = $("stFitBtn");
  var stageZoomRange = $("stStageZoom");
  var stageZoomVal = $("stStageZoomVal");
  var tlAspectSel = $("stTlAspect");
  var noteEl = $("stNote");

  var videoLane = $("stVideoLane");
  var videoClipLabel = $("stVideoClipLabel");
  var zoomLane = $("stZoomLane");
  var playheadEl = $("stPlayhead");
  var seekEl = $("stSeek");
  var layersList = $("stLayersList");

  var BG_STYLES = {
    raat: { css: "radial-gradient(900px 600px at 85% -10%,#1d2745 0%,#0b0e17 55%)", txt: "#eef1f8", label: "Night" },
    baingani: { css: "linear-gradient(140deg,#34105e 0%,#140726 60%,#20083d 100%)", txt: "#f5efff", label: "Purple" },
    neela: { css: "linear-gradient(160deg,#07306b 0%,#04101f 68%)", txt: "#eaf4ff", label: "Blue" },
    hara: { css: "linear-gradient(160deg,#07402a 0%,#04150c 68%)", txt: "#eafff2", label: "Green" },
    sunset: { css: "linear-gradient(150deg,#571238 0%,#1c0716 55%,#421806 100%)", txt: "#fff2e8", label: "Sunset" },
    safed: { css: "linear-gradient(160deg,#ffffff 0%,#e6ebf6 100%)", txt: "#141a2a", label: "White" }
  };

  var FONT_STYLES = {
    modern: { css: '"DM Sans",system-ui,sans-serif', style: "normal", weight: "500", label: "Modern" },
    serif: { css: '"Noto Serif",Georgia,serif', style: "normal", weight: "500", label: "Serif" },
    mono: { css: '"IBM Plex Mono",ui-monospace,monospace', style: "normal", weight: "400", label: "Mono" },
    bolditalic: { css: '"DM Sans",system-ui,sans-serif', style: "italic", weight: "600", label: "Bold Italic" }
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

  var MOCKUP_PRESETS = {
    macosDark: { mockup: "browser", theme: "dark", label: "macOS Dark" },
    chromeLight: { mockup: "browser", theme: "light", label: "Browser" },
    chromeGlass: { mockup: "browser", theme: "glass", label: "Browser Glass" },
    mobileDark: { mockup: "mobile", theme: "dark", label: "Mobile" },
    minimal: { mockup: "none", theme: "dark", label: "Minimal" },
    none: { mockup: "none", theme: "dark", label: "No Frame" }
  };

  function defaultState() {
    return {
      lang: $("srvLang") ? $("srvLang").value : "hi",
      aspect: "16:9",
      music: "subtle",
      captions: true,
      captionText: "Your narrated caption preview",
      bg: "raat",
      bgMode: "wallpaper",
      bgColorMode: "gradient",
      bgType: "linear",
      bgAngle: 135,
      bgStop1: "#1d2745",
      bgStop2: "#0b0e17",
      bgBlur: 0,
      bgPadding: 18,
      bgRadius: 12,
      font: "modern",
      textColor: "default",
      textSize: "normal",
      mockup: "browser",
      mockupPreset: "macosDark",
      mockupTheme: "dark",
      frameColor: "#18181b",
      pageUrl: "",
      headerScale: 100,
      headerOpacity: 100,
      stageZoom: 1,
      zoomFragments: []
    };
  }

  var state = defaultState();
  var renderedState = null;
  var undoStack = [];
  var redoStack = [];
  var activeTab = "background";
  var selectedFragId = null;
  var lastUrl = "";
  var localFileName = "";
  var localObjectUrl = "";
  var busy = false;
  var t0 = 0;
  var timer = null;
  var seeking = false;
  var zoomRaf = null;

  function cloneState(s) {
    return JSON.parse(JSON.stringify(s));
  }

  function pushHistory() {
    undoStack.push(cloneState(state));
    if (undoStack.length > 40) undoStack.shift();
    redoStack = [];
    syncHistoryButtons();
  }

  function syncHistoryButtons() {
    if (undoBtn) undoBtn.disabled = undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = redoStack.length === 0;
  }

  function undo() {
    if (!undoStack.length) return;
    redoStack.push(cloneState(state));
    state = undoStack.pop();
    selectedFragId = null;
    syncAll();
  }

  function redo() {
    if (!redoStack.length) return;
    undoStack.push(cloneState(state));
    state = redoStack.pop();
    selectedFragId = null;
    syncAll();
  }

  function isDirty() {
    if (!renderedState || !lastUrl) return false;
    return (
      state.lang !== renderedState.lang ||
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
    try { return new URL(raw).hostname; } catch { return ""; }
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

  function computeBackdropCss() {
    if (state.bgMode === "none") return "transparent";
    if (state.bgMode === "color") {
      if (state.bgColorMode === "solid") return state.bgStop1;
      if (state.bgType === "radial") {
        return "radial-gradient(circle at 50% 40%, " + state.bgStop1 + " 0%, " + state.bgStop2 + " 100%)";
      }
      if (state.bgType === "conic") {
        return "conic-gradient(from " + state.bgAngle + "deg, " + state.bgStop1 + ", " + state.bgStop2 + ", " + state.bgStop1 + ")";
      }
      return "linear-gradient(" + state.bgAngle + "deg, " + state.bgStop1 + " 0%, " + state.bgStop2 + " 100%)";
    }
    return (BG_STYLES[state.bg] || BG_STYLES.raat).css;
  }

  function renderLayers() {
    if (!layersList) return;
    var hasVideo = viewportEl.classList.contains("has-video");
    var dur = Number.isFinite(vid.duration) ? vid.duration : 0;
    var hostLabel = localFileName || hostFromUrl(lastUrl) || (hasVideo ? "Demo clip" : "No media");
    var bgLabel = state.bgMode === "none"
      ? "Transparent"
      : state.bgMode === "color"
        ? (state.bgColorMode === "solid" ? state.bgStop1 : "Custom gradient")
        : (BG_STYLES[state.bg] || BG_STYLES.raat).label;
    var mockLabel = (MOCKUP_PRESETS[state.mockupPreset] || MOCKUP_PRESETS.macosDark).label;

    var html = "";
    html += '<div class="db-layer-row" data-layer-tab="size">' +
      '<span class="db-layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/></svg></span>' +
      '<div class="db-layer-meta"><div class="db-layer-name">Video Clip</div><div class="db-layer-sub">' + escHtml(hostLabel) + (dur > 0 ? " · " + formatTime(dur) : "") + "</div></div></div>";

    html += '<div class="db-layer-row" data-layer-tab="mockup">' +
      '<span class="db-layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20"/></svg></span>' +
      '<div class="db-layer-meta"><div class="db-layer-name">Mockup Frame</div><div class="db-layer-sub">' + escHtml(mockLabel) + "</div></div>" +
      '<button class="db-layer-act" type="button" data-layer-toggle="mockup" title="Toggle frame"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button></div>';

    html += '<div class="db-layer-row" data-layer-tab="text">' +
      '<span class="db-layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7V4h16v3"/><path d="M12 4v16"/></svg></span>' +
      '<div class="db-layer-meta"><div class="db-layer-name">Captions</div><div class="db-layer-sub">' + (state.captions ? (FONT_STYLES[state.font] || FONT_STYLES.modern).label : "Hidden") + "</div></div>" +
      '<button class="db-layer-act" type="button" data-layer-toggle="captions" title="Toggle captions"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button></div>';

    html += '<div class="db-layer-row" data-layer-tab="background">' +
      '<span class="db-layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/></svg></span>' +
      '<div class="db-layer-meta"><div class="db-layer-name">Background</div><div class="db-layer-sub">' + escHtml(bgLabel) + "</div></div></div>";

    state.zoomFragments.forEach(function (frag, idx) {
      var activeCls = frag.id === selectedFragId ? " is-active" : "";
      html += '<div class="db-layer-row' + activeCls + '" data-layer-frag="' + frag.id + '">' +
        '<span class="db-layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg></span>' +
        '<div class="db-layer-meta"><div class="db-layer-name">Zoom ' + (idx + 1) + '</div><div class="db-layer-sub">' + formatTime(frag.start) + " to " + formatTime(frag.start + frag.dur) + " · " + frag.scale.toFixed(1) + "x</div></div>" +
        '<button class="db-layer-act" type="button" data-del-frag="' + frag.id + '" title="Delete zoom"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg></button></div>';
    });

    layersList.innerHTML = html;

    layersList.querySelectorAll("[data-layer-tab]").forEach(function (row) {
      row.addEventListener("click", function () {
        activeTab = row.dataset.layerTab;
        studioBody.classList.remove("is-drawer-collapsed");
        syncStudioUI();
      });
    });

    layersList.querySelectorAll("[data-layer-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        pushHistory();
        if (btn.dataset.layerToggle === "captions") {
          state.captions = !state.captions;
        } else if (btn.dataset.layerToggle === "mockup") {
          if (state.mockup === "none") {
            state.mockup = "browser";
            state.mockupPreset = "macosDark";
          } else {
            state.mockup = "none";
            state.mockupPreset = "none";
          }
        }
        syncAll();
      });
    });

    layersList.querySelectorAll("[data-layer-frag]").forEach(function (row) {
      row.addEventListener("click", function () {
        selectedFragId = row.dataset.layerFrag;
        activeTab = "zoom";
        studioBody.classList.remove("is-drawer-collapsed");
        syncAll();
      });
    });

    layersList.querySelectorAll("[data-del-frag]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        deleteFragment(btn.dataset.delFrag);
      });
    });
  }

  function escHtml(str) {
    return String(str || "").replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function renderZoomTrack() {
    if (!zoomLane) return;
    var dur = Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 20;
    zoomLane.innerHTML = "";
    state.zoomFragments.forEach(function (frag) {
      var leftPct = Math.max(0, Math.min(98, (frag.start / dur) * 100));
      var widthPct = Math.max(4, Math.min(100 - leftPct, (frag.dur / dur) * 100));
      var el = document.createElement("button");
      el.type = "button";
      el.className = "db-zoom-frag" + (frag.id === selectedFragId ? " is-selected" : "");
      el.style.left = leftPct + "%";
      el.style.width = widthPct + "%";
      el.textContent = frag.scale.toFixed(1) + "x";
      el.addEventListener("click", function (ev) {
        ev.stopPropagation();
        selectedFragId = frag.id;
        activeTab = "zoom";
        studioBody.classList.remove("is-drawer-collapsed");
        syncAll();
      });
      zoomLane.appendChild(el);
    });
  }

  function syncZoomInspector() {
    var box = $("stZoomEditor");
    var emptyHint = $("stZoomEmpty");
    var frag = state.zoomFragments.find(function (f) { return f.id === selectedFragId; });
    if (!box || !emptyHint) return;
    if (!frag) {
      box.style.display = "none";
      emptyHint.style.display = "block";
      return;
    }
    box.style.display = "block";
    emptyHint.style.display = "none";
    var dur = Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 20;
    $("stFragScale").value = String(frag.scale);
    $("stFragScaleVal").textContent = frag.scale.toFixed(1) + "x";
    $("stFragStart").max = String(Math.max(1, dur - 0.5));
    $("stFragStart").value = String(frag.start);
    $("stFragStartVal").textContent = formatTime(frag.start);
    $("stFragDur").max = String(Math.max(1, Math.min(15, dur)));
    $("stFragDur").value = String(frag.dur);
    $("stFragDurVal").textContent = frag.dur.toFixed(1) + "s";
  }

  function deleteFragment(id) {
    if (!id) return;
    pushHistory();
    state.zoomFragments = state.zoomFragments.filter(function (f) { return f.id !== id; });
    if (selectedFragId === id) selectedFragId = null;
    syncAll();
  }

  function applyLivePlaybackZoom() {
    if (!vid) return;
    var t = vid.currentTime || 0;
    var activeFrag = state.zoomFragments.find(function (f) {
      return t >= f.start && t <= f.start + f.dur;
    });
    vid.style.transform = activeFrag ? "scale(" + activeFrag.scale + ")" : "scale(1)";
  }

  function syncStudioUI() {
    // Active rail tab + pane
    studioEl.querySelectorAll("[data-tab]").forEach(function (btn) {
      var on = btn.dataset.tab === activeTab;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    studioEl.querySelectorAll("[data-pane]").forEach(function (pane) {
      pane.classList.toggle("is-active", pane.dataset.pane === activeTab);
    });

    // Background subtabs
    var isColorMode = state.bgMode === "color";
    studioEl.querySelectorAll("[data-bg-tab]").forEach(function (btn) {
      btn.classList.toggle("is-active", (btn.dataset.bgTab === "color") === isColorMode);
    });
    if ($("stBgWallpaperPane")) $("stBgWallpaperPane").style.display = isColorMode ? "none" : "block";
    if ($("stBgColorPane")) $("stBgColorPane").style.display = isColorMode ? "block" : "none";

    studioEl.querySelectorAll("[data-bg]").forEach(function (btn) {
      var on = state.bgMode === "wallpaper" && btn.dataset.bg === state.bg;
      btn.classList.toggle("is-active", on);
    });
    if ($("stBgNoneBtn")) $("stBgNoneBtn").classList.toggle("is-active", state.bgMode === "none");

    studioEl.querySelectorAll("[data-bg-colormode]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.bgColormode === state.bgColorMode);
    });
    studioEl.querySelectorAll("[data-bg-type]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.bgType === state.bgType);
    });
    if ($("stBgTypeWrap")) $("stBgTypeWrap").style.display = state.bgColorMode === "solid" ? "none" : "block";
    if ($("stBgAngleWrap")) $("stBgAngleWrap").style.display = state.bgColorMode === "gradient" && state.bgType !== "radial" ? "block" : "none";
    if ($("stBgStop2Wrap")) $("stBgStop2Wrap").style.display = state.bgColorMode === "solid" ? "none" : "flex";

    if ($("stBgAngle")) $("stBgAngle").value = String(state.bgAngle);
    if ($("stBgAngleVal")) $("stBgAngleVal").textContent = state.bgAngle + "°";
    if ($("stBgStop1")) $("stBgStop1").value = state.bgStop1;
    if ($("stBgStop1Hex")) $("stBgStop1Hex").textContent = state.bgStop1.toUpperCase();
    if ($("stBgStop2")) $("stBgStop2").value = state.bgStop2;
    if ($("stBgStop2Hex")) $("stBgStop2Hex").textContent = state.bgStop2.toUpperCase();

    if ($("stBgBlur")) $("stBgBlur").value = String(state.bgBlur);
    if ($("stBgBlurVal")) $("stBgBlurVal").textContent = state.bgBlur + "px";
    if ($("stBgPad")) $("stBgPad").value = String(state.bgPadding);
    if ($("stBgPadVal")) $("stBgPadVal").textContent = state.bgPadding + "px";
    if ($("stBgRad")) $("stBgRad").value = String(state.bgRadius);
    if ($("stBgRadVal")) $("stBgRadVal").textContent = state.bgRadius + "px";

    // Mockup controls
    var preset = MOCKUP_PRESETS[state.mockupPreset] || MOCKUP_PRESETS.macosDark;
    if ($("stMockupHeroLabel")) $("stMockupHeroLabel").textContent = preset.label;
    if ($("stMockupHeroArt")) {
      $("stMockupHeroArt").className = "db-mockup-hero-art" +
        (state.mockup === "mobile" ? " is-mobile" : state.mockup === "none" ? " is-none" : "") +
        (state.mockupTheme === "dark" ? " is-dark" : "");
    }
    studioEl.querySelectorAll("[data-mockup-preset]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.mockupPreset === state.mockupPreset);
    });
    studioEl.querySelectorAll("[data-mockup-theme]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.mockupTheme === state.mockupTheme);
    });
    studioEl.querySelectorAll("[data-frame-color]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.frameColor === state.frameColor);
    });
    if ($("stHeaderScale")) $("stHeaderScale").value = String(state.headerScale);
    if ($("stHeaderScaleVal")) $("stHeaderScaleVal").textContent = state.headerScale + "%";
    if ($("stHeaderOpacity")) $("stHeaderOpacity").value = String(state.headerOpacity);
    if ($("stHeaderOpacityVal")) $("stHeaderOpacityVal").textContent = state.headerOpacity + "%";

    var displayHost = state.pageUrl.trim() || hostFromUrl(lastUrl || (urlInput ? urlInput.value.trim() : "")) || "your-website.com";
    if ($("stPageUrl") && document.activeElement !== $("stPageUrl")) {
      $("stPageUrl").value = state.pageUrl || (lastUrl || "");
    }

    // Text controls
    studioEl.querySelectorAll("[data-font]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.font === state.font);
    });
    studioEl.querySelectorAll("[data-color]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.color === state.textColor);
    });
    if ($("stColorName")) $("stColorName").textContent = (TEXT_COLORS[state.textColor] || TEXT_COLORS.default).label;
    studioEl.querySelectorAll("[data-text-size]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.textSize === state.textSize);
    });
    if ($("stCaptionChk")) $("stCaptionChk").checked = Boolean(state.captions);
    if ($("stCapText") && document.activeElement !== $("stCapText")) $("stCapText").value = state.captionText;

    // Audio controls
    studioEl.querySelectorAll("[data-lang-pick]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.langPick === state.lang);
    });
    studioEl.querySelectorAll("[data-music]").forEach(function (row) {
      row.classList.toggle("is-active", row.dataset.music === state.music);
    });

    // Size controls
    studioEl.querySelectorAll("[data-aspect]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.aspect === state.aspect);
    });
    if (tlAspectSel) tlAspectSel.value = state.aspect;

    // Live Stage Rendering
    var backdropCss = computeBackdropCss();
    if (stageBackdrop) {
      stageBackdrop.style.padding = state.bgPadding + "px";
      stageBackdrop.style.background = backdropCss;
    }
    if (stageBlur) {
      stageBlur.style.background = backdropCss;
      stageBlur.style.filter = state.bgBlur > 0 ? "blur(" + state.bgBlur + "px)" : "none";
    }

    if (frameEl) {
      frameEl.classList.toggle("is-aspect-916", state.aspect === "9:16");
      frameEl.classList.toggle("is-aspect-11", state.aspect === "1:1");
      frameEl.classList.toggle("is-frame-browser", state.mockup === "browser");
      frameEl.classList.toggle("is-frame-mobile", state.mockup === "mobile");
      frameEl.classList.toggle("is-frame-none", state.mockup === "none");
      frameEl.style.borderRadius = state.mockup === "mobile" ? Math.max(20, state.bgRadius + 10) + "px" : state.bgRadius + "px";
      frameEl.style.borderColor = state.mockup === "mobile" ? state.frameColor : "rgba(255,255,255,0.14)";
      frameEl.style.transform = "scale(" + state.stageZoom + ")";
    }

    if (browserChrome) {
      browserChrome.classList.toggle("is-light", state.mockupTheme === "light");
      browserChrome.classList.toggle("is-glass", state.mockupTheme === "glass");
      browserChrome.style.opacity = String(state.headerOpacity / 100);
      browserChrome.style.padding = Math.round(7 * (state.headerScale / 100)) + "px 12px";
      if (state.mockupTheme === "dark") browserChrome.style.background = state.frameColor;
      else browserChrome.style.background = "";
    }
    if (mobileChrome) {
      mobileChrome.style.opacity = String(state.headerOpacity / 100);
      mobileChrome.style.background = state.frameColor;
    }

    if (chromeUrl) chromeUrl.textContent = displayHost;
    if (studioHost) studioHost.textContent = hostFromUrl(lastUrl) || localFileName || "Studio";

    // Caption Preview
    var bgSpec = BG_STYLES[state.bg] || BG_STYLES.raat;
    var fontSpec = FONT_STYLES[state.font] || FONT_STYLES.modern;
    var colorSpec = TEXT_COLORS[state.textColor] || TEXT_COLORS.default;
    var capColor = colorSpec.hex || (state.bgMode === "wallpaper" ? bgSpec.txt : "#f4f4f5");
    if (state.bgMode === "wallpaper" && state.bg === "safed" && capColor.toLowerCase() === "#ffffff") {
      capColor = "#141a2a";
    }
    if (captionPreview) {
      captionPreview.textContent = state.captionText || "Your narrated caption preview";
      captionPreview.classList.toggle("is-hidden", !state.captions);
      captionPreview.style.fontFamily = fontSpec.css;
      captionPreview.style.fontStyle = fontSpec.style;
      captionPreview.style.fontWeight = fontSpec.weight;
      captionPreview.style.fontSize = TEXT_SIZES[state.textSize] || "14px";
      captionPreview.style.color = capColor;
    }

    if (viewportEl) {
      viewportEl.classList.toggle("is-text-preview", activeTab === "text");
    }

    if (stageZoomRange) stageZoomRange.value = String(state.stageZoom);
    if (stageZoomVal) stageZoomVal.textContent = state.stageZoom.toFixed(1) + "x";

    // Rebuild & Download buttons
    var dirty = isDirty();
    if (rebuildBtn) {
      rebuildBtn.disabled = busy || !lastUrl;
      rebuildBtn.classList.toggle("is-dirty", Boolean(lastUrl && dirty && !busy));
    }
    if (dlBtn) {
      var hasDl = Boolean(dlBtn.getAttribute("href"));
      dlBtn.classList.toggle("is-disabled", !hasDl);
      dlBtn.classList.toggle("is-ready", Boolean(hasDl && !dirty));
    }

    if (!busy) {
      if (lastUrl) {
        sayStudio(
          dirty
            ? "Server settings changed, select Rebuild video"
            : "Video ready, download MP4 or keep editing",
          false
        );
      } else if (localFileName) {
        sayStudio("Local video loaded, paste a website URL on the main form for AI voice MP4", false);
      }
    }
  }

  function syncAll() {
    syncStudioUI();
    syncZoomInspector();
    renderZoomTrack();
    renderLayers();
    syncHistoryButtons();
    applyLivePlaybackZoom();
  }

  // ---- Open / Close Studio ----
  function openEditor() {
    if (inlineVid && !inlineVid.paused) inlineVid.pause();
    var pos = inlineVid ? inlineVid.currentTime || 0 : 0;
    studioWrap.classList.add("is-open");
    document.body.classList.add("db-editor-open");
    if (vid && pos > 0 && Number.isFinite(vid.duration) && pos < vid.duration) {
      vid.currentTime = pos;
    }
    syncPlayState();
    syncTime();
    syncAll();
  }

  function closeEditor() {
    stopPreview();
    if (vid && !vid.paused) vid.pause();
    studioWrap.classList.remove("is-open");
    document.body.classList.remove("db-editor-open");
  }

  if (openEditBtn) openEditBtn.addEventListener("click", openEditor);
  if (navStudioBtn) {
    navStudioBtn.addEventListener("click", function (ev) {
      ev.preventDefault();
      openEditor();
    });
  }
  if (backBtn) backBtn.addEventListener("click", closeEditor);

  if (collapseDrawerBtn) {
    collapseDrawerBtn.addEventListener("click", function () {
      studioBody.classList.toggle("is-drawer-collapsed");
    });
  }
  if (toggleLayersBtn) {
    toggleLayersBtn.addEventListener("click", function () {
      studioBody.classList.toggle("is-layers-collapsed");
    });
  }
  if (undoBtn) undoBtn.addEventListener("click", undo);
  if (redoBtn) redoBtn.addEventListener("click", redo);
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      pushHistory();
      var preservedUrl = state.pageUrl;
      state = defaultState();
      state.pageUrl = preservedUrl;
      selectedFragId = null;
      syncAll();
    });
  }

  document.addEventListener("keydown", function (ev) {
    if (!studioWrap.classList.contains("is-open")) return;
    var tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
    var typing = tag === "input" || tag === "textarea" || tag === "select";
    if (ev.key === "Escape") {
      if (selectedFragId) {
        selectedFragId = null;
        syncAll();
      } else {
        closeEditor();
      }
    } else if ((ev.key === "Delete" || ev.key === "Backspace") && selectedFragId && !typing) {
      ev.preventDefault();
      deleteFragment(selectedFragId);
    }
  });

  // ---- Local Video Dropzone Upload ----
  function loadLocalVideoFile(file) {
    if (!file || !file.type.startsWith("video/")) {
      sayStudio("Please select an MP4, WebM, or MOV video file", true);
      return;
    }
    if (localObjectUrl) URL.revokeObjectURL(localObjectUrl);
    localObjectUrl = URL.createObjectURL(file);
    localFileName = file.name;
    vid.src = localObjectUrl;
    viewportEl.classList.add("has-video");
    if (dlBtn) {
      dlBtn.href = localObjectUrl;
      dlBtn.download = file.name || "demobanao-video.mp4";
    }
    syncPlayState();
    syncTime();
    syncAll();
  }

  if (filePickBtn && fileInput) {
    filePickBtn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      fileInput.click();
    });
    dropzone.addEventListener("click", function () {
      if (!viewportEl.classList.contains("has-video")) fileInput.click();
    });
    fileInput.addEventListener("change", function () {
      if (fileInput.files && fileInput.files[0]) loadLocalVideoFile(fileInput.files[0]);
    });
    dropzone.addEventListener("dragover", function (ev) {
      ev.preventDefault();
      dropzone.classList.add("is-drag");
    });
    dropzone.addEventListener("dragleave", function () {
      dropzone.classList.remove("is-drag");
    });
    dropzone.addEventListener("drop", function (ev) {
      ev.preventDefault();
      dropzone.classList.remove("is-drag");
      if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0]) {
        loadLocalVideoFile(ev.dataTransfer.files[0]);
      }
    });
  }

  // ---- Timeline & Playback Controls ----
  function syncPlayState() {
    var hasVideo = viewportEl.classList.contains("has-video");
    playBtn.disabled = !hasVideo;
    seekEl.disabled = !hasVideo;
    if (skipBackBtn) skipBackBtn.disabled = !hasVideo;
    if (skipFwdBtn) skipFwdBtn.disabled = !hasVideo;
    var playing = hasVideo && !vid.paused && !vid.ended;
    playIcon.style.display = playing ? "none" : "block";
    pauseIcon.style.display = playing ? "block" : "none";
    playBtn.setAttribute("aria-label", playing ? "Pause video" : "Play video");
  }

  function updateRuler(dur) {
    var ticks = [$("stTick0"), $("stTick1"), $("stTick2"), $("stTick3"), $("stTick4")];
    ticks.forEach(function (el, idx) {
      if (el) el.textContent = formatTime((dur * idx) / 4);
    });
  }

  function setPlayheadPct(pct) {
    var clamped = Math.max(0, Math.min(100, pct));
    if (playheadEl) playheadEl.style.setProperty("--playhead", String(clamped / 100));
  }

  function syncTime() {
    var cur = vid.currentTime || 0;
    var dur = Number.isFinite(vid.duration) ? vid.duration : 0;
    timeEl.textContent = formatTime(cur);
    if (timeDurEl) timeDurEl.textContent = formatTime(dur);
    updateRuler(dur);
    if (videoClipLabel) {
      var hasVideo = viewportEl.classList.contains("has-video");
      videoClipLabel.textContent = hasVideo
        ? (localFileName || hostFromUrl(lastUrl) || "Demo video") + " · " + formatTime(dur)
        : "No Media · 0:00";
    }
    if (!seeking) {
      var pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
      seekEl.value = String(pct);
      setPlayheadPct(pct);
    }
    applyLivePlaybackZoom();
  }

  function startZoomLoop() {
    cancelAnimationFrame(zoomRaf);
    function tick() {
      applyLivePlaybackZoom();
      if (!vid.paused && !vid.ended) zoomRaf = requestAnimationFrame(tick);
    }
    zoomRaf = requestAnimationFrame(tick);
  }

  function togglePlay() {
    if (!viewportEl.classList.contains("has-video")) return;
    if (vid.paused || vid.ended) vid.play().catch(function () {});
    else vid.pause();
  }

  playBtn.addEventListener("click", togglePlay);
  viewportEl.addEventListener("click", function () {
    if (viewportEl.classList.contains("has-video")) togglePlay();
  });

  if (skipBackBtn) {
    skipBackBtn.addEventListener("click", function () {
      if (!viewportEl.classList.contains("has-video")) return;
      vid.currentTime = Math.max(0, (vid.currentTime || 0) - 5);
      syncTime();
    });
  }
  if (skipFwdBtn) {
    skipFwdBtn.addEventListener("click", function () {
      if (!viewportEl.classList.contains("has-video")) return;
      var dur = Number.isFinite(vid.duration) ? vid.duration : 0;
      vid.currentTime = Math.min(dur, (vid.currentTime || 0) + 5);
      syncTime();
    });
  }

  vid.addEventListener("play", function () { syncPlayState(); startZoomLoop(); });
  vid.addEventListener("pause", function () { syncPlayState(); cancelAnimationFrame(zoomRaf); });
  vid.addEventListener("ended", function () { syncPlayState(); cancelAnimationFrame(zoomRaf); });
  vid.addEventListener("loadedmetadata", function () { syncTime(); syncPlayState(); syncAll(); });
  vid.addEventListener("timeupdate", syncTime);

  seekEl.addEventListener("input", function () {
    seeking = true;
    var pct = Number(seekEl.value) || 0;
    setPlayheadPct(pct);
    var dur = Number.isFinite(vid.duration) ? vid.duration : 0;
    if (dur > 0) {
      vid.currentTime = (pct / 100) * dur;
      timeEl.textContent = formatTime(vid.currentTime);
      applyLivePlaybackZoom();
    }
  });
  seekEl.addEventListener("change", function () { seeking = false; });

  if (zoomLane) {
    zoomLane.addEventListener("click", function (ev) {
      var rect = zoomLane.getBoundingClientRect();
      var frac = Math.max(0, Math.min(1, (ev.clientX - rect.left) / Math.max(1, rect.width)));
      var dur = Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 20;
      addZoomFragmentAt(Math.max(0, Math.min(dur - 1.5, frac * dur)));
    });
  }

  if (stageZoomRange) {
    stageZoomRange.addEventListener("input", function () {
      state.stageZoom = Number(stageZoomRange.value) || 1;
      syncStudioUI();
    });
  }
  if (fitBtn) {
    fitBtn.addEventListener("click", function () {
      state.stageZoom = 1;
      syncStudioUI();
    });
  }
  if (tlAspectSel) {
    tlAspectSel.addEventListener("change", function () {
      pushHistory();
      state.aspect = tlAspectSel.value;
      if ($("srvAspect") && !lastUrl) $("srvAspect").value = state.aspect;
      syncAll();
    });
  }

  // ---- WebAudio Music Preview ----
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
    previewNodes.forEach(function (n) { try { n.stop(); } catch {} });
    previewNodes = [];
    clearTimeout(previewTimer);
    playingMusicKey = null;
    studioEl.querySelectorAll("[data-preview]").forEach(function (b) {
      b.textContent = "Preview";
      b.classList.remove("is-playing");
    });
  }

  function playPreview(styleKey, btnEl) {
    if (playingMusicKey === styleKey) { stopPreview(); return; }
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
          var o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.type = "sine"; o.frequency.value = f;
          g.gain.setValueAtTime(0, start);
          g.gain.linearRampToValueAtTime(0.5, start + 0.35);
          g.gain.setValueAtTime(0.5, start + spec.d - 0.4);
          g.gain.linearRampToValueAtTime(0, start + spec.d);
          o.connect(g); g.connect(master);
          o.start(start); o.stop(start + spec.d + 0.05);
          previewNodes.push(o);
        });
        if (spec.bass) {
          var bo = audioCtx.createOscillator(), bg = audioCtx.createGain();
          bo.type = "sine"; bo.frequency.value = chord[0] / 2;
          bg.gain.setValueAtTime(0, start);
          bg.gain.linearRampToValueAtTime(0.8, start + 0.4);
          bg.gain.linearRampToValueAtTime(0, start + spec.d);
          bo.connect(bg); bg.connect(master);
          bo.start(start); bo.stop(start + spec.d + 0.05);
          previewNodes.push(bo);
        }
        if (spec.arp) {
          for (var k = 0; k < spec.d * spec.arp; k++) {
            var ao = audioCtx.createOscillator(), ag = audioCtx.createGain();
            var at = start + k / spec.arp;
            ao.type = "sine"; ao.frequency.value = chord[k % 3] * 4;
            ag.gain.setValueAtTime(0.22, at);
            ag.gain.exponentialRampToValueAtTime(0.001, at + 0.22);
            ao.connect(ag); ag.connect(master);
            ao.start(at); ao.stop(at + 0.25);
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

  // ---- Panel Controls Wiring ----
  studioEl.querySelectorAll("[data-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeTab = btn.dataset.tab;
      studioBody.classList.remove("is-drawer-collapsed");
      syncStudioUI();
    });
  });

  studioEl.querySelectorAll("[data-bg-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.bgMode = btn.dataset.bgTab;
      syncAll();
    });
  });

  if ($("stBgNoneBtn")) {
    $("stBgNoneBtn").addEventListener("click", function () {
      pushHistory();
      state.bgMode = "none";
      syncAll();
    });
  }

  studioEl.querySelectorAll("[data-bg]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.bgMode = "wallpaper";
      state.bg = btn.dataset.bg;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-bg-colormode]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.bgMode = "color";
      state.bgColorMode = btn.dataset.bgColormode;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-bg-type]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.bgMode = "color";
      state.bgType = btn.dataset.bgType;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-color-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.bgMode = "color";
      state.bgStop1 = btn.dataset.c1;
      state.bgStop2 = btn.dataset.c2;
      if (btn.dataset.serverBg) state.bg = btn.dataset.serverBg;
      syncAll();
    });
  });

  function bindRange(id, prop, isFloat) {
    var el = $(id);
    if (!el) return;
    el.addEventListener("mousedown", pushHistory);
    el.addEventListener("touchstart", pushHistory, { passive: true });
    el.addEventListener("input", function () {
      state[prop] = isFloat ? parseFloat(el.value) : parseInt(el.value, 10);
      syncAll();
    });
  }
  bindRange("stBgAngle", "bgAngle", false);
  bindRange("stBgBlur", "bgBlur", false);
  bindRange("stBgPad", "bgPadding", false);
  bindRange("stBgRad", "bgRadius", false);
  bindRange("stHeaderScale", "headerScale", false);
  bindRange("stHeaderOpacity", "headerOpacity", false);

  if ($("stBgStop1")) {
    $("stBgStop1").addEventListener("input", function () {
      state.bgMode = "color";
      state.bgStop1 = $("stBgStop1").value;
      syncAll();
    });
    $("stBgStop1").addEventListener("change", pushHistory);
  }
  if ($("stBgStop2")) {
    $("stBgStop2").addEventListener("input", function () {
      state.bgMode = "color";
      state.bgStop2 = $("stBgStop2").value;
      syncAll();
    });
    $("stBgStop2").addEventListener("change", pushHistory);
  }

  studioEl.querySelectorAll("[data-mockup-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      var key = btn.dataset.mockupPreset;
      var spec = MOCKUP_PRESETS[key] || MOCKUP_PRESETS.macosDark;
      state.mockupPreset = key;
      state.mockup = spec.mockup;
      state.mockupTheme = spec.theme;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-mockup-theme]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.mockupTheme = btn.dataset.mockupTheme;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-frame-color]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.frameColor = btn.dataset.frameColor;
      syncAll();
    });
  });

  if ($("stPageUrl")) {
    $("stPageUrl").addEventListener("input", function () {
      state.pageUrl = $("stPageUrl").value;
      syncStudioUI();
    });
  }
  if ($("stRemoveMockup")) {
    $("stRemoveMockup").addEventListener("click", function () {
      pushHistory();
      state.mockup = "none";
      state.mockupPreset = "none";
      syncAll();
    });
  }

  studioEl.querySelectorAll("[data-font]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.font = btn.dataset.font;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-color]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.textColor = btn.dataset.color;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-text-size]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.textSize = btn.dataset.textSize;
      syncAll();
    });
  });

  if ($("stCaptionChk")) {
    $("stCaptionChk").addEventListener("change", function () {
      pushHistory();
      state.captions = $("stCaptionChk").checked;
      if ($("srvCap") && !lastUrl) $("srvCap").checked = state.captions;
      syncAll();
    });
  }
  if ($("stCapText")) {
    $("stCapText").addEventListener("input", function () {
      state.captionText = $("stCapText").value;
      syncStudioUI();
    });
  }

  studioEl.querySelectorAll("[data-lang-pick]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.lang = btn.dataset.langPick;
      if ($("srvLang") && !lastUrl) $("srvLang").value = state.lang;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-music-pick]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.music = btn.dataset.musicPick;
      if ($("srvMusic") && !lastUrl) $("srvMusic").value = state.music;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-preview]").forEach(function (btn) {
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      playPreview(btn.dataset.preview, btn);
    });
  });

  studioEl.querySelectorAll("[data-aspect]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.aspect = btn.dataset.aspect;
      if ($("srvAspect") && !lastUrl) $("srvAspect").value = state.aspect;
      syncAll();
    });
  });

  function addZoomFragmentAt(startSec) {
    pushHistory();
    var dur = Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 20;
    var s = Math.max(0, Math.min(dur - 0.8, startSec));
    var frag = {
      id: "z" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      start: Number(s.toFixed(2)),
      dur: Math.min(2.5, Math.max(0.8, dur - s)),
      scale: 1.4
    };
    state.zoomFragments.push(frag);
    selectedFragId = frag.id;
    activeTab = "zoom";
    syncAll();
  }

  if ($("stAddFragBtn")) {
    $("stAddFragBtn").addEventListener("click", function () {
      addZoomFragmentAt(vid.currentTime || 0);
    });
  }

  function bindFragRange(id, prop) {
    var el = $(id);
    if (!el) return;
    el.addEventListener("input", function () {
      var frag = state.zoomFragments.find(function (f) { return f.id === selectedFragId; });
      if (!frag) return;
      frag[prop] = parseFloat(el.value);
      syncAll();
    });
  }
  bindFragRange("stFragScale", "scale");
  bindFragRange("stFragStart", "start");
  bindFragRange("stFragDur", "dur");

  if ($("stDelFragBtn")) {
    $("stDelFragBtn").addEventListener("click", function () {
      if (selectedFragId) deleteFragment(selectedFragId);
    });
  }

  // Keep generator form in sync before first render
  ["srvLang", "srvAspect", "srvMusic", "srvCap"].forEach(function (id) {
    var el = $(id);
    if (!el) return;
    el.addEventListener("change", function () {
      if (lastUrl) return;
      if (id === "srvLang") state.lang = el.value;
      if (id === "srvAspect") state.aspect = el.value;
      if (id === "srvMusic") state.music = el.value;
      if (id === "srvCap") state.captions = el.checked;
      syncAll();
    });
  });

  // ---- Gradio Queue API (fn_index 1, 10 fields) ----
  function checkUrl(raw) {
    var u;
    try { u = new URL(raw.trim()); } catch { return "That link looks wrong, paste the full link with https://"; }
    if (u.protocol !== "http:" && u.protocol !== "https:") return "Only http and https website links work";
    if (u.username || u.password) return "Do not paste a password link, use a public link";
    var h = u.hostname.toLowerCase();
    if (h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || h.indexOf(".") < 0) {
      return "That is a private or local link, paste a public website link";
    }
    var m = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (m) {
      var a = +m[1], b = +m[2];
      if (a === 10 || a === 127 || a === 0 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 169 && b === 254)) {
        return "That is a private network link, paste a public website link";
      }
    }
    if (h.indexOf(":") >= 0 || h.charAt(0) === "[") return "That link will not work, paste a normal website link";
    return null;
  }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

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
    if (!res.ok || !res.body) throw new Error("Could not get server status (" + res.status + "). Try again.");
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
        try { ev = JSON.parse(line.slice(5).trim()); } catch { continue; }
        if (ev.msg === "estimation") {
          var pos = typeof ev.rank === "number" ? ev.rank : null;
          var qMsg = pos && pos > 0 ? "In queue, " + pos + " ahead · time " + elapsed() : "Queued, starting soon · time " + elapsed();
          sayGen(qMsg); sayStudio(qMsg); setBusyProgress(12, qMsg);
        } else if (ev.msg === "process_starts") {
          var sMsg = "Making your video · time " + elapsed();
          sayGen(sMsg); sayStudio(sMsg); setBusyProgress(30, "Recording site and adding voice");
        } else if (ev.msg === "progress" && ev.progress_data && ev.progress_data.length) {
          var p = ev.progress_data[ev.progress_data.length - 1];
          if (typeof p.progress === "number") setBusyProgress(30 + p.progress * 60, "Rendering your video");
          var pMsg = "Making your video · time " + elapsed();
          sayGen(pMsg); sayStudio(pMsg);
        } else if (ev.msg === "process_completed") {
          if (ev.success && ev.output && ev.output.data && ev.output.data.length) return ev.output.data;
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
    if (!isRebuild && urlInput) {
      state.lang = $("srvLang") ? $("srvLang").value : state.lang;
      state.aspect = $("srvAspect") ? $("srvAspect").value : state.aspect;
      state.music = $("srvMusic") ? $("srvMusic").value : state.music;
      state.captions = $("srvCap") ? $("srvCap").checked : state.captions;
    }
    return [
      (isRebuild ? lastUrl : urlInput.value).trim(),
      state.lang,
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
      if (urlInput && !isRebuild) urlInput.focus();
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
        sayGen(legacyMsg); sayStudio(legacyMsg);
        session = "db" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        await joinQueue(data.slice(0, 5), session);
        out = await watchQueue(session);
      }

      var playUrl = out[0] && out[0].video && out[0].video.url;
      var dlUrl = (out[1] && out[1].url) || playUrl;
      if (!playUrl) throw new Error("Video was made but the link is missing. Try again.");

      lastUrl = rawUrl.trim();
      localFileName = "";
      renderedState = snapshot;
      if (!state.pageUrl) state.pageUrl = lastUrl;

      if (inlineVid) inlineVid.src = playUrl;
      if (inlineDl) inlineDl.href = dlUrl;
      if (inlineResult) inlineResult.classList.add("is-show");

      vid.src = playUrl;
      viewportEl.classList.add("has-video");
      if (dlBtn) {
        dlBtn.href = dlUrl;
        dlBtn.download = "demobanao-video.mp4";
      }
      setBusyProgress(100, "Video ready");
      sayGen("Your video is ready, play it below or open Edit this video");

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
      syncAll();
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

  var q = new URLSearchParams(location.search).get("url");
  if (q && urlInput && !urlInput.value) {
    urlInput.value = q;
    syncGenBtn();
  }

  syncPlayState();
  syncTime();
  syncAll();
})();
