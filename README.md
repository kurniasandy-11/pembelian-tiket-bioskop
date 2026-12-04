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

### Rencana Progress 5 sampai 7

- Finalisasi laporan Bab I, II, dan III.
- Melengkapi tautan Pull Request tiap anggota pada tabel 3.2.
- Screenshot 7: halaman Commits dan Insights > Contributors.
- Pengecekan akhir README dan branch main.

*Tabel ini diperbarui pada setiap progress.*
