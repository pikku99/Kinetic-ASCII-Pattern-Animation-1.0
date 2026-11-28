# 盛岡市 — Gothic Dreamscape ASCII Canvas

Kanvas ASCII kinetik (15 detik, looping) yang dipasang dengan perspektif pada foto.

## Struktur
```
morioka-gothic-canvas/
├── index.html          # markup + urutan pemuatan script
├── README.md
├── assets/img/foto.jpg # foto latar 720x960 (garis merah sudah dihapus)
├── css/style.css       # tema terang/gelap, dock kontrol, panel
└── js/                 # dimuat berurutan (classic script, scope global bersama)
    ├── core.js         # konstanta, homografi, place() 3D, fit
    ├── input.js        # pointer, drag rotasi, kontrol UI
    ├── scene.js        # latar gotik, glyph, glitch
    ├── audio.js        # sintesis suara Web Audio
    ├── effects.js      # pop in/out, partikel, elemen
    └── main.js         # render loop + ASCII shader + start
```

## Menjalankan
Buka `index.html` di browser (internet dibutuhkan hanya untuk font Noto Serif JP; tanpa itu memakai font serif perangkat).
Urutan `<script>` di `index.html` jangan diubah.

## Konfigurasi cepat
- Posisi bingkai di foto: `Q` di `js/core.js`
- Durasi loop: `D` di `js/core.js`; waktu adegan: `st()` di `scene.js`, `popOf()`/`PE` di `effects.js`, `EV` di `audio.js`
- Ukuran grid ASCII: `W,H,CW,CH` di `js/core.js`
