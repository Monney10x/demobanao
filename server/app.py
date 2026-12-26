#!/usr/bin/env python3
"""DemoBanao free server (Hugging Face Gradio Space).

Website link -> asal site capture -> sach wali script -> Hindi/English
AI awaz (edge-tts free) -> card/sound effect wala MP4. Paid API nahi.

Site se jodne ka API raasta (Gradio queue API):
  POST /gradio_api/queue/join
       {"data": ["https://example.com", "hi", "16:9", "subtle", true,
                 "raat", "modern", "default", "normal", "browser"],
        "fn_index": 1, "session_hash": "<koi bhi random naam>"}
       data order: link, bhasha, size, music, caption, background,
       font, text rang, text size, frame. Aakhri 5 edit setting hain —
       video ready hone ke baad site ka Edit panel inhi ko badal kar
       dobara render karta hai (server par purana video save nahi rehta,
       isliye remix nahi, saaf dobara render hota hai).
       (fn_index /config se pakka karo: 0=server_check, 1=make_video)
  GET  /gradio_api/queue/data?session_hash=<wahi naam>   (SSE stream)
  Video file output me path milega, download: /gradio_api/file=<path>
"""
import os, shutil, subprocess, sys, tempfile, time, uuid

BASE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE)
OUT_DIR = os.path.join(BASE, "outputs")
os.makedirs(OUT_DIR, exist_ok=True)

import gradio as gr  # noqa: E402
try:
    import spaces  # HF ZeroGPU: bina @spaces.GPU handler Space start nahi hota
except Exception:  # local/CPU par spaces na ho to bhi chale
    class spaces:  # noqa
        @staticmethod
        def GPU(duration=60):
            return lambda fn: fn
from pipeline import validate_url, EXE_CANDIDATES, FFMPEG  # noqa: E402

TIMEOUT = 15 * 60


def check_tools():
    """Chromium/ffmpeg asal me hai ya nahi, startup par saaf log karo.
    Chromium na mile to ek baar playwright ka browser download try karo
    (free hai, lekin bada hai — HF par packages.txt wala chromium pehla
    raasta hai, ye sirf backup hai)."""
    exe = next((e for e in EXE_CANDIDATES if e and os.path.exists(e)), None)
    print(f"[DemoBanao] ffmpeg: {FFMPEG} | chromium: {exe or 'system me nahi'}",
          flush=True)
    if exe:
        return
    try:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            path = p.chromium.executable_path
        if os.path.exists(path):
            print(f"[DemoBanao] playwright chromium mila: {path}", flush=True)
            return
    except Exception as e:
        print("[DemoBanao] playwright check fail:", str(e)[:200], flush=True)
    print("[DemoBanao] chromium download try ho raha hai (backup raasta)...",
          flush=True)
    try:
        subprocess.run([sys.executable, "-m", "playwright", "install",
                        "chromium"], timeout=600, check=False)
    except Exception as e:
        print("[DemoBanao] chromium download fail:", str(e)[:200], flush=True)


def make_video(url, lang, aspect, music, captions, bg="raat",
               font_style="modern", text_color="default",
               text_size="normal", mockup="browser",
               progress=gr.Progress()):
    url = (url or "").strip()
    if len(url) > 2000:
        raise gr.Error("Link bahut lamba hai")
    try:
        validate_url(url)
    except Exception as e:
        raise gr.Error(str(e))
    lang = lang if lang in ("hi", "en") else "hi"
    aspect = aspect if aspect in ("16:9", "9:16", "1:1") else "16:9"
    music = music if music in ("none", "subtle", "calm", "upbeat",
                               "cinematic", "happy") else "subtle"
    bg = bg if bg in ("raat", "baingani", "neela", "hara", "sunset",
                      "safed") else "raat"
    font_style = font_style if font_style in ("modern", "serif", "mono",
                                              "bolditalic") else "modern"
    text_color = text_color if text_color in (
        "default", "safed", "peela", "narangi", "hara", "gulabi",
        "neela", "kala") else "default"
    text_size = text_size if text_size in ("chhota", "normal",
                                           "bada") else "normal"
    mockup = mockup if mockup in ("browser", "mobile", "none") else "browser"
    captions = "on" if captions else "off"

    job_id = uuid.uuid4().hex[:12]
    job_dir = tempfile.mkdtemp(prefix=f"demobanao_{job_id}_")
    out = os.path.join(OUT_DIR, f"demobanao-{job_id}.mp4")
    cmd = [sys.executable, os.path.join(BASE, "pipeline.py"), url,
           "--lang", lang, "--aspect", aspect, "--music", music,
           "--captions", captions, "--bg", bg, "--font-style", font_style,
           "--text-color", text_color, "--text-size", text_size,
           "--mockup", mockup,
           "--brand", os.path.join(BASE, "brand.json"), "--out", out]
    env = dict(os.environ, DEMOBANAO_WORKDIR=job_dir)
    progress(0.02, desc="Video banana shuru...")
    log_lines = []
    started = time.time()
    try:
        proc = subprocess.Popen(cmd, cwd=job_dir, env=env, text=True,
                                stdout=subprocess.PIPE,
                                stderr=subprocess.STDOUT)
        step_frac = {"1/5": 0.1, "2/5": 0.2, "3/5": 0.35,
                     "4/5": 0.55, "5/5": 0.85}
        for line in proc.stdout:
            line = line.rstrip()
            if not line:
                continue
            log_lines.append(line)
            print(line, flush=True)
            for key, frac in step_frac.items():
                if line.startswith(key):
                    progress(frac, desc=line[:80])
            if time.time() - started > TIMEOUT:
                proc.kill()
                raise gr.Error("Video banne me bahut time lag gaya, "
                               "dobara try karo")
        proc.wait()
        if proc.returncode != 0 or not os.path.exists(out) \
                or os.path.getsize(out) < 10000:
            tail = "\n".join(log_lines[-6:])
            raise gr.Error("Video nahi bana. " + tail[-400:])
    finally:
        shutil.rmtree(job_dir, ignore_errors=True)
    progress(1.0, desc="Video taiyaar hai")
    size_mb = os.path.getsize(out) / 1e6
    status = (f"Video taiyaar hai ({size_mb:.1f} MB, "
              f"{time.time() - started:.0f} second me bana). "
              "Neeche play karo ya download karo.")
    return out, out, status


@spaces.GPU(duration=1)
def server_check():
    """ZeroGPU startup check ke liye chhota handler. Asal video CPU par
    banta hai, GPU quota kharch nahi hota (duration=1 second)."""
    exe = next((e for e in EXE_CANDIDATES if e and os.path.exists(e)), None)
    return (f"Server chalu hai. ffmpeg: {FFMPEG} | "
            f"chromium: {exe or 'playwright wala'}")


with gr.Blocks(title="DemoBanao — Website se demo video, FREE") as demo:
    gr.Markdown(
        "# 🎬 DemoBanao\n"
        "Website ka link do — asal site, Hindi/English AI awaz, card aur "
        "sound effect ke saath demo video banega. **Bilkul free.**\n\n"
        "Sach: free server hai, video banne me 2–5 minute lag sakte hain, "
        "ek samay par ek hi video banta hai.")
    url_in = gr.Textbox(label="Website link",
                        placeholder="https://example.com")
    with gr.Row():
        lang_in = gr.Radio([("Hindi", "hi"), ("English", "en")], value="hi",
                           label="Awaz ki bhasha")
        aspect_in = gr.Radio(["16:9", "9:16", "1:1"], value="16:9",
                             label="Video size")
        music_in = gr.Radio(
            [("Halka", "subtle"), ("Shant", "calm"), ("Tez", "upbeat"),
             ("Cinematic", "cinematic"), ("Khush", "happy"),
             ("Bina music", "none")],
            value="subtle", label="Background music (5 style)")
        captions_in = gr.Checkbox(value=True, label="Caption dikhao")
    with gr.Row():
        bg_in = gr.Radio(
            [("Raat", "raat"), ("Baingani", "baingani"), ("Neela", "neela"),
             ("Hara", "hara"), ("Sunset", "sunset"), ("Safed", "safed")],
            value="raat", label="Background")
        font_in = gr.Radio(
            [("Modern", "modern"), ("Serif", "serif"), ("Mono", "mono"),
             ("Bold Italic", "bolditalic")],
            value="modern", label="Font style")
    with gr.Row():
        text_color_in = gr.Radio(
            [("Default", "default"), ("Safed", "safed"), ("Peela", "peela"),
             ("Narangi", "narangi"), ("Hara", "hara"),
             ("Gulabi", "gulabi"), ("Neela", "neela"), ("Kala", "kala")],
            value="default", label="Text ka rang")
        text_size_in = gr.Radio(
            [("Chhota", "chhota"), ("Normal", "normal"), ("Bada", "bada")],
            value="normal", label="Text size")
        mockup_in = gr.Radio(
            [("Browser frame", "browser"), ("Mobile frame", "mobile"),
             ("Bina frame", "none")],
            value="browser", label="Site ka frame")
    btn = gr.Button("Video banao", variant="primary")
    status_out = gr.Textbox(label="Haal", interactive=False)
    video_out = gr.Video(label="Tumhara demo video")
    file_out = gr.File(label="MP4 download")
    check_btn = gr.Button("Server check karo", size="sm")
    check_out = gr.Textbox(label="Server haal", interactive=False)
    check_btn.click(server_check, outputs=check_out, api_name="server_check")
    btn.click(make_video,
              inputs=[url_in, lang_in, aspect_in, music_in, captions_in,
                    bg_in, font_in, text_color_in, text_size_in, mockup_in],
              outputs=[video_out, file_out, status_out],
              api_name="make_video")

if __name__ == "__main__":
    check_tools()
    demo.queue(default_concurrency_limit=1, max_size=5)
    # CORS: DemoBanao site dusre domain se API call karegi, isliye
    # FastAPI par Gradio mount karke CORS khula rakha hai.
    from fastapi import FastAPI
    from fastapi.middleware.cors import CORSMiddleware
    import uvicorn
    web = FastAPI()
    web.add_middleware(CORSMiddleware, allow_origins=["*"],
                       allow_methods=["*"], allow_headers=["*"])
    web = gr.mount_gradio_app(web, demo, path="/",
                              allowed_paths=[OUT_DIR])
    uvicorn.run(web, host="0.0.0.0",
                port=int(os.environ.get("PORT", "7860")))
