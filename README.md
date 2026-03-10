# Anniversary Website (GitHub Pages)

Website ini adalah template anniversary sederhana yang siap dipakai di **GitHub Pages**.

## Struktur folder

```bash
web-anniv/
├── index.html
├── README.md
└── assets/
    ├── audio/
    │   └── romantic-song.mp3      # ganti dengan lagu kamu
    ├── css/
    │   └── style.css
    ├── icons/
    │   └── .gitkeep
    ├── images/
    │   ├── hero-cover.svg         # foto untuk header
    │   ├── photo-1.svg
    │   ├── photo-2.svg
    │   └── photo-3.svg
    └── js/
        └── main.js
```

## Cara pakai di VS Code

1. Buka folder project ini di VS Code.
2. Tambahkan file foto ke `assets/images/` sesuai nama di atas (atau ubah nama di `index.html`).
3. Tambahkan musik ke `assets/audio/romantic-song.mp3`.
4. Preview lokal dengan extension **Live Server** atau jalankan:
   ```bash
   python3 -m http.server 8000
   ```
   lalu buka `http://localhost:8000`.

## Deploy ke GitHub Pages

1. Push project ini ke repository GitHub.
2. Buka **Settings → Pages**.
3. Pada **Build and deployment**, pilih:
   - Source: **Deploy from a branch**
   - Branch: **main** (root)
4. Simpan, tunggu 1-2 menit, lalu buka URL Pages kamu.

Selamat membuat halaman anniversary yang romantis 💖
