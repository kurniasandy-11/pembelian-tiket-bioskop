# Sistem Pembelian Tiket Bioskop

Aplikasi console TypeScript untuk mengelola pemesanan tiket bioskop: tambah, lihat, ubah, hapus, dan cari data pemesanan.
Proyek UAS Pemrograman Dasar, Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya.

**Kelas:** T1-C | **Kelompok:** 5

## Deskripsi Singkat

Pencatatan pembelian tiket secara manual rawan salah memilih harga studio dan salah menghitung diskon. Aplikasi ini membantu petugas kasir mencatat pemesanan (nama, film, studio, jumlah tiket, status member), menghitung total bayar dengan diskon member, dan mengelola data tersebut. Data disimpan di memori dalam array of object `Pemesanan`.

Aturan harga: Reguler Rp35.000, Premium Rp50.000, VVIP Rp65.000 per tiket. Member mendapat diskon 10% bila total minimal Rp50.000, ditambah 5% untuk 4 tiket atau lebih.

## Anggota Tim

| No | Nama Lengkap | NIM | Akun GitHub |
|----|--------------|-----|-------------|
| 1 | Muhammad Kurnia Sandy | 263140701111025 | @kurniasandy-11 |
| 2 | Mufida Nurlita Aulia | 263140701111009 | @mufida-dev |
| 3 | Fitroatul Qomariah | 263140701111010 | @fifi-prog |

## Status Fitur

- Menu utama berulang sampai pengguna memilih keluar: selesai
- Create (validasi input, ID unik, struk): selesai
- Read tampil semua dan detail per ID: selesai
- Update dan Delete: selesai
- Search (kata kunci dan filter): selesai

## Struktur Project

```
pembelian-tiket-bioskop/
├── src/index.ts      # seluruh kode program
├── docs/             # draft laporan (.docx)
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Pembagian Tugas dan Kontribusi

| Nama & NIM | Akun GitHub | Fitur / Bagian Kode yang Dikerjakan | Tautan Pull Request Utama |
|------------|-------------|--------------------------------------|---------------------------|
| Muhammad Kurnia Sandy, 263140701111025 | @kurniasandy-11 | P1: repository, pengaturan awal. P2: struktur data, konstanta, `tanya()`. P3 (bagian 3A dan 3B): `validasiNama`, `validasiFilm`, `validasiAngka`, `bacaNama`, `bacaFilm`, `bacaAngka`, `bacaStudio`, `bacaYaTidak`. P4: Komentar header, pengujian ID, 3.1 Aritmatika. P6: fitur Search. |https://github.com/kurniasandy-11/pembelian-tiket-bioskop/pull/8#issue-6646808975 |
| Mufida Nurlita Aulia, 263140701111009 | @mufida-dev | P1: proposal. P2: kerangka CRUD, menu utama `do...while`. P3 (bagian 3C dan 3D): `tambahPemesananKeDaftar`, `tampilkanStruk`, `prosesTambah` (Create). P4: Pengujian data kosong, Screenshot 3, pembaruan 3.2. P5: fitur Update. P6: Rata-rata nilai pada ringkasan tabel. |https://github.com/kurniasandy-11/pembelian-tiket-bioskop/pull/8#issue-6646808975|
| Fitroatul Qomariah, 263140701111010 | @fifi-prog | P1: decomposition, README awal. P2: fungsi bertipe (`hitungHarga`, `hitungTotal`, `hitungPoin`, `idSudahAda`, `buatIdBaru`, `formatRupiah`, `tampilkanMenu`, `isiDataAwal`). P3 (bagian 3E): Read (`cariIndeksById`, `cariPemesananById`, `potongTeks`, `susunBaris`, `tampilkanSemuaPemesanan`, `prosesDetail`). P4: Finalisasi Read, 1.5 C, 3.1, Screenshot 3. P5: fitur Delete. | https://github.com/kurniasandy-11/pembelian-tiket-bioskop/pull/8#issue-6646808975|

### Rencana 7

- Finalisasi laporan Bab I, II, dan III.
- Melengkapi tautan Pull Request tiap anggota pada tabel 3.2.
- Screenshot 7: halaman Commits dan Insights > Contributors.
- Pengecekan akhir README dan branch main.

*Tabel ini diperbarui pada setiap progress.*

## Fitur Aplikasi

### Fitur Utama (Menu)
1. **Tambah Pemesanan (Create)** – Menambahkan pemesanan tiket baru dengan mengisi nama pemesan, judul film, studio, jumlah tiket, dan status member. Setelah tersimpan, struk pemesanan langsung ditampilkan.
2. **Lihat Semua Data (Read)** – Menampilkan seluruh pemesanan dalam bentuk tabel, lengkap dengan ringkasan jumlah data, total tiket, dan total nilai pemesanan.
3. **Detail per ID (Read)** – Menampilkan rincian lengkap satu pemesanan berdasarkan ID, termasuk harga satuan, subtotal, diskon, total bayar, dan poin member.
4. **Ubah Pemesanan (Update)** – Mengubah data pemesanan berdasarkan ID. Nilai lama ditampilkan terlebih dahulu, kolom yang tidak ingin diubah cukup dikosongkan (Enter), dan total dihitung ulang otomatis.
5. **Hapus Pemesanan (Delete)** – Menghapus pemesanan berdasarkan ID dengan konfirmasi Y/N sebelum data benar-benar dihapus.
6. **Cari Pemesanan (Search)** – Mencari data berdasarkan kata kunci nama/film (tidak sensitif huruf besar/kecil), dengan filter tambahan studio dan status member.
0. **Keluar** – Menghentikan program.

### Fitur Pendukung
- **Pilihan studio dan harga tiket**: Reguler (Rp35.000), Premium (Rp50.000), VVIP (Rp65.000).
- **Perhitungan total otomatis**: harga tiket dikalikan jumlah tiket.
- **Diskon member**: 10% jika subtotal minimal Rp50.000.
- **Diskon grup**: tambahan 5% (total 15%) untuk member yang memesan 4 tiket atau lebih.
- **Poin member**: setiap Rp10.000 dari total bayar mendapat 1 poin.
- **ID otomatis dan unik**: ID dibuat otomatis dan tidak pernah ganda.
- **Validasi input**: nama tidak boleh kosong, tidak boleh hanya angka, dan maksimal 50 karakter; judul film maksimal 60 karakter; jumlah tiket harus bilangan bulat 1–10; ID harus angka valid; pilihan studio, Y/N, dan menu divalidasi dengan pengulangan pertanyaan sampai benar.
- **Data awal (seed)**: 5 contoh pemesanan terisi otomatis saat program dijalankan.
- **Format rupiah**: nominal ditampilkan dengan format Indonesia, misalnya `Rp35.000`.
- **Tabel rapi**: teks panjang dipotong otomatis dengan `...` agar tabel tidak berantakan.
- **Penanganan kasus kosong**: pesan informatif jika belum ada data atau hasil pencarian tidak ditemukan.
- **Penanganan error**: kesalahan tak terduga ditangkap dengan `try...catch`.
- **Menu berulang (loop)**: program terus berjalan sampai pengguna memilih keluar.

### Cara Menjalankan
- Dengan ketik npx tsc lalu node dist/index.js pada terminal
- Dengan ketik npm start pada terminal

### Catatan
- Data disimpan di memori (array), sehingga hilang saat program ditutup.
- Dibuat dengan TypeScript dan library `readline-sync`.

### File Zip
**[[pembelian-tiket-bioskop.zip](https://github.com/user-attachments/files/36221182/pembelian-tiket-bioskop.zip)]**

### Screenshot program

- Tampilan menu utama
  
  <img width="268" height="137" alt="Screenshot 2026-12-11 211603" src="https://github.com/user-attachments/assets/d3be52df-3f2b-44a6-a5d0-9fc54235d412" />
- Tampilan menu Create (Tambah Pemesanan)
  
  <img width="201" height="138" alt="image" src="https://github.com/user-attachments/assets/59f32569-e857-411d-91f6-25d352debc60" />
- Tampilan menu Read (Lihat Semua Data)
  
  <img width="509" height="182" alt="Screenshot 2026-12-11 213727" src="https://github.com/user-attachments/assets/771b3219-ac4b-48ec-b00a-e197dea03c00" />
- Tampilan menu Read (Detail per ID)
  
  <img width="253" height="229" alt="Screenshot 2026-12-11 213924" src="https://github.com/user-attachments/assets/cbddd0b5-c80b-4b57-81b7-79e591ea1719" />
- Tampilan menu Update (Ubah Pemesanan)
  
  <img width="276" height="243" alt="Screenshot 2026-12-11 214316" src="https://github.com/user-attachments/assets/4984b06e-2ead-423b-a111-80512b328b8a" /> <img width="303" height="283" alt="Screenshot 2026-12-11 214353" src="https://github.com/user-attachments/assets/ff980298-469f-4caf-bfb5-9857e7ce83ac" />
- Tampilan menu Delete (Hapus Pemesanan)

  <img width="295" height="266" alt="Screenshot 2026-12-11 214944" src="https://github.com/user-attachments/assets/49b0e4da-c51e-46b6-8d1d-971728a40e3f" />
- Tampilan menu Search (Cari Pemesanan)

  <img width="505" height="233" alt="Screenshot 2026-12-11 215218" src="https://github.com/user-attachments/assets/235dcfa3-55ee-450d-a18e-14dee631cfa7" />






