# Arsitektur-sistem-informasi-cafe

Prototipe web interaktif rancangan arsitektur target (*To-Be v2*) **Rinduni Cafe (Jagakarsa)** berdasarkan metode **TOGAF ADM**.

## 🌐 Live Demo (GitHub Pages)
- **Halaman Pelanggan (Self-Service Order v2):** https://seta023.github.io/Arsitektur-sistem-informasi-cafe/
- **Halaman Sistem Internal (Kasir, Dapur, Absensi & Super Admin RBAC):** https://seta023.github.io/Arsitektur-sistem-informasi-cafe/kasir.html

## ✨ Fitur Utama (*To-Be Architecture*)
1. **Self-Service Pelanggan & Mode Lansia 50+ (`index.html`)**
   - Tombol aksesibilitas **Mode Lansia 50+** (memperbesar ukuran huruf dan tombol).
   - Katalog menu warkop & signature, klaim voucher media sosial (TikTok & Instagram), serta pelacakan **Riwayat & Status** pesanan.
   - *Privacy-by-Design* saat checkout (hanya Nama & Nomor Meja, tanpa No. HP/Email), pembayaran **QRIS Statis** bebas biaya Payment Gateway, dan tautan ulasan ke **Google Maps**.
2. **Sistem Operasional Internal & RBAC (`kasir.html`)**
   - **Tab 1 — Order Hub & Kasir:** Input pesanan Tunai Lansia / GoFood / ShopeeFood (otomatis penyesuaian harga *delivery*), verifikasi QRIS Statis/EDC, pembatalan (*Void*) wajib alasan, dan pantauan stok *real-time*.
   - **Tab 2 — Tim Dapur & Stok Opname:** Daftar belanja otomatis saat stok menipis (*low-stock alert*), pencatatan nota pemasok, dan stok opname awal shift.
   - **Tab 3 — Absensi GPS & Swafoto:** Simulasi validasi titik koordinat lokasi kafe dan unggah swafoto shift.
   - **Tab 4 — Super Admin (PIN Demo: `1234`):** Dashboard pemasukan, pengeluaran/kasbon/gaji, ekspor CSV/Excel, serta prosedur *Archive-Before-Purge* 6 bulanan.
