 # Aplikasi Pelapor Barang Hilang & Temuan Kampus

Aplikasi web papan pengumuman digital khusus lingkungan kampus/sekolah untuk melaporkan barang yang hilang maupun ditemukan, lengkap dengan foto barang, lokasi terakhir, filter pencarian, dan tombol klaim/kontak WhatsApp.

## Teknologi yang Digunakan (Tech Stack)
- **Frontend:** Vite (Vue / React) + Tailwind CSS (Hosting: Cloudflare Pages)
- **Backend API:** Cloudflare Workers (Framework Hono)
- **Database:** Cloudflare D1 (SQL)
- **Object Storage:** Cloudflare R2 (Penyimpanan file foto barang)

## Alur Kerja Sistem
### 1. Alur Pelaporan Barang Baru
1. **Pengguna (Browser):** Membuka web Vite & mengisi form laporan barang.
2. **Cloudflare Workers:** Menerima data form & memisahkan data teks dengan file foto.
3. **Cloudflare R2:** Menyimpan file foto & menghasilkan tautan (*link*) gambar.
4. **Cloudflare D1:** Menyimpan data teks laporan beserta *link* foto ke dalam tabel SQL.

### 2. Alur Melihat Daftar Barang
Browser meminta data ke **Cloudflare Workers** → Workers mengambil daftar barang dari **D1** → Browser menampilkan kartu barang beserta foto yang dimuat dari **R2**.

## Pembagian Tugas Kelompok
1. **Anggota 1 – [Muhammad Jefri]:** *Database & Storage Architect* (Setup Cloudflare D1, tabel SQL, bucket R2, dan *dummy data*).
2. **Anggota 2 – [Lifki Setyo A]:** *Backend API Engineer* (Membuat REST API dengan Cloudflare Workers + Hono, endpoint upload foto R2, dan konfigurasi CORS).
3. **Anggota 3 – [Nur Achmadi]:** *Frontend UI/UX & Halaman Publik* (Setup Vite + Tailwind CSS, Halaman Beranda/Katalog, filter kategori, dan Halaman Detail Barang + tombol WhatsApp).
4. **Anggota 4 – [A.Rofik Soleh]:** *Frontend Form, DevOps & QA* (Halaman Form Buat Laporan + preview foto, Halaman Laporan Saya, manajemen GitHub, serta deploy ke Cloudflare Pages).

## Struktur Database (Cloudflare D1)
Aplikasi ini menggunakan 3 tabel utama:
- `users`: Menyimpan data akun mahasiswa/pelapor (`id`, `nama`, `email`, `password`, `no_wa`).
- `items`: Menyimpan data laporan barang (`id`, `user_id`, `judul_barang`, `kategori`, `tipe`, `lokasi`, `tanggal`, `deskripsi`, `foto_url`, `status`).
- `claims`: Menyimpan riwayat klaim kepemilikan barang (`id`, `item_id`, `pengklaim_id`, `pesan_bukti`, `status_klaim`).

## Dokumentasi Progress

Pembuatan Database D1 & Pengaktifan R2 untuk menyimpan informasi (Laporan dan Foto)

![Tampilan Database D1](assets/clouds2.jpg)

Pengaktifan R2

![Tampilan awal R2 ](assets/clouds.jpg)

![Tampilan aktif R2 Object Storage](assets/clouds1.jpg)


