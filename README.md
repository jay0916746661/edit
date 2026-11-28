# AutoCut Studio（AI 剪輯工作室原型）

> 📘 中文說明書（2026-11-28 整理）｜狀態：🟡 5 月後沒更新
> 全部 29 個 repo 的總表與封存建議：[repo 地圖](https://github.com/jay0916746661/jimframe-site/blob/main/docs/repo地圖與封存建議.md)

## 這是什麼
瀏覽器裡的 AI 剪輯工作室原型：上傳素材、模擬 AI 分析、自動產生剪輯、9:16／16:9／1:1 預覽、時間軸編輯。AI 部分是模擬的，不是真的模型。

## 怎麼用／怎麼改
瀏覽器開 `index.html`。

## 要注意
現在真正的剪輯流程在 jimframe-site 的 `tools/video-engine/`，這份只是早期構想。

### 怎麼修（不用 Claude 也做得到）
1. 小改字：在 GitHub 網頁打開檔案 → 右上角鉛筆 ✏️ → 改完按 Commit changes。
2. 大改：用 Antigravity（Gemini）開這個 repo，第一句貼：「先讀 README.md，照裡面的說明改，改完給我分支名＋PR 連結，不要直接改 main。」
3. 改壞了：GitHub 網頁 → Commits → 找到改壞前那一版 → 點 `<>` 看舊檔，複製回來。**不要刪 repo、不要 force push。**

## 封存建議（只是建議，沒有動任何東西）
可封存。

---

## 原本的 README（保留原文）

# AutoCut Studio

AutoCut Studio is a high-fidelity browser prototype for an AI-assisted video editing workspace. It lets a user upload assets, run simulated AI analysis, generate an automatic edit, adjust subtitles and timeline clips, compare versions, and export project data.

## What Works

- Upload video, image, audio, subtitle, and text assets.
- Drag and drop files into the asset panel.
- Run AI-style asset analysis with scores, tags, and summaries.
- Generate an automatic edit from real uploads or built-in demo assets.
- Preview the active clip in 9:16, 16:9, or 1:1 formats.
- Edit clip source, start time, duration, order, duplication, and deletion.
- Edit subtitles line by line, shift timing, add captions, and delete captions.
- Apply natural-language style commands such as:
  - `更快一點`
  - `字幕大一點`
  - `多加產品畫面`
  - `變得更像 TikTok`
- Adjust caption size, edit speed, music level, and transition density.
- Compare and load three generated versions.
- Export project JSON.
- Export SRT subtitles.

## Run Locally

Open `index.html` directly in a browser, or run a local server:

```bash
python3 -m http.server 5173
```

Then open:

```text
http://localhost:5173/
```

## Project Files

- `index.html`: GitHub Pages entry point.
- `auto-edit-panel.html`: Same prototype kept under the original filename.
- `autocut-preview.png`: Current screenshot of the working interface.

## Product Boundary

This is a front-end prototype. The AI analysis and edit generation are simulated in the browser so that every interaction can be tested without a backend.

To turn it into a production system, the next layer would connect:

- Speech-to-text transcription.
- Scene and object detection.
- Silence and filler-word removal.
- Timeline decision engine.
- FFmpeg rendering.
- Subtitle burn-in and SRT generation.
- Cloud storage for media assets.
