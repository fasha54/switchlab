# SwitchLab

Prototype website e-commerce interaktif untuk proyek UAS mata kuliah **Digital Entrepreneurship** (Program Studi Teknik Informatika, Fakultas Ilmu Komputer, Universitas Pamulang, 2026).

**Disusun oleh:** Fasha Fahlapi (NIM `241011402675`, Kelas `05TPLP013`)

## Fitur Utama
- **Beranda Editorial:** Showcase produk unggulan `SL-65 Silent Coder`, prinsip kurasi SwitchLab, katalog inti, dan penawaran kode promo transaksi pertama (`FIRSTKEY10`).
- **Interactive Switch & Layout Finder:** Rekomendasi keyboard dan aksesoris dinamis berdasarkan aktivitas kerja, preferensi suara tombol, dan rentang anggaran beserta skor akustik, taktil, dan efisiensi ruang meja.
- **Katalog & Detail Produk:** Filter kategori (`Keyboard`, `Bundle`, `Aksesoris`), pencarian langsung, pengurutan harga, dan modal spesifikasi lengkap.
- **Keranjang & Simulasi Checkout:** Validasi kode promo `FIRSTKEY10` (diskon 10%, minimal belanja `Rp250.000`), kalkulasi ongkir wilayah, validasi form inline, dan pembuatan ID pesanan simulasi (`SL-2026-XXX`).
- **Lacak Pesanan & Dashboard Admin:** Pelacakan progres 4 tahap QC sampai pengiriman, pembaruan status pesanan secara langsung, kontrol stok SKU, penyamaran data pribadi (*masked PII*), dan ekspor CSV simulasi.

## Menjalankan Secara Lokal
Buka langsung `index.html` di browser modern, atau jalankan server statis lokal:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Lalu akses `http://127.0.0.1:8000`.

## Catatan Simulasi
Seluruh transaksi, data pelanggan, jumlah stok, dan laporan pesanan pada prototipe ini bersifat simulasi untuk keperluan demonstrasi proyek akademik.
