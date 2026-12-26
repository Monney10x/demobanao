(function () {
  var SERVER = "https://raju124-demobanao.hf.space";
  var $ = function (id) { return document.getElementById(id); };

  var urlInput = $("srvUrl");
  var genBtn = $("srvBtn");
  var genStatus = $("srvStatus");
  var genBar = $("srvBar");
  var genProg = $("srvProg");
  var genProgLabel = $("srvProgLabel");
  var genProgTime = $("srvProgTime");
  var genPct = $("srvPct");
  var genSteps = $("srvSteps");
  var formWrap = $("srvFormWrap");
  var scriptReviewEl = $("srvScriptReview");
  var scriptMetaEl = $("srvScriptMeta");
  var scriptTargetEl = $("srvScriptTarget");
  var scriptListEl = $("srvScriptList");
  var scriptWarnEl = $("srvScriptWarn");
  var genFromScriptBtn = $("srvGenFromScript");
  var scriptRetryBtn = $("srvScriptRetry");
  var scriptBackBtn = $("srvScriptBack");
  var inlineResult = $("srvResult");
  var inlineVid = $("srvVideo");
  var inlineDl = $("srvDl");
  var openEditBtn = $("srvOpenEdit");

  var studioWrap = $("editor");
  var studioEl = $("srvStudio");
  var studioBody = $("stBody");
  if (!studioWrap || !studioEl || !studioBody) return;

  var backBtn = $("stBack");
  var undoBtn = $("stUndo");
  var redoBtn = $("stRedo");
  var resetBtn = $("stReset");
  var saveBtn = $("stSave");
  var collapseDrawerBtn = $("stCollapseDrawer");
  var toggleLayersBtn = $("stToggleLayers");
  var studioHost = $("stHost");
  var rebuildBtn = $("stRebuild");
  var exportBtn = $("stExport");
  var dlBtn = $("stDl");

  var mockupTriggerBtn = $("stMockupTrigger");
  var mockupPopover = $("stMockupPopover");
  var popCountEl = $("stPopCount");
  var popGridEl = $("stPopGrid");

  var bgWallpaperPane = $("stBgWallpaperPane");
  var bgColorPane = $("stBgColorPane");
  var bgImagePane = $("stBgImagePane");
  var bgImgBtn = $("stBgImgBtn");
  var bgImgInput = $("stBgImgInput");
  var bgImgPreview = $("stBgImgPreview");
  var bgImgClearBtn = $("stBgImgClear");
  var bgGradBox = $("stBgGradBox");
  var colorsLabelEl = $("stColorsLabel");
  var addStopBtn = $("stAddStopBtn");
  var stopsListEl = $("stStopsList");
  var gradBarEl = $("stGradBar");
  var bgSolidBox = $("stBgSolidBox");
  var solidColorInput = $("stSolidColor");
  var solidHexInput = $("stSolidHex");
  var copyHexBtn = $("stCopyHex");
  var bgShadowRange = $("stBgShadow");
  var bgShadowVal = $("stBgShadowVal");

  var elemShapesPane = $("stElemShapesPane");
  var elemTextPane = $("stElemTextPane");
  var elemUploadsPane = $("stElemUploadsPane");
  var addTextOverlayBtn = $("stAddTextOverlayBtn");
  var overlayImgBtn = $("stOverlayImgBtn");
  var overlayImgInput = $("stOverlayImgInput");
  var swapVideoBtn = $("stSwapVideoBtn");
  var voiceCaptionChk = $("stVoiceCaptionChk");

  var stageEl = $("stStage");
  var stageBackdrop = $("stBackdrop");
  var stageBlur = $("stBlurLayer");
  var frameEl = $("stFrame");
  var browserChrome = $("stChromeBrowser");
  var mobileChrome = $("stChromeMobile");
  var ideChrome = $("stChromeIde");
  var chromeUrl = $("stChromeUrl");
  var ideFileEl = $("stIdeFile");
  var viewportEl = $("stViewport");
  var vid = $("stVideo");
  var overlayLayer = $("stOverlayLayer");
  var dropzone = $("stDropzone");
  var filePickBtn = $("stFileBtn");
  var fileInput = $("stFileInput");
  var captionPreview = $("stCaption");
  var busyOverlay = $("stBusy");
  var busyBar = $("stBusyBar");
  var busyMsg = $("stBusyMsg");
  var busyTime = $("stBusyTime");
  var busyPct = $("stBusyPct");
  var busySteps = $("stBusySteps");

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
    auto: { css: "radial-gradient(900px 600px at 85% -10%,#1d2745 0%,#0b0e17 55%)", txt: "#eef1f8", label: "Auto" },
    raat: { css: "radial-gradient(900px 600px at 85% -10%,#1d2745 0%,#0b0e17 55%)", txt: "#eef1f8", label: "Night" },
    baingani: { css: "linear-gradient(140deg,#34105e 0%,#140726 60%,#20083d 100%)", txt: "#f5efff", label: "Purple" },
    neela: { css: "linear-gradient(160deg,#07306b 0%,#04101f 68%)", txt: "#eaf4ff", label: "Blue" },
    hara: { css: "linear-gradient(160deg,#07402a 0%,#04150c 68%)", txt: "#eafff2", label: "Green" },
    sunset: { css: "linear-gradient(150deg,#571238 0%,#1c0716 55%,#421806 100%)", txt: "#fff2e8", label: "Sunset" },
    safed: { css: "linear-gradient(160deg,#ffffff 0%,#e6ebf6 100%)", txt: "#141a2a", label: "White" }
  };

  var BG_MESHES = {
    aurora: { css: "radial-gradient(circle at 22% 24%,rgba(236,72,153,0.75),transparent 52%),radial-gradient(circle at 78% 76%,rgba(59,130,246,0.78),transparent 55%),#09090b", txt: "#f5efff", label: "Aurora", serverBg: "baingani" },
    ember: { css: "radial-gradient(circle at 26% 22%,rgba(255,106,26,0.78),transparent 54%),radial-gradient(circle at 80% 78%,rgba(124,45,18,0.85),transparent 58%),#0b0e17", txt: "#fff2e8", label: "Ember", serverBg: "sunset" }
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

  var MOCKUP_GALLERY = [
    { id: "macosDark", cat: "browser", mockup: "browser", chrome: "browser", theme: "dark", label: "macOS Dark", thumb: "is-dark" },
    { id: "macosLight", cat: "browser", mockup: "browser", chrome: "browser", theme: "light", label: "macOS Light", thumb: "" },
    { id: "macosGlass", cat: "browser", mockup: "browser", chrome: "browser", theme: "glass", label: "macOS Glass", thumb: "is-glass" },
    { id: "chromeLight", cat: "browser", mockup: "browser", chrome: "browser", theme: "light", label: "Browser", thumb: "" },
    { id: "chromeGlass", cat: "browser", mockup: "browser", chrome: "browser", theme: "glass", label: "Glass", thumb: "is-glass" },
    { id: "browserDark", cat: "browser", mockup: "browser", chrome: "browser", theme: "dark", label: "Browser Dark", thumb: "is-dark" },
    { id: "iphoneSlim", cat: "mobile", mockup: "mobile", chrome: "mobile", theme: "dark", label: "iPhone Slim", thumb: "is-mobile is-dark" },
    { id: "mobileGlass", cat: "mobile", mockup: "mobile", chrome: "mobile", theme: "glass", label: "Glass Curve", thumb: "is-mobile" },
    { id: "hardShell", cat: "mobile", mockup: "mobile", chrome: "mobile", theme: "light", label: "Hard Shell", thumb: "is-mobile" },
    { id: "s24Ultra", cat: "mobile", mockup: "mobile", chrome: "mobile", theme: "dark", label: "S24 Ultra", thumb: "is-mobile is-dark" },
    { id: "ideDark", cat: "ide", mockup: "browser", chrome: "ide", theme: "dark", label: "Code IDE", thumb: "is-ide", ideFile: "index.tsx" },
    { id: "ideApp", cat: "ide", mockup: "browser", chrome: "ide", theme: "dark", label: "IDE Python", thumb: "is-ide", ideFile: "app.py" },
    { id: "none", cat: "browser", mockup: "none", chrome: "none", theme: "dark", label: "No Frame", thumb: "is-none" }
  ];

  var MOCKUP_BY_ID = {};
  MOCKUP_GALLERY.forEach(function (item) {
    MOCKUP_BY_ID[item.id] = item;
  });

  var SHAPE_SVGS = {
    square: '<svg viewBox="0 0 24 24" fill="rgba(255,106,26,0.22)" stroke="#ff6a1a" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/></svg>',
    circle: '<svg viewBox="0 0 24 24" fill="rgba(59,130,246,0.22)" stroke="#60a5fa" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg>',
    triangle: '<svg viewBox="0 0 24 24" fill="rgba(34,197,94,0.22)" stroke="#4ade80" stroke-width="2"><polygon points="12 3 21 19 3 19"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="#ff6a1a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="rgba(250,204,21,0.28)" stroke="#facc15" stroke-width="1.8"><polygon points="12 2 15 8.5 22 9.5 17 14.5 18.2 21.5 12 18.2 5.8 21.5 7 14.5 2 9.5 9 8.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="rgba(244,63,94,0.24)" stroke="#fb7185" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    speech: '<svg viewBox="0 0 24 24" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.1A8 8 0 1 1 21 12z"/></svg>',
    hexagon: '<svg viewBox="0 0 24 24" fill="rgba(168,85,247,0.22)" stroke="#c084fc" stroke-width="2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/></svg>',
    diamond: '<svg viewBox="0 0 24 24" fill="rgba(45,212,191,0.22)" stroke="#2dd4bf" stroke-width="2"><polygon points="12 2 22 12 12 22 2 12"/></svg>',
    badge: '<svg viewBox="0 0 24 24" fill="rgba(168,85,247,0.24)" stroke="#c084fc" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="6"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="rgba(250,204,21,0.24)" stroke="#fde047" stroke-width="1.8"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>',
    ring: '<svg viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2.2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  var GRAPHIC_SVGS = {
    glowAmber: '<svg viewBox="0 0 24 24"><defs><radialGradient id="dbGa"><stop offset="0%" stop-color="#ff6a1a" stop-opacity="0.95"/><stop offset="100%" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient></defs><circle cx="12" cy="12" r="11" fill="url(#dbGa)"/></svg>',
    glowBlue: '<svg viewBox="0 0 24 24"><defs><radialGradient id="dbGb"><stop offset="0%" stop-color="#3b82f6" stop-opacity="0.95"/><stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/></radialGradient></defs><circle cx="12" cy="12" r="11" fill="url(#dbGb)"/></svg>',
    glowViolet: '<svg viewBox="0 0 24 24"><defs><radialGradient id="dbGv"><stop offset="0%" stop-color="#a855f7" stop-opacity="0.95"/><stop offset="100%" stop-color="#a855f7" stop-opacity="0"/></radialGradient></defs><circle cx="12" cy="12" r="11" fill="url(#dbGv)"/></svg>',
    glowMint: '<svg viewBox="0 0 24 24"><defs><radialGradient id="dbGm"><stop offset="0%" stop-color="#22c55e" stop-opacity="0.95"/><stop offset="100%" stop-color="#22c55e" stop-opacity="0"/></radialGradient></defs><circle cx="12" cy="12" r="11" fill="url(#dbGm)"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="#38bdf8"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg>',
    cursor: '<svg viewBox="0 0 24 24" fill="#ffffff" stroke="#18181b" stroke-width="1.5"><polygon points="4 3 19 11 11 13 9 20"/></svg>',
    playBadge: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff6a1a"/><polygon points="10 8 17 12 10 16" fill="#ffffff"/></svg>',
    verified: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#3b82f6"/><polyline points="8.5 12.5 11 15 16 9.5" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="#f97316"><path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-3 1.5-5.5 3-7 0 2 1 3 2 3-1-2 0-4 0-6z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="#facc15"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2.4" stroke-linecap="round"><polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/></svg>',
    ribbon: '<svg viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="2"><circle cx="12" cy="9" r="6"/><polyline points="8.5 14 7 21 12 18.5 17 21 15.5 14"/></svg>'
  };

  function normalizeLength(val) {
    var n = Number(val);
    return (n === 15 || n === 30 || n === 60) ? n : 60;
  }

  function defaultState() {
    return {
      lang: $("srvLang") ? $("srvLang").value : "hi",
      aspect: $("srvAspect") ? $("srvAspect").value : "16:9",
      music: $("srvMusic") ? $("srvMusic").value : "subtle",
      captions: $("srvCap") ? $("srvCap").checked : true,
      length: $("srvLength") ? normalizeLength($("srvLength").value) : 60,
      captionText: "Your narrated caption preview",
      bg: "auto",
      bgMesh: "",
      bgImageUrl: "",
      bgMode: "wallpaper",
      bgColorMode: "gradient",
      bgType: "linear",
      bgAngle: 135,
      bgStops: [
        { color: "#1d2745", pos: 0 },
        { color: "#0b0e17", pos: 100 }
      ],
      bgSolid: "#27272a",
      bgBlur: 0,
      bgPadding: 18,
      bgRadius: 12,
      bgShadow: 55,
      font: "modern",
      textColor: "default",
      textSize: "normal",
      mockup: "browser",
      mockupPreset: "macosDark",
      mockupChrome: "browser",
      mockupTheme: "dark",
      frameColor: "#18181b",
      pageUrl: "",
      ideFile: "index.tsx",
      headerScale: 100,
      headerOpacity: 100,
      stageZoom: 1,
      zoomFragments: [],
      overlays: []
    };
  }

  var state = defaultState();
  var renderedState = null;
  var undoStack = [];
  var redoStack = [];
  var activeTab = "background";
  var activeElemTab = "elements";
  var activePopFilter = "all";
  var selectedFragId = null;
  var selectedOverlayId = null;
  var dragOverlayState = null;
  var lastUrl = "";
  var localFileName = "";
  var localObjectUrl = "";
  var busy = false;
  var t0 = 0;
  var timer = null;
  var seeking = false;
  var zoomRaf = null;
  var saveResetTimer = null;
  var copyResetTimer = null;

  function cloneState(s) {
    return JSON.parse(JSON.stringify(s));
  }

  function normalizeStops(stops) {
    if (!Array.isArray(stops) || stops.length < 2) {
      return [{ color: "#1d2745", pos: 0 }, { color: "#0b0e17", pos: 100 }];
    }
    return stops.map(function (st, idx) {
      return {
        color: /^#[0-9a-fA-F]{6}$/.test(st && st.color || "") ? st.color : "#27272a",
        pos: typeof (st && st.pos) === "number" ? Math.max(0, Math.min(100, Math.round(st.pos))) : (idx === 0 ? 0 : 100)
      };
    });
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
    state.bgStops = normalizeStops(state.bgStops);
    selectedFragId = null;
    selectedOverlayId = null;
    syncAll();
  }

  function redo() {
    if (!redoStack.length) return;
    undoStack.push(cloneState(state));
    state = redoStack.pop();
    state.bgStops = normalizeStops(state.bgStops);
    selectedFragId = null;
    selectedOverlayId = null;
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
      state.mockup !== renderedState.mockup ||
      normalizeLength(state.length) !== normalizeLength(renderedState.length)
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

  function escHtml(str) {
    return String(str || "").replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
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

  var currentPct = 0;
  var progressLog = [];

  function formatMMSS(totalSec) {
    var sec = Math.max(0, Math.floor(Number(totalSec) || 0));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? "0" + m : String(m)) + ":" + (s < 10 ? "0" + s : String(s));
  }

  function elapsed() {
    var s = Math.floor((Date.now() - t0) / 1000);
    return formatMMSS(s);
  }

  function updateBusyTime() {
    var t = elapsed();
    if (genProgTime) genProgTime.textContent = t;
    if (busyTime) busyTime.textContent = t;
  }

  function parsePercentFromEntry(p, label) {
    if (p && typeof p.percent === "number" && Number.isFinite(p.percent)) {
      return Math.max(0, Math.min(100, p.percent));
    }
    if (p && typeof p.pct === "number" && Number.isFinite(p.pct)) {
      return Math.max(0, Math.min(100, p.pct));
    }
    if (p && typeof p.progress === "number" && Number.isFinite(p.progress)) {
      if (p.progress > 1) return Math.max(0, Math.min(100, p.progress));
      if (p.progress >= 0) {
        if (p.progress === 1 && typeof p.length === "number" && p.length > 0 && typeof p.index === "number" && p.index < p.length) {
          return Math.max(0, Math.min(100, (p.index / p.length) * 100));
        }
        return Math.max(0, Math.min(100, p.progress * 100));
      }
    }
    if (p && typeof p.index === "number" && typeof p.length === "number" && p.length > 0) {
      return Math.max(0, Math.min(100, (p.index / p.length) * 100));
    }
    var m = String(label || "").match(/(\d{1,3}(?:\.\d+)?)\s*%/);
    if (m) {
      var n = Number(m[1]);
      if (Number.isFinite(n)) return Math.max(0, Math.min(100, n));
    }
    return null;
  }

  function parseTimeFromEntry(p) {
    if (!p || typeof p !== "object") return "";
    var raw = p.time !== undefined ? p.time
      : p.elapsed !== undefined ? p.elapsed
      : p.duration !== undefined ? p.duration
      : p.timestamp !== undefined ? p.timestamp
      : undefined;
    if (typeof raw === "number" && Number.isFinite(raw)) {
      return formatMMSS(raw);
    }
    if (typeof raw === "string") {
      var trimmed = raw.trim();
      if (trimmed) return trimmed;
    }
    return "";
  }

  function parseServerProgress(ev) {
    var list = ev && Array.isArray(ev.progress_data) ? ev.progress_data : [];
    if (!list.length) return null;
    var label = "";
    var pct = null;
    var time = "";
    for (var i = list.length - 1; i >= 0; i--) {
      var item = list[i];
      if (!item || typeof item !== "object") continue;
      var rawLabel = String(item.label || item.Label || item.desc || item.description || item.status || item.message || "").trim();
      if (!label && rawLabel) label = rawLabel;
      if (pct === null) pct = parsePercentFromEntry(item, rawLabel);
      if (!time) time = parseTimeFromEntry(item);
      if (label && pct !== null && time) break;
    }
    return { label: label, pct: pct, time: time };
  }

  function setBusyBar(pct, msg) {
    if (typeof pct === "number" && Number.isFinite(pct)) {
      currentPct = Math.max(0, Math.min(100, pct));
    }
    var scale = currentPct <= 0 ? 0 : Math.min(1, currentPct / 100);
    var pctText = Math.round(currentPct) + "%";
    if (genBar) genBar.style.transform = "scaleX(" + scale + ")";
    if (busyBar) busyBar.style.transform = "scaleX(" + scale + ")";
    if (genPct) genPct.textContent = pctText;
    if (busyPct) busyPct.textContent = pctText;
    if (msg) {
      if (genProgLabel) genProgLabel.textContent = msg;
      if (busyMsg) busyMsg.textContent = msg;
    }
  }

  function appendStepRow(olEl, entry) {
    if (!olEl) return;
    var prev = olEl.querySelectorAll("li.is-active, li.is-error");
    for (var i = 0; i < prev.length; i++) {
      prev[i].classList.remove("is-active", "is-error");
      prev[i].classList.add("is-done");
    }
    var li = document.createElement("li");
    li.className = "is-active";

    var dot = document.createElement("span");
    dot.className = "db-gp-dot";
    dot.setAttribute("aria-hidden", "true");

    var txt = document.createElement("span");
    txt.className = "db-gp-txt";
    txt.textContent = entry.label;

    var timeEl = document.createElement("span");
    timeEl.className = "db-gp-step-time";
    timeEl.textContent = entry.time;

    li.appendChild(dot);
    li.appendChild(txt);
    li.appendChild(timeEl);
    olEl.appendChild(li);
    olEl.scrollTop = olEl.scrollHeight;
  }

  function resetProgressLog(initialMsg) {
    progressLog = [];
    currentPct = 0;
    if (genSteps) genSteps.innerHTML = "";
    if (busySteps) busySteps.innerHTML = "";
    setBusyBar(0, initialMsg || "Waiting for server…");
    if (genProgTime) genProgTime.textContent = "00:00";
    if (busyTime) busyTime.textContent = "00:00";
  }

  function pushProgressEntry(parsed) {
    if (!parsed) return;
    if (parsed.pct !== null) setBusyBar(parsed.pct, parsed.label || undefined);
    else if (parsed.label) setBusyBar(currentPct, parsed.label);

    if (!parsed.label) return;
    var rawTime = parsed.time || "";
    var pctKey = parsed.pct !== null ? String(Math.round(parsed.pct * 10) / 10) : "";
    var sig = parsed.label + "\u0000" + pctKey + "\u0000" + rawTime;
    var last = progressLog.length ? progressLog[progressLog.length - 1] : null;
    // Skip only exact identical back-to-back heartbeat frames; repeated labels after another update or with a new percent/time always append a new row
    if (last && last.sig === sig) return;

    var displayTime = rawTime || elapsed();
    var entry = { label: parsed.label, pct: parsed.pct, time: displayTime, sig: sig };
    progressLog.push(entry);
    appendStepRow(genSteps, entry);
    appendStepRow(busySteps, entry);
  }

  function markAllProgressDone(olEl) {
    if (!olEl) return;
    var items = olEl.querySelectorAll("li");
    for (var i = 0; i < items.length; i++) {
      items[i].classList.remove("is-active", "is-error");
      items[i].classList.add("is-done");
    }
  }

  function markLastProgressError(olEl) {
    if (!olEl) return;
    var items = olEl.querySelectorAll("li");
    if (!items.length) return;
    var last = items[items.length - 1];
    last.classList.remove("is-active", "is-done");
    last.classList.add("is-error");
  }

  function finishProgressSuccess(msg) {
    setBusyBar(100, msg || "Done");
    markAllProgressDone(genSteps);
    markAllProgressDone(busySteps);
  }

  function finishProgressError(msg) {
    setBusyBar(currentPct, msg || "Error");
    markLastProgressError(genSteps);
    markLastProgressError(busySteps);
  }

  function syncGenBtn() {
    if (genBtn && !busy && urlInput) {
      genBtn.disabled = !urlInput.value.trim();
    }
  }

  function storageKey(url) {
    return "demobanao.studio.v2:" + (url || "draft");
  }

  function saveStudioState() {
    var payload = cloneState(state);
    try {
      localStorage.setItem(storageKey(lastUrl), JSON.stringify(payload));
    } catch {
      try {
        payload.bgImageUrl = "";
        localStorage.setItem(storageKey(lastUrl), JSON.stringify(payload));
      } catch {
        sayStudio("Could not save edits in browser storage", true);
        return;
      }
    }
    if (saveBtn) {
      saveBtn.classList.add("is-saved");
      var span = saveBtn.querySelector("span");
      if (span) span.textContent = "Saved";
      clearTimeout(saveResetTimer);
      saveResetTimer = setTimeout(function () {
        saveBtn.classList.remove("is-saved");
        if (span) span.textContent = "Save";
      }, 1600);
    }
    sayStudio("Studio edits saved in this browser", false);
  }

  function tryLoadSavedState(url) {
    try {
      var raw = localStorage.getItem(storageKey(url));
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return false;
      var base = defaultState();
      Object.keys(base).forEach(function (k) {
        if (parsed[k] !== undefined) base[k] = parsed[k];
      });
      base.bgStops = normalizeStops(base.bgStops);
      base.length = normalizeLength(base.length);
      if (!Array.isArray(base.zoomFragments)) base.zoomFragments = [];
      if (!Array.isArray(base.overlays)) base.overlays = [];
      state = base;
      return true;
    } catch {
      return false;
    }
  }

  function computeGradientCss() {
    var stops = normalizeStops(state.bgStops)
      .slice()
      .sort(function (a, b) { return a.pos - b.pos; });
    var stopStr = stops.map(function (st) { return st.color + " " + st.pos + "%"; }).join(", ");
    if (state.bgType === "radial") {
      return "radial-gradient(circle at 50% 45%, " + stopStr + ")";
    }
    if (state.bgType === "conic") {
      return "conic-gradient(from " + state.bgAngle + "deg, " + stopStr + ", " + stops[0].color + ")";
    }
    return "linear-gradient(" + state.bgAngle + "deg, " + stopStr + ")";
  }

  function computeBackdropCss() {
    if (state.bgMode === "none") return "transparent";
    if (state.bgMode === "image") {
      if (state.bgImageUrl) {
        return 'url("' + state.bgImageUrl.replace(/"/g, '\\"') + '") center/cover no-repeat';
      }
      return (BG_STYLES[state.bg] || BG_STYLES.raat).css;
    }
    if (state.bgMode === "color") {
      if (state.bgColorMode === "solid") return state.bgSolid || "#27272a";
      return computeGradientCss();
    }
    if (state.bgMode === "wallpaper" && state.bgMesh && BG_MESHES[state.bgMesh]) {
      return BG_MESHES[state.bgMesh].css;
    }
    return (BG_STYLES[state.bg] || BG_STYLES.raat).css;
  }

  function renderGradientStops() {
    if (!stopsListEl) return;
    state.bgStops = normalizeStops(state.bgStops);
    var canDelete = state.bgStops.length > 2;
    stopsListEl.innerHTML = state.bgStops.map(function (st, idx) {
      return (
        '<div class="db-stop-row" data-stop-idx="' + idx + '">' +
          '<input class="db-stop-color" type="color" value="' + escHtml(st.color) + '" data-stop-color="' + idx + '" aria-label="Color stop ' + (idx + 1) + '">' +
          '<div class="db-stop-meta">' +
            '<div class="db-stop-top"><span>' + escHtml(st.color.toUpperCase()) + '</span><span>' + st.pos + '%</span></div>' +
            '<input class="db-range" type="range" min="0" max="100" step="1" value="' + st.pos + '" data-stop-pos="' + idx + '" aria-label="Stop ' + (idx + 1) + ' position">' +
          "</div>" +
          '<button class="db-stop-del" type="button" data-stop-del="' + idx + '" title="Remove color"' + (canDelete ? "" : " disabled") + ">" +
            '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
          "</button>" +
        "</div>"
      );
    }).join("");

    stopsListEl.querySelectorAll("[data-stop-color]").forEach(function (inp) {
      inp.addEventListener("change", pushHistory);
      inp.addEventListener("input", function () {
        var i = parseInt(inp.dataset.stopColor, 10);
        if (!state.bgStops[i]) return;
        state.bgMode = "color";
        state.bgColorMode = "gradient";
        state.bgStops[i].color = inp.value;
        var row = inp.closest(".db-stop-row");
        if (row) {
          var hexSpan = row.querySelector(".db-stop-top span");
          if (hexSpan) hexSpan.textContent = inp.value.toUpperCase();
        }
        syncBackdropAndPreview();
      });
    });

    stopsListEl.querySelectorAll("[data-stop-pos]").forEach(function (rng) {
      rng.addEventListener("mousedown", pushHistory);
      rng.addEventListener("touchstart", pushHistory, { passive: true });
      rng.addEventListener("input", function () {
        var i = parseInt(rng.dataset.stopPos, 10);
        if (!state.bgStops[i]) return;
        state.bgMode = "color";
        state.bgColorMode = "gradient";
        state.bgStops[i].pos = parseInt(rng.value, 10);
        var row = rng.closest(".db-stop-row");
        if (row) {
          var spans = row.querySelectorAll(".db-stop-top span");
          if (spans[1]) spans[1].textContent = rng.value + "%";
        }
        syncBackdropAndPreview();
      });
    });

    stopsListEl.querySelectorAll("[data-stop-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (state.bgStops.length <= 2) return;
        var i = parseInt(btn.dataset.stopDel, 10);
        pushHistory();
        state.bgStops.splice(i, 1);
        syncAll();
      });
    });
  }

  function applyMockupPreset(key) {
    var spec = MOCKUP_BY_ID[key] || MOCKUP_BY_ID.macosDark;
    state.mockupPreset = spec.id;
    state.mockup = spec.mockup;
    state.mockupChrome = spec.chrome;
    state.mockupTheme = spec.theme;
    if (spec.ideFile) state.ideFile = spec.ideFile;
  }

  function mockupThumbInnerHtml(item) {
    if (!item || item.chrome === "none") {
      return '<div class="db-mini-win"></div>';
    }
    if (item.chrome === "mobile") {
      return '<div class="db-mini-win"><div class="db-mini-notch"></div></div>';
    }
    if (item.chrome === "ide") {
      return (
        '<div class="db-mini-win">' +
          '<div class="db-mini-chrome"><i class="r"></i><i class="y"></i><i class="g"></i></div>' +
          '<div class="db-mini-ide-body"><span></span><span></span><span></span></div>' +
        "</div>"
      );
    }
    var dots = item.theme === "glass" ? "<i></i><i></i><i></i>" : '<i class="r"></i><i class="y"></i><i class="g"></i>';
    return '<div class="db-mini-win"><div class="db-mini-chrome">' + dots + '<span class="db-mini-pill"></span></div></div>';
  }

  function renderMockupPopover() {
    if (!popGridEl || !popCountEl) return;
    var items = MOCKUP_GALLERY.filter(function (item) {
      return activePopFilter === "all" || item.cat === activePopFilter;
    });
    popCountEl.textContent = items.length + (items.length === 1 ? " mockup" : " mockups");
    popGridEl.innerHTML = items.map(function (item) {
      var activeCls = item.id === state.mockupPreset ? " is-active" : "";
      var thumbCls = item.thumb ? " " + item.thumb : "";
      return (
        '<button class="db-pop-card' + activeCls + '" type="button" data-pop-pick="' + item.id + '">' +
          '<div class="db-pop-thumb' + thumbCls + '">' + mockupThumbInnerHtml(item) + "</div>" +
          "<span>" + escHtml(item.label) + "</span>" +
        "</button>"
      );
    }).join("");

    popGridEl.querySelectorAll("[data-pop-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pushHistory();
        applyMockupPreset(btn.dataset.popPick);
        closeMockupPopover();
        syncAll();
      });
    });
  }

  function openMockupPopover() {
    if (!mockupPopover) return;
    renderMockupPopover();
    mockupPopover.classList.add("is-open");
  }

  function closeMockupPopover() {
    if (mockupPopover) mockupPopover.classList.remove("is-open");
  }

  function renderStageOverlays() {
    if (!overlayLayer) return;
    var items = Array.isArray(state.overlays) ? state.overlays : [];
    overlayLayer.innerHTML = "";

    items.forEach(function (item) {
      var el = document.createElement("div");
      var isSel = item.id === selectedOverlayId;
      el.className = "db-stage-item" +
        (item.kind === "text" ? " is-text-item" : "") +
        (item.kind === "graphic" ? " is-graphic-item" : "") +
        (isSel ? " is-selected" : "");
      el.dataset.overlayId = item.id;
      el.style.left = item.x + "%";
      el.style.top = item.y + "%";

      if (item.kind === "shape") {
        el.innerHTML = SHAPE_SVGS[item.shape] || SHAPE_SVGS.square;
      } else if (item.kind === "graphic") {
        el.innerHTML = GRAPHIC_SVGS[item.graphic] || GRAPHIC_SVGS.sparkles;
      } else if (item.kind === "text") {
        el.textContent = item.label || "Callout";
        el.title = "Drag to move or double click to edit text";
        el.addEventListener("dblclick", function (ev) {
          ev.stopPropagation();
          el.contentEditable = "true";
          el.focus();
        });
        el.addEventListener("keydown", function (ev) {
          if (el.contentEditable === "true" && ev.key === "Enter") {
            ev.preventDefault();
            el.blur();
          }
        });
        el.addEventListener("blur", function () {
          if (el.contentEditable === "true") {
            el.contentEditable = "false";
            var nextText = (el.textContent || "").trim();
            if (nextText && nextText !== item.label) {
              pushHistory();
              item.label = nextText.slice(0, 60);
              renderLayers();
            } else {
              el.textContent = item.label;
            }
          }
        });
      } else if (item.kind === "image" && item.src) {
        var img = document.createElement("img");
        img.src = item.src;
        img.alt = item.label || "Overlay image";
        el.appendChild(img);
      }

      el.addEventListener("click", function (ev) {
        ev.stopPropagation();
      });

      el.addEventListener("pointerdown", function (ev) {
        if (el.contentEditable === "true") return;
        ev.stopPropagation();
        selectedOverlayId = item.id;
        dragOverlayState = {
          id: item.id,
          startClientX: ev.clientX,
          startClientY: ev.clientY,
          origX: item.x,
          origY: item.y,
          moved: false
        };
        if (el.setPointerCapture) {
          try { el.setPointerCapture(ev.pointerId); } catch {}
        }
        renderStageOverlays();
        renderLayers();
      });

      el.addEventListener("pointermove", function (ev) {
        if (!dragOverlayState || dragOverlayState.id !== item.id || !viewportEl) return;
        var rect = viewportEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var dx = ev.clientX - dragOverlayState.startClientX;
        var dy = ev.clientY - dragOverlayState.startClientY;
        if (!dragOverlayState.moved && Math.hypot(dx, dy) > 3) {
          pushHistory();
          dragOverlayState.moved = true;
        }
        if (dragOverlayState.moved) {
          item.x = Math.max(6, Math.min(94, Number((dragOverlayState.origX + (dx / rect.width) * 100).toFixed(1))));
          item.y = Math.max(8, Math.min(92, Number((dragOverlayState.origY + (dy / rect.height) * 100).toFixed(1))));
          el.style.left = item.x + "%";
          el.style.top = item.y + "%";
        }
      });

      el.addEventListener("pointerup", function () {
        if (dragOverlayState && dragOverlayState.id === item.id) {
          dragOverlayState = null;
        }
      });

      overlayLayer.appendChild(el);
    });
  }

  function deleteOverlay(id) {
    if (!id || !Array.isArray(state.overlays)) return;
    pushHistory();
    state.overlays = state.overlays.filter(function (o) { return o.id !== id; });
    if (selectedOverlayId === id) selectedOverlayId = null;
    syncAll();
  }

  function addOverlay(entry) {
    pushHistory();
    if (!Array.isArray(state.overlays)) state.overlays = [];
    var offset = (state.overlays.length % 4) * 5;
    var item = Object.assign({
      id: "ov" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      x: 50 + offset - 6,
      y: 46 + offset - 6
    }, entry);
    state.overlays.push(item);
    selectedOverlayId = item.id;
    syncAll();
  }

  function renderLayers() {
    if (!layersList) return;
    var hasVideo = viewportEl.classList.contains("has-video");
    var dur = Number.isFinite(vid.duration) ? vid.duration : 0;
    var hostLabel = localFileName || hostFromUrl(lastUrl) || (hasVideo ? "Demo clip" : "No media");
    var bgLabel = state.bgMode === "none"
      ? "Transparent"
      : state.bgMode === "image"
        ? (state.bgImageUrl ? "Custom image" : "Image backdrop")
        : state.bgMode === "color"
          ? (state.bgColorMode === "solid" ? state.bgSolid.toUpperCase() : state.bgType.charAt(0).toUpperCase() + state.bgType.slice(1) + " gradient")
          : (state.bgMesh && BG_MESHES[state.bgMesh] ? BG_MESHES[state.bgMesh].label : (BG_STYLES[state.bg] || BG_STYLES.raat).label);
    var mockLabel = (MOCKUP_BY_ID[state.mockupPreset] || MOCKUP_BY_ID.macosDark).label;

    var html = "";

    (state.overlays || []).forEach(function (ov) {
      var activeCls = ov.id === selectedOverlayId ? " is-active" : "";
      var kindSub = ov.kind === "text" ? "Text callout" : ov.kind === "image" ? "Uploaded image" : ov.kind === "graphic" ? "Graphic element" : "Shape element";
      html += '<div class="db-layer-row' + activeCls + '" data-layer-overlay="' + ov.id + '">' +
        '<span class="db-layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 3 19 15 5 15"/><rect x="4" y="17" width="16" height="4" rx="1"/></svg></span>' +
        '<div class="db-layer-meta"><div class="db-layer-name">' + escHtml(ov.label || "Element") + '</div><div class="db-layer-sub">' + escHtml(kindSub) + "</div></div>" +
        '<button class="db-layer-act" type="button" data-del-overlay="' + ov.id + '" title="Delete layer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg></button></div>';
    });

    html += '<div class="db-layer-row" data-layer-tab="elements" data-layer-elemtab="uploads">' +
      '<span class="db-layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/></svg></span>' +
      '<div class="db-layer-meta"><div class="db-layer-name">Video Clip</div><div class="db-layer-sub">' + escHtml(hostLabel) + (dur > 0 ? " · " + formatTime(dur) : "") + "</div></div></div>";

    html += '<div class="db-layer-row" data-layer-tab="mockup">' +
      '<span class="db-layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20"/></svg></span>' +
      '<div class="db-layer-meta"><div class="db-layer-name">Mockup Frame</div><div class="db-layer-sub">' + escHtml(mockLabel) + "</div></div>" +
      '<button class="db-layer-act" type="button" data-layer-toggle="mockup" title="Toggle frame"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button></div>';

    html += '<div class="db-layer-row" data-layer-tab="elements" data-layer-elemtab="text">' +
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

    layersList.querySelectorAll("[data-layer-overlay]").forEach(function (row) {
      row.addEventListener("click", function () {
        selectedOverlayId = row.dataset.layerOverlay;
        activeTab = "elements";
        studioBody.classList.remove("is-drawer-collapsed");
        syncAll();
      });
    });

    layersList.querySelectorAll("[data-del-overlay]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        deleteOverlay(btn.dataset.delOverlay);
      });
    });

    layersList.querySelectorAll("[data-layer-tab]").forEach(function (row) {
      row.addEventListener("click", function () {
        activeTab = row.dataset.layerTab;
        if (row.dataset.layerElemtab) activeElemTab = row.dataset.layerElemtab;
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
            applyMockupPreset("macosDark");
          } else {
            applyMockupPreset("none");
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

  function syncBackdropAndPreview() {
    var backdropCss = computeBackdropCss();
    if (gradBarEl) {
      gradBarEl.style.background = computeGradientCss();
    }
    if (stageBackdrop) {
      stageBackdrop.style.padding = state.bgPadding + "px";
      stageBackdrop.style.background = backdropCss;
    }
    if (stageBlur) {
      stageBlur.style.background = backdropCss;
      stageBlur.style.filter = state.bgBlur > 0 ? "blur(" + state.bgBlur + "px)" : "none";
    }
  }

  function syncStudioUI() {
    // Active rail tab & pane
    studioEl.querySelectorAll("[data-tab]").forEach(function (btn) {
      var on = btn.dataset.tab === activeTab;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    studioEl.querySelectorAll("[data-pane]").forEach(function (pane) {
      pane.classList.toggle("is-active", pane.dataset.pane === activeTab);
    });

    // Background subtabs & mode panes
    var bgTabKey = state.bgMode === "color" ? "color" : (state.bgMode === "image" ? "image" : "wallpaper");
    var isColorMode = bgTabKey === "color";
    var isImageMode = bgTabKey === "image";
    studioEl.querySelectorAll("[data-bg-tab]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.bgTab === bgTabKey);
    });
    if (bgWallpaperPane) bgWallpaperPane.style.display = bgTabKey === "wallpaper" ? "block" : "none";
    if (bgColorPane) bgColorPane.style.display = isColorMode ? "block" : "none";
    if (bgImagePane) bgImagePane.style.display = isImageMode ? "block" : "none";

    studioEl.querySelectorAll("[data-bg]").forEach(function (btn) {
      btn.classList.toggle("is-active", state.bgMode === "wallpaper" && !state.bgMesh && btn.dataset.bg === state.bg);
    });
    studioEl.querySelectorAll("[data-wallpaper-mesh]").forEach(function (btn) {
      btn.classList.toggle("is-active", state.bgMode === "wallpaper" && state.bgMesh === btn.dataset.wallpaperMesh);
    });
    if ($("stBgNoneBtn")) $("stBgNoneBtn").classList.toggle("is-active", state.bgMode === "none");

    if (bgImgPreview) {
      if (state.bgImageUrl) {
        bgImgPreview.style.backgroundImage = 'url("' + state.bgImageUrl.replace(/"/g, '\\"') + '")';
        bgImgPreview.classList.add("is-show");
      } else {
        bgImgPreview.style.backgroundImage = "";
        bgImgPreview.classList.remove("is-show");
      }
    }
    if (bgImgClearBtn) bgImgClearBtn.style.display = state.bgImageUrl ? "block" : "none";

    studioEl.querySelectorAll("[data-bg-colormode]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.bgColormode === state.bgColorMode);
    });
    if (bgGradBox) bgGradBox.style.display = state.bgColorMode === "gradient" ? "block" : "none";
    if (bgSolidBox) bgSolidBox.style.display = state.bgColorMode === "solid" ? "block" : "none";

    studioEl.querySelectorAll("[data-bg-type]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.bgType === state.bgType);
    });
    if ($("stBgAngleWrap")) {
      $("stBgAngleWrap").style.display = state.bgColorMode === "gradient" && state.bgType !== "radial" ? "block" : "none";
    }
    if ($("stBgAngle")) $("stBgAngle").value = String(state.bgAngle);
    if ($("stBgAngleVal")) $("stBgAngleVal").textContent = state.bgAngle + "°";

    var stops = normalizeStops(state.bgStops);
    if (colorsLabelEl) colorsLabelEl.textContent = "Colors (" + stops.length + ")";
    studioEl.querySelectorAll("[data-color-preset]").forEach(function (btn) {
      var match = isColorMode &&
        state.bgColorMode === "gradient" &&
        stops[0] && stops[1] &&
        btn.dataset.c1.toLowerCase() === stops[0].color.toLowerCase() &&
        btn.dataset.c2.toLowerCase() === stops[1].color.toLowerCase();
      btn.classList.toggle("is-active", Boolean(match));
    });
    studioEl.querySelectorAll("[data-solid-preset]").forEach(function (btn) {
      var match = isColorMode &&
        state.bgColorMode === "solid" &&
        btn.dataset.solidPreset.toLowerCase() === (state.bgSolid || "").toLowerCase();
      btn.classList.toggle("is-active", Boolean(match));
    });

    if (solidColorInput) solidColorInput.value = state.bgSolid || "#27272a";
    if (solidHexInput && document.activeElement !== solidHexInput) {
      solidHexInput.value = (state.bgSolid || "#27272a").toUpperCase();
    }

    renderGradientStops();

    if ($("stBgBlur")) $("stBgBlur").value = String(state.bgBlur);
    if ($("stBgBlurVal")) $("stBgBlurVal").textContent = state.bgBlur + "px";
    if ($("stBgPad")) $("stBgPad").value = String(state.bgPadding);
    if ($("stBgPadVal")) $("stBgPadVal").textContent = state.bgPadding + "px";
    if ($("stBgRad")) $("stBgRad").value = String(state.bgRadius);
    if ($("stBgRadVal")) $("stBgRadVal").textContent = state.bgRadius + "px";
    if (bgShadowRange) bgShadowRange.value = String(state.bgShadow);
    if (bgShadowVal) bgShadowVal.textContent = state.bgShadow + "%";

    // Mockup controls
    var preset = MOCKUP_BY_ID[state.mockupPreset] || MOCKUP_BY_ID.macosDark;
    if ($("stMockupHeroLabel")) $("stMockupHeroLabel").textContent = preset.label;
    if ($("stMockupHeroArt")) {
      $("stMockupHeroArt").className = "db-mockup-hero-art" + (preset.thumb ? " " + preset.thumb : "");
      $("stMockupHeroArt").innerHTML = mockupThumbInnerHtml(preset);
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
    studioEl.querySelectorAll("[data-pop-filter]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.popFilter === activePopFilter);
    });
    if (mockupPopover && mockupPopover.classList.contains("is-open")) {
      renderMockupPopover();
    }

    if ($("stHeaderScale")) $("stHeaderScale").value = String(state.headerScale);
    if ($("stHeaderScaleVal")) $("stHeaderScaleVal").textContent = state.headerScale + "%";
    if ($("stHeaderOpacity")) $("stHeaderOpacity").value = String(state.headerOpacity);
    if ($("stHeaderOpacityVal")) $("stHeaderOpacityVal").textContent = state.headerOpacity + "%";

    var displayHost = state.pageUrl.trim() || hostFromUrl(lastUrl || (urlInput ? urlInput.value.trim() : "")) || "your-website.com";
    if ($("stPageUrl") && document.activeElement !== $("stPageUrl")) {
      $("stPageUrl").value = state.pageUrl || (lastUrl || "");
    }

    // Elements subtabs & panes
    studioEl.querySelectorAll("[data-elem-tab]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.elemTab === activeElemTab);
    });
    if (elemShapesPane) elemShapesPane.style.display = activeElemTab === "elements" ? "block" : "none";
    if (elemTextPane) elemTextPane.style.display = activeElemTab === "text" ? "block" : "none";
    if (elemUploadsPane) elemUploadsPane.style.display = activeElemTab === "uploads" ? "block" : "none";

    // Text & caption controls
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
    if (voiceCaptionChk) voiceCaptionChk.checked = Boolean(state.captions);
    if ($("stCapText") && document.activeElement !== $("stCapText")) $("stCapText").value = state.captionText;

    // Audio & Voice controls
    studioEl.querySelectorAll("[data-lang-pick]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.langPick === state.lang);
    });
    studioEl.querySelectorAll("[data-music]").forEach(function (row) {
      row.classList.toggle("is-active", row.dataset.music === state.music);
    });

    // Aspect ratio
    studioEl.querySelectorAll("[data-aspect]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.aspect === state.aspect);
    });
    if (tlAspectSel) tlAspectSel.value = state.aspect;

    // Live Stage Backdrop, Frame & Chrome
    syncBackdropAndPreview();

    if (frameEl) {
      var chromeMode = state.mockup === "none"
        ? "none"
        : state.mockup === "mobile"
          ? "mobile"
          : (state.mockupChrome === "ide" ? "ide" : "browser");

      frameEl.classList.toggle("is-aspect-916", state.aspect === "9:16");
      frameEl.classList.toggle("is-aspect-11", state.aspect === "1:1");
      frameEl.classList.toggle("is-frame-browser", chromeMode === "browser");
      frameEl.classList.toggle("is-frame-mobile", chromeMode === "mobile");
      frameEl.classList.toggle("is-frame-ide", chromeMode === "ide");
      frameEl.classList.toggle("is-frame-none", chromeMode === "none");
      frameEl.style.borderRadius = chromeMode === "mobile" ? Math.max(20, state.bgRadius + 10) + "px" : state.bgRadius + "px";
      frameEl.style.borderColor = chromeMode === "mobile" ? state.frameColor : "rgba(255,255,255,0.14)";
      var shadowAlpha = Math.max(0, Math.min(0.85, (state.bgShadow / 100) * 0.85));
      var shadowBlur = Math.round(12 + (state.bgShadow / 100) * 64);
      frameEl.style.boxShadow = state.bgShadow > 0
        ? "0 24px " + shadowBlur + "px rgba(0,0,0," + shadowAlpha.toFixed(2) + ")"
        : "none";
      frameEl.style.transform = "scale(" + state.stageZoom + ")";
    }

    if (browserChrome) {
      browserChrome.classList.toggle("is-light", state.mockupTheme === "light");
      browserChrome.classList.toggle("is-glass", state.mockupTheme === "glass");
      browserChrome.style.opacity = String(state.headerOpacity / 100);
      browserChrome.style.padding = Math.round(7 * (state.headerScale / 100)) + "px 12px";
      browserChrome.style.background = state.mockupTheme === "dark" ? state.frameColor : "";
    }
    if (mobileChrome) {
      mobileChrome.style.opacity = String(state.headerOpacity / 100);
      mobileChrome.style.background = state.frameColor;
    }
    if (ideChrome) {
      ideChrome.style.opacity = String(state.headerOpacity / 100);
      ideChrome.style.padding = Math.round(7 * (state.headerScale / 100)) + "px 12px";
    }
    if (ideFileEl) ideFileEl.textContent = state.ideFile || "index.tsx";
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
      viewportEl.classList.toggle("is-text-preview", activeTab === "elements" && activeElemTab === "text");
    }

    if (stageZoomRange) stageZoomRange.value = String(state.stageZoom);
    if (stageZoomVal) stageZoomVal.textContent = state.stageZoom.toFixed(1) + "x";

    // Header Action Buttons (Rebuild, Export, Download MP4)
    var dirty = isDirty();
    var hasDl = Boolean(dlBtn && dlBtn.getAttribute("href"));
    if (rebuildBtn) {
      rebuildBtn.disabled = busy || !lastUrl;
      rebuildBtn.classList.toggle("is-dirty", Boolean(lastUrl && dirty && !busy));
    }
    if (dlBtn) {
      dlBtn.classList.toggle("is-disabled", !hasDl);
      dlBtn.classList.toggle("is-ready", Boolean(hasDl && !dirty));
    }
    if (exportBtn) {
      exportBtn.classList.toggle("is-ready", Boolean(hasDl && !dirty));
    }

    if (!busy) {
      if (lastUrl) {
        sayStudio(
          dirty
            ? "Settings changed, select Rebuild video"
            : "Video ready, export or keep editing",
          false
        );
      } else if (localFileName) {
        sayStudio("Local video loaded, paste a website URL for AI voice MP4", false);
      }
    }
  }

  function syncAll() {
    syncStudioUI();
    renderStageOverlays();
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
    closeMockupPopover();
    stopPreview();
    if (vid && !vid.paused) vid.pause();
    studioWrap.classList.remove("is-open");
    document.body.classList.remove("db-editor-open");
    try {
      var u = new URL(location.href);
      var changed = false;
      if (u.pathname === "/editor" || u.pathname === "/studio") {
        u.pathname = "/";
        changed = true;
      }
      if (u.searchParams.has("edit")) {
        u.searchParams.delete("edit");
        changed = true;
      }
      if (u.hash === "#editor") {
        u.hash = "";
        changed = true;
      }
      if (changed && history.replaceState) {
        history.replaceState(null, "", u.pathname + u.search + u.hash);
      }
    } catch {}
  }

  if (openEditBtn) openEditBtn.addEventListener("click", openEditor);
  if (backBtn) backBtn.addEventListener("click", closeEditor);

  if (collapseDrawerBtn) {
    collapseDrawerBtn.addEventListener("click", function () {
      studioBody.classList.toggle("is-drawer-collapsed");
      closeMockupPopover();
    });
  }
  if (toggleLayersBtn) {
    toggleLayersBtn.addEventListener("click", function () {
      studioBody.classList.toggle("is-layers-collapsed");
    });
  }
  if (undoBtn) undoBtn.addEventListener("click", undo);
  if (redoBtn) redoBtn.addEventListener("click", redo);
  if (saveBtn) saveBtn.addEventListener("click", saveStudioState);
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      pushHistory();
      var preservedUrl = state.pageUrl;
      state = defaultState();
      state.pageUrl = preservedUrl;
      selectedFragId = null;
      selectedOverlayId = null;
      syncAll();
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener("click", function () {
      if (busy) return;
      if (lastUrl && isDirty()) {
        runRender(true);
        return;
      }
      if (dlBtn && dlBtn.getAttribute("href")) {
        dlBtn.click();
        sayStudio("Downloading MP4 video", false);
        return;
      }
      sayStudio("Generate or upload a video before exporting", true);
    });
  }

  document.addEventListener("click", function (ev) {
    if (!mockupPopover || !mockupPopover.classList.contains("is-open")) return;
    if (mockupPopover.contains(ev.target)) return;
    if (mockupTriggerBtn && mockupTriggerBtn.contains(ev.target)) return;
    closeMockupPopover();
  });

  if (stageEl) {
    stageEl.addEventListener("click", function () {
      if (selectedOverlayId) {
        selectedOverlayId = null;
        renderStageOverlays();
        renderLayers();
      }
    });
  }

  document.addEventListener("keydown", function (ev) {
    if (!studioWrap.classList.contains("is-open")) return;
    var active = document.activeElement;
    var tag = (active && active.tagName || "").toLowerCase();
    var typing = tag === "input" || tag === "textarea" || tag === "select" || (active && active.contentEditable === "true");
    if (ev.key === "Escape") {
      if (mockupPopover && mockupPopover.classList.contains("is-open")) {
        closeMockupPopover();
      } else if (selectedOverlayId) {
        selectedOverlayId = null;
        syncAll();
      } else if (selectedFragId) {
        selectedFragId = null;
        syncAll();
      } else {
        closeEditor();
      }
    } else if ((ev.key === "Delete" || ev.key === "Backspace") && !typing) {
      if (selectedOverlayId) {
        ev.preventDefault();
        deleteOverlay(selectedOverlayId);
      } else if (selectedFragId) {
        ev.preventDefault();
        deleteFragment(selectedFragId);
      }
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

  if (videoLane) {
    videoLane.addEventListener("click", function () {
      activeTab = "elements";
      activeElemTab = "uploads";
      studioBody.classList.remove("is-drawer-collapsed");
      syncStudioUI();
    });
  }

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
      if (activeTab !== "mockup") closeMockupPopover();
      studioBody.classList.remove("is-drawer-collapsed");
      syncStudioUI();
      if (window.innerWidth <= 960) {
        var panelEl = studioEl.querySelector(".db-st-panel");
        if (panelEl && panelEl.scrollIntoView) {
          var rect = panelEl.getBoundingClientRect();
          if (rect.top < 0 || rect.top > window.innerHeight * 0.72) {
            panelEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }
    });
  });

  // Background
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
      state.bgMesh = "";
      syncAll();
    });
  }

  studioEl.querySelectorAll("[data-bg]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.bgMode = "wallpaper";
      state.bgMesh = "";
      state.bg = btn.dataset.bg;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-wallpaper-mesh]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.bgMode = "wallpaper";
      state.bgMesh = btn.dataset.wallpaperMesh;
      state.bg = btn.dataset.serverBg || "raat";
      syncAll();
    });
  });

  if (bgImgBtn && bgImgInput) {
    bgImgBtn.addEventListener("click", function () {
      bgImgInput.click();
    });
    bgImgInput.addEventListener("change", function () {
      var file = bgImgInput.files && bgImgInput.files[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        sayStudio("Please select an image file", true);
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        if (typeof reader.result === "string") {
          pushHistory();
          state.bgMode = "image";
          state.bgImageUrl = reader.result;
          syncAll();
        }
      };
      reader.readAsDataURL(file);
      bgImgInput.value = "";
    });
  }

  if (bgImgClearBtn) {
    bgImgClearBtn.addEventListener("click", function () {
      pushHistory();
      state.bgImageUrl = "";
      if (state.bgMode === "image") state.bgMode = "wallpaper";
      syncAll();
    });
  }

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
      state.bgColorMode = "gradient";
      state.bgType = btn.dataset.bgType;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-color-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.bgMode = "color";
      state.bgColorMode = "gradient";
      state.bgStops = [
        { color: btn.dataset.c1, pos: 0 },
        { color: btn.dataset.c2, pos: 100 }
      ];
      state.bgSolid = btn.dataset.c1;
      if (btn.dataset.serverBg) state.bg = btn.dataset.serverBg;
      syncAll();
    });
  });

  studioEl.querySelectorAll("[data-solid-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      state.bgMode = "color";
      state.bgColorMode = "solid";
      state.bgSolid = btn.dataset.solidPreset;
      if (btn.dataset.serverBg) state.bg = btn.dataset.serverBg;
      syncAll();
    });
  });

  if (addStopBtn) {
    addStopBtn.addEventListener("click", function () {
      state.bgStops = normalizeStops(state.bgStops);
      if (state.bgStops.length >= 6) {
        sayStudio("Maximum of 6 color stops reached", false);
        return;
      }
      pushHistory();
      var lastStop = state.bgStops[state.bgStops.length - 1];
      var palette = ["#ff6a1a", "#3b82f6", "#22c55e", "#ec4899"];
      var nextColor = palette[state.bgStops.length % palette.length];
      var nextPos = Math.round((state.bgStops[0].pos + lastStop.pos) / 2);
      state.bgStops.splice(state.bgStops.length - 1, 0, { color: nextColor, pos: nextPos });
      syncAll();
    });
  }

  if (solidColorInput) {
    solidColorInput.addEventListener("change", pushHistory);
    solidColorInput.addEventListener("input", function () {
      state.bgMode = "color";
      state.bgColorMode = "solid";
      state.bgSolid = solidColorInput.value;
      if (solidHexInput) solidHexInput.value = solidColorInput.value.toUpperCase();
      syncBackdropAndPreview();
      renderLayers();
    });
  }

  if (solidHexInput) {
    solidHexInput.addEventListener("input", function () {
      var val = solidHexInput.value.trim();
      if (val && val.charAt(0) !== "#") val = "#" + val;
      if (/^#[0-9a-fA-F]{6}$/.test(val)) {
        pushHistory();
        state.bgMode = "color";
        state.bgColorMode = "solid";
        state.bgSolid = val.toLowerCase();
        if (solidColorInput) solidColorInput.value = state.bgSolid;
        syncBackdropAndPreview();
        renderLayers();
      }
    });
  }

  if (copyHexBtn) {
    copyHexBtn.addEventListener("click", function () {
      var hex = (state.bgSolid || "#27272a").toUpperCase();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).catch(function () {});
      }
      copyHexBtn.textContent = "Copied";
      clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(function () {
        copyHexBtn.textContent = "Copy";
      }, 1500);
      sayStudio("Copied hex color " + hex, false);
    });
  }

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
  bindRange("stBgShadow", "bgShadow", false);
  bindRange("stHeaderScale", "headerScale", false);
  bindRange("stHeaderOpacity", "headerOpacity", false);

  // Mockup controls & popover
  if (mockupTriggerBtn) {
    mockupTriggerBtn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      if (mockupPopover && mockupPopover.classList.contains("is-open")) {
        closeMockupPopover();
      } else {
        openMockupPopover();
      }
    });
  }

  studioEl.querySelectorAll("[data-pop-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activePopFilter = btn.dataset.popFilter;
      studioEl.querySelectorAll("[data-pop-filter]").forEach(function (b) {
        b.classList.toggle("is-active", b.dataset.popFilter === activePopFilter);
      });
      renderMockupPopover();
    });
  });

  studioEl.querySelectorAll("[data-mockup-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pushHistory();
      applyMockupPreset(btn.dataset.mockupPreset);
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
      applyMockupPreset("none");
      closeMockupPopover();
      syncAll();
    });
  }

  // Elements subtabs & tools (Shapes, Text, Uploads)
  studioEl.querySelectorAll("[data-elem-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeElemTab = btn.dataset.elemTab;
      syncStudioUI();
    });
  });

  studioEl.querySelectorAll("[data-add-shape]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      addOverlay({
        kind: "shape",
        shape: btn.dataset.addShape,
        label: btn.dataset.label || btn.dataset.addShape
      });
    });
  });

  studioEl.querySelectorAll("[data-add-graphic]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      addOverlay({
        kind: "graphic",
        graphic: btn.dataset.addGraphic,
        label: btn.dataset.label || btn.dataset.addGraphic
      });
    });
  });

  if (addTextOverlayBtn) {
    addTextOverlayBtn.addEventListener("click", function () {
      addOverlay({
        kind: "text",
        label: "Double click to edit"
      });
    });
  }

  if (overlayImgBtn && overlayImgInput) {
    overlayImgBtn.addEventListener("click", function () {
      overlayImgInput.click();
    });
    overlayImgInput.addEventListener("change", function () {
      var file = overlayImgInput.files && overlayImgInput.files[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        sayStudio("Please select an image file", true);
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        if (typeof reader.result === "string") {
          addOverlay({
            kind: "image",
            label: file.name || "Image overlay",
            src: reader.result
          });
        }
      };
      reader.readAsDataURL(file);
      overlayImgInput.value = "";
    });
  }

  if (swapVideoBtn && fileInput) {
    swapVideoBtn.addEventListener("click", function () {
      fileInput.click();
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
  if (voiceCaptionChk) {
    voiceCaptionChk.addEventListener("change", function () {
      pushHistory();
      state.captions = voiceCaptionChk.checked;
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
    el.addEventListener("mousedown", pushHistory);
    el.addEventListener("touchstart", pushHistory, { passive: true });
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
  ["srvLang", "srvAspect", "srvMusic", "srvCap", "srvLength"].forEach(function (id) {
    var el = $(id);
    if (!el) return;
    el.addEventListener("change", function () {
      if (lastUrl) return;
      if (id === "srvLang") {
        state.lang = el.value;
        if (scriptPacketState && scriptPacketState.lang !== state.lang) clearScriptPacket();
      }
      if (id === "srvAspect") state.aspect = el.value;
      if (id === "srvMusic") state.music = el.value;
      if (id === "srvCap") state.captions = el.checked;
      if (id === "srvLength") {
        state.length = normalizeLength(el.value);
        if (scriptPacketState && scriptPacketState.length !== state.length) clearScriptPacket();
      }
      syncAll();
    });
  });

  // ---- Gradio Queue API (fn_index 3: script, fn_index 4: render w/ 12 fields) ----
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

  async function joinQueue(data, session, fnIndex) { var lastErr = null;
    var activeFn = typeof fnIndex === "number" ? fnIndex : 2;
    for (var i = 0; i < 8; i++) {
      try {
        var res = await fetch(SERVER + "/gradio_api/queue/join", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: data, fn_index: activeFn, session_hash: session })
        });
        if (res.ok) {
          var j = await res.json().catch(function () { return {}; }); if (!j || typeof j !== "object") j = {};
          if (j.event_id) return j.event_id; var okDetail = j.detail || j.error; if (okDetail && typeof okDetail !== "string") okDetail = JSON.stringify(okDetail); throw new Error(okDetail || "Server did not return an event id.");
        } else {
          var bad = await res.json().catch(function () { return {}; });
          if (!bad || typeof bad !== "object") bad = {}; var detail = bad.detail || bad.error; if (detail && typeof detail !== "string") detail = JSON.stringify(detail); var asleep = res.status === 502 || res.status === 503 || res.status === 504; if (!asleep) throw new Error(detail || ("Server error (" + res.status + ").")); lastErr = new Error(detail || ("Server error (" + res.status + ")."));
        }
        var waitMsg = "Server is waking up, retry " + (i + 1) + " · time " + elapsed();
        sayGen(waitMsg);
        sayStudio(waitMsg);
      } catch (e) {
        if (!(e instanceof TypeError)) throw e; lastErr = e;
        var retryMsg = "Server is waking up, retry " + (i + 1) + " · time " + elapsed();
        sayGen(retryMsg);
        sayStudio(retryMsg);
      }
      setBusyBar(currentPct, "Waking up video server (retry " + (i + 1) + ")");
      await sleep(15000);
    }
    throw new Error("Server did not wake up. Wait a minute and try again." + (lastErr && lastErr.message ? " (" + lastErr.message + ")" : ""));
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
          var qLabel = pos && pos > 0 ? "In queue (" + pos + " ahead)" : "In queue";
          var qMsg = qLabel + " · time " + elapsed();
          sayGen(qMsg); sayStudio(qMsg);
          if (!progressLog.length) setBusyBar(currentPct, qLabel);
        } else if (ev.msg === "process_starts") {
          var sMsg = "Starting… · time " + elapsed();
          sayGen(sMsg); sayStudio(sMsg);
          if (!progressLog.length) setBusyBar(currentPct, "Starting…");
        } else if (ev.msg === "progress" && ev.progress_data && ev.progress_data.length) {
          var parsed = parseServerProgress(ev);
          if (parsed) {
            pushProgressEntry(parsed);
            var pLabel = parsed.label || (progressLog.length ? progressLog[progressLog.length - 1].label : "Processing…");
            var pMsg = pLabel + " (" + Math.round(currentPct) + "%) · time " + elapsed();
            sayGen(pMsg); sayStudio(pMsg);
          }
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

  // ---- Script Review State & Helpers ----
  var scriptPacketState = null;

  function countWords(text) {
    var trimmed = String(text || "").trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  }

  function estimateSeconds(words, lang) {
    if (!words) return 0;
    var wps = lang === "hi" ? 2.15 : 2.4;
    var sec = words / wps;
    return sec < 10 ? Math.max(0.5, Math.round(sec * 10) / 10) : Math.round(sec);
  }

  function formatEstSec(sec) {
    if (!sec) return "0s";
    return (Number.isInteger(sec) ? String(sec) : sec.toFixed(1).replace(/\.0$/, "")) + "s";
  }

  function deepClone(obj) {
    try { return JSON.parse(JSON.stringify(obj)); } catch { return obj; }
  }

  function detectTextKey(item) {
    var keys = ["text", "line", "narration", "voiceover", "script", "caption", "content", "say", "vo"];
    for (var i = 0; i < keys.length; i++) {
      if (typeof item[keys[i]] === "string") return keys[i];
    }
    return "text";
  }

  function detectTitle(item) {
    var keys = ["title", "name", "section", "heading", "label", "role", "topic", "target"];
    for (var i = 0; i < keys.length; i++) {
      if (typeof item[keys[i]] === "string" && item[keys[i]].trim()) return item[keys[i]].trim();
    }
    return "";
  }

  function parseScriptPacket(outData, meta) {
    if (!Array.isArray(outData) || !outData.length) {
      throw new Error("Server did not return a script. Please try again.");
    }
    var raw = outData[0];
    if (raw === null || raw === undefined || raw === "") {
      for (var k = 0; k < outData.length; k++) {
        if (outData[k] !== null && outData[k] !== undefined && outData[k] !== "") {
          raw = outData[k];
          break;
        }
      }
    }
    if (raw === null || raw === undefined || raw === "") {
      throw new Error("Script response was empty. Please try again.");
    }

    var wasString = false;
    var parsed = raw;
    if (typeof raw === "string") {
      var trimmed = raw.trim();
      try {
        parsed = JSON.parse(trimmed);
        wasString = true;
      } catch {
        // Plain text fallback wrapped cleanly as scenes split by blank lines
        var chunks = trimmed.split(/\n{2,}/).map(function (c) { return c.trim(); }).filter(Boolean);
        if (!chunks.length) throw new Error("Script response was empty. Please try again.");
        return {
          wasString: true,
          plainTextFallback: true,
          packet: trimmed,
          scenesKey: null,
          scenes: chunks.map(function (t, idx) {
            return { index: idx, title: "", textKey: null, text: t, isString: true };
          }),
          url: meta.url,
          lang: meta.lang,
          length: meta.length
        };
      }
    }

    var scenesKey = null;
    var rawScenes = null;
    if (Array.isArray(parsed)) {
      rawScenes = parsed;
    } else if (parsed && typeof parsed === "object") {
      var preferred = ["scenes", "script", "segments", "lines", "items", "slides"];
      for (var p = 0; p < preferred.length; p++) {
        if (Array.isArray(parsed[preferred[p]])) {
          scenesKey = preferred[p];
          rawScenes = parsed[preferred[p]];
          break;
        }
      }
      if (!rawScenes) {
        var objKeys = Object.keys(parsed);
        for (var j = 0; j < objKeys.length; j++) {
          var v = parsed[objKeys[j]];
          if (Array.isArray(v) && v.length && (typeof v[0] === "object" || typeof v[0] === "string")) {
            scenesKey = objKeys[j];
            rawScenes = v;
            break;
          }
        }
      }
      if (!rawScenes) {
        var singleKey = detectTextKey(parsed);
        if (typeof parsed[singleKey] === "string") {
          return {
            wasString: wasString,
            singleObjectKey: singleKey,
            packet: deepClone(parsed),
            scenesKey: null,
            scenes: [{ index: 0, title: detectTitle(parsed), textKey: singleKey, text: parsed[singleKey], isString: false }],
            url: meta.url,
            lang: meta.lang,
            length: meta.length
          };
        }
      }
    }

    if (!Array.isArray(rawScenes) || !rawScenes.length) {
      throw new Error("Could not read scenes from script response. Please try again.");
    }

    var scenes = rawScenes.map(function (item, idx) {
      if (typeof item === "string") {
        return { index: idx, title: "", textKey: null, text: item, isString: true };
      }
      var safeObj = item && typeof item === "object" ? item : {};
      var textKey = detectTextKey(safeObj);
      return {
        index: idx,
        title: detectTitle(safeObj),
        textKey: textKey,
        text: String(safeObj[textKey] || ""),
        isString: false
      };
    });

    return {
      wasString: wasString,
      plainTextFallback: false,
      singleObjectKey: null,
      packet: deepClone(parsed),
      scenesKey: scenesKey,
      scenes: scenes,
      url: meta.url,
      lang: meta.lang,
      length: meta.length
    };
  }

  function buildEditedScriptPacket() {
    if (!scriptPacketState) return null;
    if (scriptPacketState.plainTextFallback) {
      var joined = scriptPacketState.scenes.map(function (s) { return s.text.trim(); }).filter(Boolean).join("\n\n");
      return joined;
    }
    var cloned = deepClone(scriptPacketState.packet);
    if (scriptPacketState.singleObjectKey) {
      cloned[scriptPacketState.singleObjectKey] = scriptPacketState.scenes[0] ? scriptPacketState.scenes[0].text.trim() : "";
      return scriptPacketState.wasString ? JSON.stringify(cloned) : cloned;
    }
    var targetArr = scriptPacketState.scenesKey ? cloned[scriptPacketState.scenesKey] : cloned;
    if (Array.isArray(targetArr)) {
      scriptPacketState.scenes.forEach(function (sc, idx) {
        if (idx >= targetArr.length) return;
        var clean = String(sc.text || "").trim();
        if (sc.isString || typeof targetArr[idx] === "string") {
          targetArr[idx] = clean;
        } else if (targetArr[idx] && typeof targetArr[idx] === "object") {
          targetArr[idx][sc.textKey || "text"] = clean;
        }
      });
    }
    return scriptPacketState.wasString ? JSON.stringify(cloned) : cloned;
  }

  function clearScriptPacket() {
    scriptPacketState = null;
    if (scriptReviewEl) scriptReviewEl.classList.remove("is-show");
    if (formWrap) formWrap.classList.remove("is-hidden");
    if (scriptListEl) scriptListEl.innerHTML = "";
    if (scriptWarnEl) {
      scriptWarnEl.textContent = "";
      scriptWarnEl.classList.remove("is-show");
    }
  }

  function autoResizeTextarea(ta) {
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.max(70, Math.min(240, ta.scrollHeight + 2)) + "px";
  }

  function updateScriptSummary() {
    if (!scriptPacketState) return;
    var totalWords = 0;
    var totalSec = 0;
    scriptPacketState.scenes.forEach(function (sc) {
      var w = countWords(sc.text);
      totalWords += w;
      totalSec += estimateSeconds(w, scriptPacketState.lang);
    });
    var roundedTotal = totalSec < 10 ? Math.round(totalSec * 10) / 10 : Math.round(totalSec);
    if (scriptMetaEl) {
      scriptMetaEl.textContent =
        scriptPacketState.scenes.length + " scenes · " +
        totalWords + " words · ~" + formatEstSec(roundedTotal);
    }
    if (scriptTargetEl) {
      scriptTargetEl.textContent =
        "Target " + scriptPacketState.length + "s · " + (scriptPacketState.lang === "hi" ? "Hindi" : "English");
    }
    if (scriptWarnEl) {
      var diff = roundedTotal - scriptPacketState.length;
      if (totalWords === 0) {
        scriptWarnEl.textContent = "Add at least one scene line before generating the video.";
        scriptWarnEl.classList.add("is-show");
      } else if (diff > 10) {
        scriptWarnEl.textContent = "This script is about ~" + formatEstSec(roundedTotal) + ", which is longer than your " + scriptPacketState.length + "s target. Consider shortening a few lines.";
        scriptWarnEl.classList.add("is-show");
      } else if (scriptPacketState.length >= 30 && roundedTotal < scriptPacketState.length * 0.45) {
        scriptWarnEl.textContent = "This script is quite short (~" + formatEstSec(roundedTotal) + ") for a " + scriptPacketState.length + "s video.";
        scriptWarnEl.classList.add("is-show");
      } else {
        scriptWarnEl.textContent = "";
        scriptWarnEl.classList.remove("is-show");
      }
    }
    if (genFromScriptBtn && !busy) {
      genFromScriptBtn.disabled = totalWords === 0;
    }
  }

  function renderScriptReview() {
    if (!scriptPacketState || !scriptListEl) return;
    scriptListEl.innerHTML = "";
    scriptPacketState.scenes.forEach(function (sc, idx) {
      var card = document.createElement("div");
      card.className = "srv-sc-card" + (!sc.text.trim() ? " is-empty" : "");

      var head = document.createElement("div");
      head.className = "srv-sc-card-head";

      var titleWrap = document.createElement("div");
      titleWrap.className = "srv-sc-card-title";
      var num = document.createElement("span");
      num.className = "srv-sc-num";
      num.textContent = "Scene " + (idx + 1);
      titleWrap.appendChild(num);
      if (sc.title) {
        var nameEl = document.createElement("span");
        nameEl.className = "srv-sc-name";
        nameEl.textContent = sc.title;
        titleWrap.appendChild(nameEl);
      }

      var metaEl = document.createElement("span");
      metaEl.className = "srv-sc-meta";
      var w = countWords(sc.text);
      metaEl.textContent = w + " words · ~" + formatEstSec(estimateSeconds(w, scriptPacketState.lang));

      head.appendChild(titleWrap);
      head.appendChild(metaEl);

      var ta = document.createElement("textarea");
      ta.className = "srv-sc-input";
      ta.value = sc.text;
      ta.setAttribute("aria-label", "Scene " + (idx + 1) + " narration line");
      ta.placeholder = "Write narration line for Scene " + (idx + 1);

      ta.addEventListener("input", function () {
        sc.text = ta.value;
        var nw = countWords(sc.text);
        metaEl.textContent = nw + " words · ~" + formatEstSec(estimateSeconds(nw, scriptPacketState.lang));
        card.classList.toggle("is-empty", !sc.text.trim());
        autoResizeTextarea(ta);
        updateScriptSummary();
      });

      card.appendChild(head);
      card.appendChild(ta);
      scriptListEl.appendChild(card);
      autoResizeTextarea(ta);
    });
    updateScriptSummary();
    if (formWrap) formWrap.classList.add("is-hidden");
    if (scriptReviewEl) {
      scriptReviewEl.classList.add("is-show");
      scriptReviewEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function setReviewControlsDisabled(disabled) {
    if (genFromScriptBtn) genFromScriptBtn.disabled = disabled;
    if (scriptRetryBtn) scriptRetryBtn.disabled = disabled;
    if (scriptBackBtn) scriptBackBtn.disabled = disabled;
    if (scriptListEl) {
      var tas = scriptListEl.querySelectorAll("textarea");
      for (var i = 0; i < tas.length; i++) tas[i].disabled = disabled;
    }
  }

  function startBusyTimer() {
    t0 = Date.now();
    updateBusyTime();
    clearInterval(timer);
    timer = setInterval(function () {
      updateBusyTime();
      if (genStatus && genStatus.textContent.indexOf("time") >= 0) {
        genStatus.textContent = genStatus.textContent.replace(/time [0-9:]+/, "time " + elapsed());
      }
      if (noteEl && noteEl.textContent.indexOf("time") >= 0) {
        noteEl.textContent = noteEl.textContent.replace(/time [0-9:]+/, "time " + elapsed());
      }
    }, 1000);
  }

  function buildPayloadData(isRebuild) {
    if (!isRebuild && urlInput) {
      state.lang = $("srvLang") ? $("srvLang").value : state.lang;
      state.aspect = $("srvAspect") ? $("srvAspect").value : state.aspect;
      state.music = $("srvMusic") ? $("srvMusic").value : state.music;
      state.captions = $("srvCap") ? $("srvCap").checked : state.captions;
      state.length = $("srvLength") ? normalizeLength($("srvLength").value) : normalizeLength(state.length);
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
      state.mockup,
      normalizeLength(state.length)
    ];
  }

  async function runScriptStep() {
    if (busy) return;
    var rawUrl = urlInput ? urlInput.value : "";
    var bad = checkUrl(rawUrl || "");
    if (bad) {
      sayGen(bad, true);
      if (urlInput) urlInput.focus();
      return;
    }

    var cleanUrl = rawUrl.trim();
    var lang = $("srvLang") ? ($("srvLang").value === "en" ? "en" : "hi") : (state.lang === "en" ? "en" : "hi");
    var length = $("srvLength") ? normalizeLength($("srvLength").value) : normalizeLength(state.length);
    state.lang = lang;
    state.length = length;

    busy = true;
    if (genBtn) genBtn.disabled = true;
    setReviewControlsDisabled(true);
    if (inlineResult) inlineResult.classList.remove("is-show");
    if (genProg) genProg.classList.add("is-show");
    resetProgressLog("Waiting for server…");
    startBusyTimer();

    var startMsg = "Waiting for server… · time 00:00";
    sayGen(startMsg);

    try {
      var session = "db" + Math.random().toString(36).slice(2) + Date.now().toString(36);
      // fn_index 3: 3 fields [link, lang ('hi' | 'en'), length (15 | 30 | 60)]
      await joinQueue([cleanUrl, lang, length], session, 3);

      var out = await watchQueue(session);
      scriptPacketState = parseScriptPacket(out, { url: cleanUrl, lang: lang, length: length });

      finishProgressSuccess("Script ready");
      if (genProg) genProg.classList.remove("is-show");
      sayGen("Script ready — review or edit each scene below, then click Generate Video");
      renderScriptReview();
    } catch (e) {
      var msg = (e && e.message) || "Could not generate script. Try again.";
      finishProgressError(msg);
      sayGen(msg, true);
    } finally {
      clearInterval(timer);
      busy = false;
      setReviewControlsDisabled(false);
      syncGenBtn();
      if (scriptPacketState) updateScriptSummary();
    }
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

    var editedPacket = buildEditedScriptPacket();
    if (!isRebuild && !editedPacket) {
      sayGen("Generate and review your script first.", true);
      return;
    }
    if (!isRebuild && scriptPacketState) {
      var anyWords = scriptPacketState.scenes.some(function (sc) { return countWords(sc.text) > 0; });
      if (!anyWords) {
        sayGen("Add at least one narration line before generating the video.", true);
        return;
      }
    }

    busy = true;
    stopPreview();
    if (genBtn) genBtn.disabled = true;
    setReviewControlsDisabled(true);
    if (rebuildBtn) {
      rebuildBtn.disabled = true;
      rebuildBtn.classList.remove("is-dirty");
    }
    if (genProg) genProg.classList.add("is-show");
    busyOverlay.classList.add("is-show");
    resetProgressLog("Waiting for server…");
    startBusyTimer();

    var startMsg = "Waiting for server… · time 00:00";
    sayGen(startMsg);
    sayStudio(startMsg);

    try {
      var session = "db" + Math.random().toString(36).slice(2) + Date.now().toString(36);
      if (!isRebuild) {
        tryLoadSavedState(rawUrl.trim());
      }
      var data11 = buildPayloadData(isRebuild);
      var snapshot = cloneState(state);

      // fn_index 4: 12 fields (old 11 + edited script packet)
      // Fallback to fn_index 2 (11 fields) only on direct /editor rebuild without a script packet
      var useFn = editedPacket !== null && editedPacket !== undefined ? 4 : 2;
      var payload = useFn === 4 ? data11.concat([editedPacket]) : data11;

      await joinQueue(payload, session, useFn);

      var out;
      try {
        out = await watchQueue(session);
      } catch (e2) {
        if (!e2.legacyRetry || useFn === 4) throw e2;
        var legacyMsg = "Rebuilding with basic settings · time " + elapsed();
        sayGen(legacyMsg); sayStudio(legacyMsg);
        session = "db" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        await joinQueue(data11.slice(0, 5), session, 2);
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
      finishProgressSuccess("Video ready");
      sayGen("Your video is ready, play it below or open Edit this video");

      if (!isRebuild && inlineResult) {
        inlineResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      syncPlayState();
      syncTime();
    } catch (e) {
      var msg = (e && e.message) || "Something went wrong. Try again.";
      finishProgressError(msg);
      sayGen(msg, true);
      sayStudio(msg, true);
    } finally {
      clearInterval(timer);
      busy = false;
      busyOverlay.classList.remove("is-show");
      setReviewControlsDisabled(false);
      syncGenBtn();
      if (scriptPacketState) updateScriptSummary();
      syncAll();
    }
  }

  if (genBtn) genBtn.addEventListener("click", runScriptStep);
  if (scriptRetryBtn) scriptRetryBtn.addEventListener("click", runScriptStep);
  if (genFromScriptBtn) genFromScriptBtn.addEventListener("click", function () { runRender(false); });
  if (scriptBackBtn) {
    scriptBackBtn.addEventListener("click", function () {
      if (busy) return;
      if (scriptReviewEl) scriptReviewEl.classList.remove("is-show");
      if (formWrap) formWrap.classList.remove("is-hidden");
      sayGen("");
    });
  }
  if (rebuildBtn) rebuildBtn.addEventListener("click", function () { runRender(true); });
  if (urlInput) {
    urlInput.addEventListener("input", function () {
      if (scriptPacketState && urlInput.value.trim() !== scriptPacketState.url) {
        clearScriptPacket();
      }
      syncGenBtn();
      syncStudioUI();
    });
    syncGenBtn();
  }

  var params = new URLSearchParams(location.search);
  var q = params.get("url");
  if (q && urlInput && !urlInput.value) {
    urlInput.value = q;
    syncGenBtn();
  }

  syncPlayState();
  syncTime();
  syncAll();

  var directPath = location.pathname.replace(/\/+$/, "");
  if (
    directPath === "/editor" ||
    directPath === "/studio" ||
    params.get("edit") === "1" ||
    location.hash === "#editor"
  ) {
    openEditor();
  }
})();
