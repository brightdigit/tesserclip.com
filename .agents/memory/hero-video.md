# Hero demo video

Recorded 2026-12-22 (#33). Cut from Leo’s dark-mode screen recording of beta 2: Fill Placeholders, Tighten Markdown, Convert to HTML. 1440×760, 30 fps, 18 s, no audio.

- **Three files, in this order.** `.mov` (HEVC with alpha) is for Safari, which draws VP9 alpha as black. It’s typed `video/quicktime` so Chrome and Firefox skip it and take the `.webm` (VP9 with alpha). The `.mp4` has no alpha and sits on black, the hero background.
- **No `autoplay` attribute.** `public/scripts/hero-video.js` starts it, so Reduce Motion and no-JS visitors get the poster.
- **Re-encoding from a ProRes 4444 master:**
  - WebM: `-c:v libvpx-vp9 -pix_fmt yuva420p -crf 30 -b:v 0 -auto-alt-ref 0`
  - MOV (Mac only): `-vf premultiply=inplace=1,format=bgra -c:v hevc_videotoolbox -alpha_quality 0.9 -q:v 60 -tag:v hvc1`
- **Testing:** `python3 -m http.server` doesn’t support range requests, so seeking fails. Use `make preview`.
