# 学科AI大脑科普短视频工程

3Blue1Brown 风格的机制可视化短视频，用于向学习者介绍「我的学科AI大脑」项目。

## 成片规格

- 1920×1080 横屏，30fps，120 秒（3600 帧）
- H.264 / crf 18 / AAC，适配微信与公众号传播
- 视觉沿用项目品牌色：米色纸质底 + 深绿主线 + 橙点缀
- 逐字高亮字幕（静音可看）
- 两个成片版本：有声版（中文旁白 macOS Tingting）与无旁白版（仅配乐 + 音效）

**叙事主线（8 镜）**：痛点开场 → 来源脉络 → 核心主张 → 三层架构 → AI 编译 → 学生自主理解 → 脑回路生长 → 自主与口号。核心主张为「给学生一个跟着课程长大的个人知识库，让 AI 从零散问答工具，变成他构建知识体系的助手」。

**口径要点**：材料由学习者自主选择，写「每人学习的成果不同」，不写「每人导入的课件不同」。AI 编译后只出骨架与要点，个人理解由学生在预习、复习中自行写入；不代写答案、不推测补全、不联网。

## 目录说明

```
src/data/script.json       文案单一真相源：场景、字幕、旁白、高亮词、署名
src/data/demo-graph.json   演示数据，抄自 脑回路生长图.html 的 makeDemo()
src/data/theme.ts          品牌色、字号、安全区常量
src/lib/timing.ts          帧号常量（派生自 script.json）
src/lib/easing.ts          统一缓动曲线
src/compositions/          主合成 ExplainerVideo / ExplainerVideoNoVoice + 封面 Cover / CoverSquare
src/components/            各动画组件
public/assets/             项目现有 PNG（未使用，保留备用）
public/audio/              8 段旁白 wav（vo_s0..s7）+ 对应 txt 文稿、120 秒配乐 music.wav、音效 pings.wav
out/                       渲染产物（gitignore）
```

## 常用命令

```bash
npm install                 # 首次安装依赖
npx remotion studio         # 可视化预览，逐帧调动画
npx tsc --noEmit            # 类型检查

# 渲染成片（有声版）
npx remotion render ExplainerVideo out/explainer.mp4 --codec=h264 --crf=18 --concurrency=4

# 渲染成片（无旁白版：保留配乐与 ping 音效，去掉 8 段人声）
npx remotion render ExplainerVideoNoVoice out/explainer-no-voice.mp4 --codec=h264 --crf=18 --concurrency=4

# 渲染封面
npx remotion still Cover out/cover.png
npx remotion still CoverSquare out/cover-square.png

# 导出 SRT 字幕（读 script.json 的 captions，帧号按 fps 转时间码）
python3 scripts/gen_srt.py     # 产物 out/explainer.srt，UTF-8 BOM，两版视频通用

# 重生成旁白（需本机 Tingting 语音）
# 逐段: say -v Tingting -r 185 -f public/audio/vo_sX.txt -o public/audio/vo_sX.aiff
#       afconvert -f WAVE -d LEI16 public/audio/vo_sX.aiff public/audio/vo_sX.wav
```

## 改文案

**只需改 `src/data/script.json`**：

- 改字幕：编辑 `captions` 数组的 `text`、`start`、`end`（帧号，30fps）。
- 改旁白文字：编辑 `scenes[].voiceover`，同时改 `public/audio/vo_sX.txt` 并重生成 wav。
- 改高亮词：编辑对应 caption 的 `highlight` 字段。
- 改署名：编辑 `signature` 数组。
- 改场景时长：改 `scenes[].start/end`，并同步 `script.json.meta.durationInFrames` 与 `Root.tsx` 的 durationInFrames。

配色与字号在 `src/data/theme.ts`，动画曲线在 `src/lib/easing.ts`。

## 口径红线（修改时必须遵守）

1. 生长镜使用的数据是**示意数据**，画面有「结构示意·演示数据」角标，字幕首句明说。不得改成真实学生记录的口吻。
2. 全片不得出现「效能提升 / 真人试点已验证 / 一学期实测」等词。项目 CHANGELOG 明确真人一学期试点未做。
3. 简称一律带「AI」：学科AI大脑。
4. 署名保留：预习、实践技能为易卫国原创，基于 student-llm-wiki（MIT）。
5. 不出现过期版本号。

## 与原项目目录的关系

本工程位于 `video/3b1b-explainer/`，是独立子目录。不修改 `raw/`、`wiki/`、`config.md`、`脑回路生长图.html`。
