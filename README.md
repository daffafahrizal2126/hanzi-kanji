
# Stroke Order Viewer (Multi)

- Multi-karakter Hanzi & Kanji (grid)
- Light/Dark mode (default **Light**) dengan toggle
- Warna **kotak**, **outline**, dan **stroke** dipisahkan untuk Hanzi dan Kanji via CSS variables
- Klik kotak untuk **ulang animasi** (Hanzi & Kanji)
- Tanpa CDN: data diambil dari **node_modules**

## Jalankan
```bash
npm install
npm run dev
```

## Build
```bash
npm run build && npm run preview
```

## Kustom warna
Edit `src/styles.css`:
- Hanzi: `--hanzi-stroke`, `--hanzi-outline`, `--hanzi-tile-bg`, `--hanzi-tile-dash`
- Kanji: `--kanji-stroke`, `--kanji-outline`, `--kanji-tile-bg`, `--kanji-tile-dash`
Mode gelap di blok `:root.dark`.
