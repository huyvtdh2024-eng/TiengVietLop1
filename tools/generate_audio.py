"""
Sinh kho âm thanh MP3 Offline giọng Cô giáo miền Bắc (vi-VN-HoaiMyNeural)
từ danh sách tools/phrases_mien_bac.json -> thư mục audio/ và audio/manifest.js.

Cách chạy:
    pip install edge-tts
    python tools/generate_audio.py
"""
import asyncio
import json
from pathlib import Path
import edge_tts

VOICE = "vi-VN-HoaiMyNeural"
RATE = "-10%"
CONCURRENCY = 2
MAX_RETRIES = 5
REQUEST_DELAY_SEC = 0.15

ROOT = Path(__file__).resolve().parent.parent
PHRASES_FILE = ROOT / "tools" / "phrases_mien_bac.json"
AUDIO_DIR = ROOT / "audio"
MANIFEST_FILE = AUDIO_DIR / "manifest.js"


async def synth_one(sem: asyncio.Semaphore, item: dict) -> str:
    out_path = AUDIO_DIR / f"{item['id']}.mp3"
    if out_path.exists() and out_path.stat().st_size > 0:
        return item["id"]

    async with sem:
        for attempt in range(1, MAX_RETRIES + 1):
            try:
                communicate = edge_tts.Communicate(item["text"], VOICE, rate=RATE)
                await communicate.save(str(out_path))
                if out_path.exists() and out_path.stat().st_size > 0:
                    await asyncio.sleep(REQUEST_DELAY_SEC)
                    return item["id"]
                raise RuntimeError("File MP3 trống")
            except Exception as exc:
                if out_path.exists() and out_path.stat().st_size == 0:
                    out_path.unlink(missing_ok=True)
                if attempt == MAX_RETRIES:
                    raise RuntimeError(f"[{item['id']}] {item['text']}: {exc}") from exc
                wait_sec = attempt * 3
                await asyncio.sleep(wait_sec)
    return item["id"]


async def main():
    if not PHRASES_FILE.exists():
        raise FileNotFoundError("Chạy `node tools/extract_phrases.js` trước khi tạo audio.")

    items = json.loads(PHRASES_FILE.read_text(encoding="utf-8"))
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    sem = asyncio.Semaphore(CONCURRENCY)
    tasks = [synth_one(sem, item) for item in items]
    total = len(tasks)
    done = 0
    ok_ids = []

    for coro in asyncio.as_completed(tasks):
        try:
            item_id = await coro
            ok_ids.append(item_id)
        except Exception as exc:
            print(f"Lỗi: {exc}")
        done += 1
        if done % 50 == 0 or done == total:
            print(f"Tiến độ: {done}/{total}")

    manifest_js = (
        "// Tự động sinh bởi tools/generate_audio.py\n"
        f"window.TV1_AUDIO_HASHES = new Set({json.dumps(sorted(ok_ids))});\n"
    )
    MANIFEST_FILE.write_text(manifest_js, encoding="utf-8")
    print(f"Hoàn tất {len(ok_ids)}/{total} file MP3 -> {AUDIO_DIR}")


if __name__ == "__main__":
    asyncio.run(main())
