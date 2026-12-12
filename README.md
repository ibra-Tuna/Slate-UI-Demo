# Slate UI Demo

The polished, static web demo of **Slate.**, the local-first AI coding workspace. Open `index.html` in a browser; no build step, no backend. Chat replies, terminal and files are mocked. Settings, API key tab memory, diff review state and voice mode controls work in the page.

Files:

- `index.html`: markup
- `styles.css`: design tokens, 12 themes, rounded corners
- `app.js`: demo behaviour
- `icons/`: animated icon set (`dist/` is the built sprite + CSS + JS, `src/` is the source, `preview.html` is the contact sheet)

Run locally:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

The real app (Tauri + Rust + local Ollama models) lives in the [Slate.](https://github.com/ibra-Tuna/Slate.) repo, with setup steps in its README.
