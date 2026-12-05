#!/usr/bin/env python3
"""从 src/data/script.json 的 captions 生成 SRT 字幕。

- 帧号按 meta.fps 转成 HH:MM:SS,mmm 时间码
- 输出 UTF-8 BOM，兼容 Windows 播放器与微信/公众号场景
- 字幕轨与成片同源，改文案只需改 script.json 后重跑本脚本
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src" / "data" / "script.json"
OUT = ROOT / "out" / "explainer.srt"


def timecode(frame: int, fps: int) -> str:
    total_ms = round(frame / fps * 1000)
    h, total_ms = divmod(total_ms, 3_600_000)
    m, total_ms = divmod(total_ms, 60_000)
    s, ms = divmod(total_ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def main() -> None:
    with open(SRC, encoding="utf-8") as f:
        data = json.load(f)

    fps = data["meta"]["fps"]
    captions = data["captions"]

    blocks = []
    for i, cap in enumerate(captions, 1):
        blocks.append(
            f"{i}\n"
            f"{timecode(cap['start'], fps)} --> {timecode(cap['end'], fps)}\n"
            f"{cap['text']}\n"
        )

    OUT.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT, "w", encoding="utf-8-sig") as f:
        f.write("\n".join(blocks))

    print(f"已生成 {len(captions)} 条字幕 -> {OUT}")
    print(f"时间跨度 {timecode(captions[0]['start'], fps)} --> {timecode(captions[-1]['end'], fps)}")


if __name__ == "__main__":
    main()
