# Glyphcut

Cinematic 9:16 code reels, typed in sync with a song. Live at **https://glyphcut.vercel.app**

- 3D editor rendered with Three.js, with depth of field, bloom, grain and a follow camera
- Free music from iTunes previews, synced lyrics from LRCLIB, and optional Spotify (PKCE, no secret)
- "Type the lyrics" turns a song's lyrics into code and types each line as it's sung
- Frame-perfect export to H.264 MP4 with AAC audio (WebCodecs), with up to 2× supersampling

Everything is one static `index.html`, with no build step.

```bash
python3 -m http.server 5173 --bind 127.0.0.1
# open http://127.0.0.1:5173
```

Deploy: `vercel deploy --prod` (only `index.html` is uploaded, see `.vercelignore`).
