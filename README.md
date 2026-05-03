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

