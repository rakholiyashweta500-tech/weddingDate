# Background music

Place your background track here and point `wedding.music.src` at it.

1. Add your file, e.g. `wedding-song.mp3`, into this folder:
   `public/music/wedding-song.mp3`
2. It's already referenced in `data/wedding.ts`:
   ```ts
   music: {
     src: "/music/wedding-song.mp3", // "" to disable and use ambient fallback
     title: "Our Wedding Song",
     volume: 0.55,
   }
   ```
3. The floating button (bottom-right) toggles play/pause; it also tries to
   autoplay once the invitation is opened (some browsers require a tap first).

**Formats:** `.mp3` works everywhere; `.m4a`/`.ogg` also fine. Keep it a few MB
for fast loading (trim to the section you want, ~2–3 min, and it loops).

**Licensing:** use audio you have the right to use — an original recording, a
royalty-free/licensed track, or a Creative Commons instrumental. Commercial
Bollywood recordings are copyrighted; publishing them publicly without a licence
isn't permitted. Royalty-free "Bollywood-style" / Indian wedding instrumentals
are available from libraries like Pixabay Music, Epidemic Sound, or Artlist.

If `src` is left empty (or the file can't load), the player falls back to a
built-in ambient tone so the button still works.
