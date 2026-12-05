# 我的学科AI大脑 · 科普短视频工程 v2（Remotion 重做版）

本工程是「学科AI大脑」项目 120 秒科普短视频的 Remotion 重做版，与 `../3b1b-explainer/`（首版）并存。制作规范见 `../科普短视频制作方案.md`。

## 成片规格

- 1920×1080 横屏，30fps，120 秒（3600 帧）
- H.264 / crf 18 / AAC
- 视觉沿用项目品牌色：米色纸质底 + 深绿主线 + 橙点缀
- 逐字高亮字幕（静音可看）
- 两个成片版本：有声版（中文旁白 macOS Tingting）与无旁白版（仅配乐 + 音效）

## 八镜叙事

冷开场（痛点对比）→ 来源脉络（Karpathy → student-llm-wiki → 本项目）→ 核心主张 → 三层架构 + 三道边界 → AI 编译 → 学生自主理解 → 脑回路生长（演示数据）→ 自主主体与口号署名。

## 口径红线

- 生长镜使用演示数据：画面常驻「结构示意 · 演示数据」角标，旁白口播明说
- 不出现「效能提升 / 真人试点 / 一学期实测 / 过期版本号」等词
- 署名保留：预习 · 实践技能：易卫国（原创）；基于 student-llm-wiki（MIT）
- 简称带 AI：「学科AI大脑」，不写「学科大脑」
- 材料由学习者自主选择：口径为「每人学习的成果不同」，不写「每人导入的课件不同」

## 目录结构

```
src/data/script.json       文案单一真相源（8 场景 + 25 条字幕 + 旁白稿 + 署名）
src/data/demo-graph.json   生长镜演示数据（事实，抄自 脑回路生长图.html makeDemo）
src/data/theme.ts          品牌视觉常量
src/lib/timing.ts          场景帧区间映射（SCENE.coldOpen 等）
src/components/            13 个动画组件
src/compositions/          主合成 ExplainerVideo + 封面 Cover
src/Root.tsx               注册 4 个合成
public/audio/              旁白 vo_s0..s7.wav + 文案 txt、music.wav、pings.wav
scripts/gen_srt.py         从 script.json 导出 SRT
out/                       成片、封面、SRT、关键帧
```

## 常用命令

```bash
npm install

# 类型检查
npx tsc --noEmit

# 渲染成片（有声版 / 无旁白版）
npx remotion render ExplainerVideo out/explainer.mp4 --codec=h264 --crf=18 --concurrency=4
npx remotion render ExplainerVideoNoVoice out/explainer-no-voice.mp4 --codec=h264 --crf=18 --concurrency=4

# 渲染封面
npx remotion still Cover out/cover.png
npx remotion still CoverSquare out/cover-square.png

# 重新导出字幕
python3 scripts/gen_srt.py

# 重生成旁白（需本机 Tingting 语音）
cd public/audio
say -v Tingting -r 185 -f vo_s0.txt -o vo_s0.aiff && afconvert -f WAVE -d LEI16 vo_s0.aiff vo_s0.wav
```

## 改文案流程

1. 改 `src/data/script.json`（字幕、旁白稿、署名都在这里）
2. 若改了旁白：同步改 `public/audio/vo_sX.txt`（英文术语改中文音译），重生成对应 wav，核对时长不超场景窗口
3. 重渲染两版成片 + 重跑 `python3 scripts/gen_srt.py`
