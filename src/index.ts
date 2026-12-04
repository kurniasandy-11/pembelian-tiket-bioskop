//=====================================================================
// APLIKASI PEMESANAN TIKET BIOSKOP (UAS)
// Isi: tipe data, array, fungsi bertipe, fondasi materi UTS, dan menu (loop).
// =====================================================================

import * as readlineSync from "readline-sync";

// ---------------------------------------------------------------------
// BAGIAN 1: TIPE DATA & PENYIMPANAN
// ---------------------------------------------------------------------

// Bentuk data satu pemesanan (entitas utama).
interface Pemesanan {
    id: number;        // ID unik (number)
    nama: string;      // Nama pemesan (string)
    film: string;      // Judul film (string)
    studio: string;    // Reguler / Premium / VVIP (string)
    jumlah: number;    // Jumlah tiket (number)
    member: boolean;   // Status member (boolean)
    total: number;     // Total bayar hasil hitung (number)
}

// Data yang boleh diubah lewat fitur Update (ID tetap, total dihitung ulang oleh program).
interface PerubahanPemesanan {
    nama: string;
    film: string;
    studio: string;
    jumlah: number;
    member: boolean;
}

// Array penyimpanan data di memori (const: referensi tetap, isi boleh berubah).
const daftarPemesanan: Pemesanan[] = [];

// Penghitung ID berikutnya (let: nilainya terus bertambah).
let idBerikutnya: number = 1;

// Konstanta aturan diskon (const: nilai tetap).
const MINIMAL_DISKON: number = 50000;   // subtotal minimal agar member dapat diskon
const DISKON_MEMBER: number = 0.1;      // diskon dasar member 10%
const TAMBAHAN_GRUP: number = 0.05;     // tambahan diskon 5% untuk pemesanan grup (4 tiket atau lebih)
const MAKSIMAL_TIKET: number = 10;      // batas jumlah tiket dalam satu pemesanan
const MAKSIMAL_NAMA: number = 50;       // batas panjang nama pemesan
const MAKSIMAL_FILM: number = 60;       // batas panjang judul film
const MAKSIMAL_ID: number = 9999;       // batas maksimal ID pemesanan 
const MAKSIMAL_KATA_KUNCI: number = 30; // batas panjang kata kunci

// Membungkus readlineSync.question agar tetap rapi saat dipanggil di setiap fitur.
function tanya(pertanyaan: string): string {
    return readlineSync.question(pertanyaan);
}

//---------------------------------------------------------------------
// BAGIAN 2: FUNGSI BERTIPE 
// ---------------------------------------------------------------------

// Menentukan harga satu tiket dengan switch (3 case + default).
function hitungHarga(studio: string): number {
    let harga: number = 0;
    switch (studio) {
        case "Reguler": harga = 35000; break;
        case "Premium": harga = 50000; break;
        case "VVIP": harga = 65000; break;
        default: harga = 0;   // studio tidak dikenal
    }
    return harga;
}

// Menghitung total bayar dengan if bersarang 3 tingkat dan operator compound.
function hitungTotal(harga: number, jumlah: number, member: boolean): number {
    let total: number = harga;   // mulai dari harga satuan
    total *= jumlah;             // compound *= : kalikan jumlah tiket
    if (member) {                                    // tingkat 1: hanya member
        if (total >= MINIMAL_DISKON) {               // tingkat 2: subtotal cukup
            if (jumlah >= 4 && harga > 0) {          // tingkat 3: grup (kondisi majemuk &&)
                total -= total * (DISKON_MEMBER + TAMBAHAN_GRUP);   // compound -= ; operator + : diskon 15%
            } else {
                total -= total * DISKON_MEMBER;      // diskon 10%
            }
        }
    }
    return Math.round(total);                        // dibulatkan ke rupiah terdekat
}

// Menghitung poin member: tiap Rp10.000 = 1 poin (operator % dan /).
function hitungPoin(total: number, member: boolean): number {
    if (!member || total < 10000) {                  // operator ! , || , dan <
        return 0;
    }
    const sisa: number = total % 10000;              // modulus
    let poin: number = total - sisa;                 // pengurangan
    poin /= 10000;                                   // compound /= : jadikan jumlah poin
    return poin;
}

// Memeriksa apakah sebuah ID sudah dipakai data lain (for...of; true = sudah ada).
function idSudahAda(id: number): boolean {
    for (const p of daftarPemesanan) {               // telusuri semua data
        if (p.id === id) {                           // ID yang sama ditemukan
            return true;
        }
    }
    return false;                                    // tidak ada ID yang sama
}

// Membuat ID baru yang unik (fungsi tanpa parameter).
function buatIdBaru(): number {
    // Loop while: lewati ID yang sudah terpakai agar tidak pernah ada ID ganda.
    while (idSudahAda(idBerikutnya)) {
        idBerikutnya += 1;                           // compound +=
    }
    const idBaru: number = idBerikutnya;             // simpan ID yang akan dipakai
    idBerikutnya += 1;                               // siapkan ID untuk data berikutnya
    return idBaru;
}

// Mengubah angka menjadi format rupiah, contoh: 35000 -> "Rp35.000".
function formatRupiah(angka: number): string {
    return "Rp" + angka.toLocaleString("id-ID");
}

// Menampilkan menu utama (fungsi void tanpa parameter).
function tampilkanMenu(): void {
    console.log("\n========== PEMESANAN TIKET BIOSKOP ==========");
    // Jika sudah ada data tampilkan jumlahnya, jika belum beri tahu pengguna.
    if (daftarPemesanan.length === 0) {
        console.log("Belum ada data pemesanan.");
    } else {
        console.log("Jumlah data pemesanan: " + daftarPemesanan.length);
    }
    console.log("1. Tambah Pemesanan   (Create)");
    console.log("2. Lihat Semua Data   (Read)");
    console.log("3. Detail per ID      (Read)");
    console.log("4. Ubah Pemesanan     (Update)");
    console.log("5. Hapus Pemesanan    (Delete)");
    console.log("6. Cari Pemesanan     (Search)");
    console.log("0. Keluar");
}

// Pesan sementara untuk fitur yang belum dibuat (fungsi void dengan parameter).
function belumTersedia(fitur: string, progress: number): void {
    console.log("[INFO] Fitur " + fitur + " akan dibuat pada Progress " + progress + ".");
}

// Mengisi data awal (seed) memakai loop for...of dan push.
function isiDataAwal(): void {
    const contoh = [
        { nama: "Budi", film: "Petualangan Langit", studio: "Reguler", jumlah: 2, member: false },
        { nama: "Siti", film: "Misteri Rumah Tua", studio: "Premium", jumlah: 3, member: true },
        { nama: "Rani", film: "Cinta di Kota Malang", studio: "VVIP", jumlah: 4, member: true },
        { nama: "Andi", film: "Aksi Terakhir", studio: "Premium", jumlah: 1, member: false },
        { nama: "Dewi", film: "Petualangan Langit", studio: "Reguler", jumlah: 1, member: true }
    ];
    for (const c of contoh) {                        // loop for...of
        // Hanya data yang masuk akal yang disimpan (>, <=, !==, &&).
        if (c.jumlah > 0 && c.jumlah <= 10 && c.studio !== "") {
            const harga = hitungHarga(c.studio);
            daftarPemesanan.push({ id: buatIdBaru(), ...c, total: hitungTotal(harga, c.jumlah, c.member) });
        }
    }
}

//---------------------------------------------------------------------
// BAGIAN 3: KERANGKA CRUD + SEARCH 
// ---------------------------------------------------------------------

// ----- 3A. Fungsi validasi: mengembalikan pesan kesalahan, atau "" jika valid -----

// Memeriksa nama pemesan: tidak kosong, bukan angka semua, tidak terlalu panjang.
function validasiNama(nama: string): string {
    if (nama === "") {
        return "Nama tidak boleh kosong.";
    }
    if (/^[0-9]+$/.test(nama)) {                     // nama hanya berisi angka
        return "Nama tidak boleh hanya berisi angka.";
    }
    if (nama.length > MAKSIMAL_NAMA) {
        return "Nama maksimal " + MAKSIMAL_NAMA + " karakter.";
    }
    return "";
}

// Memeriksa judul film: tidak kosong dan tidak terlalu panjang.
function validasiFilm(film: string): string {
    if (film === "") {
        return "Judul film tidak boleh kosong.";
    }
    if (film.length > MAKSIMAL_FILM) {
        return "Judul film maksimal " + MAKSIMAL_FILM + " karakter.";
    }
    return "";
}

// Memeriksa teks angka: tidak kosong, bukan NaN, bulat, tidak negatif, dan dalam rentang.
function validasiAngka(teks: string, namaField: string, min: number, max: number): string {
    if (teks === "") {
        return namaField + " tidak boleh kosong.";
    }
    const angka: number = Number(teks);              // ubah teks menjadi angka
    if (Number.isNaN(angka)) {                       // bukan angka, misalnya "abc"
        return namaField + " harus berupa angka.";
    }
    if (!Number.isInteger(angka)) {                  // desimal, misalnya 2.5
        return namaField + " harus bilangan bulat.";
    }
    if (angka < 0) {                                 // nilai negatif
        return namaField + " tidak boleh negatif.";
    }
    if (angka < min || angka > max) {                // di luar rentang yang diizinkan
        return namaField + " harus antara " + min + " dan " + max + ".";
    }
    return "";
}

// ----- 3B. Fungsi pembaca input: mengulang pertanyaan sampai jawaban valid -----

// Membaca nama pemesan dengan loop do...while (minimal bertanya satu kali).
function bacaNama(): string {
    let nama: string = "";
    let pesan: string = "";
    do {
        nama = tanya("Nama pemesan        : ").trim();
        pesan = validasiNama(nama);
        if (pesan !== "") {
            console.log("[ERROR] " + pesan);          // tampilkan alasan, lalu tanya lagi
        }
    } while (pesan !== "");
    return nama;
}

// Membaca judul film dengan loop while.
function bacaFilm(): string {
    let film: string = tanya("Judul film          : ").trim();
    while (validasiFilm(film) !== "") {
        console.log("[ERROR] " + validasiFilm(film));
        film = tanya("Judul film          : ").trim();
    }
    return film;
}

// Membaca angka bulat dalam rentang tertentu dengan loop while.
function bacaAngka(pertanyaan: string, namaField: string, min: number, max: number): number {
    let teks: string = tanya(pertanyaan).trim();
    while (validasiAngka(teks, namaField, min, max) !== "") {
        console.log("[ERROR] " + validasiAngka(teks, namaField, min, max));
        teks = tanya(pertanyaan).trim();
    }
    return Number(teks);
}

// Membaca pilihan studio (1-3) memakai switch; mengulang jika pilihan salah.
function bacaStudio(): string {
    let studio: string = "";
    while (studio === "") {                          // ulangi sampai studio terpilih
        console.log("Pilih studio:");
        console.log("  1. Reguler (" + formatRupiah(hitungHarga("Reguler")) + ")");
        console.log("  2. Premium (" + formatRupiah(hitungHarga("Premium")) + ")");
        console.log("  3. VVIP    (" + formatRupiah(hitungHarga("VVIP")) + ")");
        const pilihan: string = tanya("Pilihan studio (1-3) : ").trim();
        switch (pilihan) {
            case "1": studio = "Reguler"; break;
            case "2": studio = "Premium"; break;
            case "3": studio = "VVIP"; break;
            default: console.log("[ERROR] Pilihan studio tidak valid. Masukkan 1, 2, atau 3.");
        }
    }
    return studio;
}

// Membaca jawaban Y/N (tidak sensitif huruf besar/kecil); true = ya.
function bacaYaTidak(pertanyaan: string): boolean {
    let hasil: boolean | undefined = undefined;      // undefined = belum ada jawaban valid
    while (hasil === undefined) {
        const jawab: string = tanya(pertanyaan).trim().toLowerCase();
        if (jawab === "y" || jawab === "ya") {
            hasil = true;
        } else if (jawab === "n" || jawab === "t" || jawab === "tidak") {
            hasil = false;
        } else {
            console.log("[ERROR] Jawaban tidak valid. Ketik Y (ya) atau N (tidak).");
        }
    }
    return hasil;
}

// ----- 3C. Fungsi penyimpanan dan tampilan hasil Create -----

// Menyimpan data ke array dengan push; menolak jika ID sudah ada. true = berhasil.
function tambahPemesananKeDaftar(data: Pemesanan): boolean {
    if (idSudahAda(data.id)) {                       // pencegahan duplikasi ID
        return false;
    }
    daftarPemesanan.push(data);                      // operasi array: push
    return true;
}

// Menampilkan rincian pemesanan yang baru disimpan.
function tampilkanStruk(p: Pemesanan): void {
    const harga: number = hitungHarga(p.studio);     // harga satu tiket
    const subtotal: number = harga * p.jumlah;       // sebelum diskon
    const diskon: number = subtotal - p.total;       // potongan yang didapat
    console.log("------------------------------------------");
    console.log("ID             : " + p.id);
    console.log("Nama           : " + p.nama);
    console.log("Film           : " + p.film);
    console.log("Studio         : " + p.studio);
    console.log("Jumlah tiket   : " + p.jumlah);
    console.log("Member         : " + (p.member ? "Ya" : "Tidak"));
    console.log("Harga satuan   : " + formatRupiah(harga));
    console.log("Subtotal       : " + formatRupiah(subtotal));
    console.log("Diskon         : " + formatRupiah(diskon));
    console.log("Total bayar    : " + formatRupiah(p.total));
    console.log("Poin member    : " + hitungPoin(p.total, p.member));
    console.log("------------------------------------------");
}

// ----- 3D. Alur menu Create -----

// Menu 1: meminta seluruh data, memvalidasi, menghitung total, lalu menyimpan.
function prosesTambah(): void {
    console.log("\n--- TAMBAH PEMESANAN ---");
    const nama: string = bacaNama();
    const film: string = bacaFilm();
    const studio: string = bacaStudio();
    const jumlah: number = bacaAngka("Jumlah tiket (1-" + MAKSIMAL_TIKET + ") : ", "Jumlah tiket", 1, MAKSIMAL_TIKET);
    const member: boolean = bacaYaTidak("Member? (Y/N)       : ");

    // Hitung total memakai fungsi perhitungan, lalu rakit objek pemesanan baru.
    const total: number = hitungTotal(hitungHarga(studio), jumlah, member);
    const dataBaru: Pemesanan = { id: buatIdBaru(), nama, film, studio, jumlah, member, total };

    // Simpan ke array; beri tahu pengguna hasilnya.
    if (tambahPemesananKeDaftar(dataBaru)) {
        console.log("\n[SUKSES] Pemesanan berhasil disimpan.");
        tampilkanStruk(dataBaru);
    } else {
        console.log("[ERROR] ID " + dataBaru.id + " sudah dipakai. Data tidak disimpan.");
    }
}

// ----- 3E. Fitur READ -----

// Mencari posisi (indeks) data berdasarkan ID dengan findIndex; -1 jika tidak ditemukan.
function cariIndeksById(id: number): number {
    return daftarPemesanan.findIndex((p) => p.id === id);   // arrow function sebagai syarat pencarian
}

// Mengambil satu data berdasarkan ID dengan find; undefined jika tidak ditemukan.
function cariPemesananById(id: number): Pemesanan | undefined {
    return daftarPemesanan.find((p) => p.id === id);
}

// Memotong teks yang terlalu panjang agar tabel tidak berantakan (contoh: "Cinta di Kota..." ).
function potongTeks(teks: string, panjang: number): string {
    if (teks.length > panjang) {                     // teks lebih panjang dari kolom
        return teks.slice(0, panjang - 3) + "...";   // ambil sebagian lalu tambah titik tiga
    }
    return teks;                                     // teks muat, kembalikan apa adanya
}

// Menyusun satu baris tabel dari 7 kolom teks; lebar tiap kolom tetap.
function susunBaris(id: string, nama: string, film: string, studio: string, jumlah: string, member: string, total: string): string {
    return "| " + id.padStart(3)
        + " | " + potongTeks(nama, 16).padEnd(16)
        + " | " + potongTeks(film, 20).padEnd(20)
        + " | " + studio.padEnd(7)
        + " | " + jumlah.padStart(3)
        + " | " + member.padEnd(6)
        + " | " + total.padStart(11) + " |";
}

// Dipakai bersama oleh menu Lihat Semua (Read) dan hasil pencarian (Search).
function tampilkanTabel(data: Pemesanan[]): void {
    // Siapkan judul kolom dan garis pemisah selebar baris judul.
    const judul: string = susunBaris("ID", "Nama", "Film", "Studio", "Jml", "Member", "Total");
    const garis: string = "+" + "-".repeat(judul.length - 2) + "+";
    console.log("\n" + garis);
    console.log(judul);
    console.log(garis);

    // Loop for (berindeks): cetak satu baris untuk setiap data.
    for (let i = 0; i < data.length; i += 1) {
        const p = data[i];
        if (p !== undefined) {                       // pengecekan undefined diminta noUncheckedIndexedAccess
            console.log(susunBaris(String(p.id), p.nama, p.film, p.studio, String(p.jumlah), p.member ? "Ya" : "Tidak", formatRupiah(p.total)));
        }
    }
    console.log(garis);

    // Loop forEach: menjumlahkan seluruh tiket dan nilai pemesanan untuk baris ringkasan.
    let totalTiket: number = 0;
    let totalNilai: number = 0;
    data.forEach((p) => {
        totalTiket += p.jumlah;
        totalNilai += p.total;
    });
    const rataRata: number = data.length === 0 ? 0 : Math.round(totalNilai / data.length);
    console.log("Jumlah data: " + data.length + " | Total tiket: " + totalTiket + " | Total nilai: " + formatRupiah(totalNilai) + " | Rata-rata: " + formatRupiah(rataRata));
}

// Menampilkan seluruh data dalam tabel; menampilkan pesan khusus jika data kosong.
function tampilkanSemuaPemesanan(): void {
    // Kasus tepi: belum ada data sama sekali.
    if (daftarPemesanan.length === 0) {
        console.log("\n[INFO] Belum ada data pemesanan. Silakan tambah data lewat menu 1.");
        return;
    }

    tampilkanTabel(daftarPemesanan);
}

// Menu 2: menampilkan seluruh data.
function prosesTampilSemua(): void {
    console.log("\n--- DAFTAR SEMUA PEMESANAN ---");
    tampilkanSemuaPemesanan();
}

// Menu 3: meminta ID, mencari datanya, lalu menampilkan detail lengkap.
function prosesDetail(): void {
    console.log("\n--- DETAIL PEMESANAN BERDASARKAN ID ---");

    // Kasus tepi: tidak ada data yang bisa dicari.
    if (daftarPemesanan.length === 0) {
        console.log("[INFO] Belum ada data pemesanan. Silakan tambah data lewat menu 1.");
        return;
    }

    // Baca ID dengan validasi (kosong, bukan angka, desimal, negatif, di luar rentang).
    const id: number = bacaAngka("Masukkan ID pemesanan : ", "ID", 1, MAKSIMAL_ID);

    // findIndex: mendapatkan posisi data, -1 berarti ID tidak ada.
    const indeks: number = cariIndeksById(id);
    if (indeks === -1) {
        console.log("[ERROR] Pemesanan dengan ID " + id + " tidak ditemukan. Lihat daftar ID di menu 2.");
        return;
    }

    // find: mengambil objek datanya untuk ditampilkan.
    const p: Pemesanan | undefined = cariPemesananById(id);
    if (p === undefined) {                           // pengaman tambahan, seharusnya tidak terjadi
        console.log("[ERROR] Data tidak dapat dibaca.");
        return;
    }
    console.log("\nData ke-" + (indeks + 1) + " dari " + daftarPemesanan.length);
    tampilkanStruk(p);
}

// ----- 3F. Fitur UPDATE -----

// Pembaca input untuk Update: menampilkan nilai lama; Enter (kosong) = tidak diubah.

// Membaca nama baru; kosong = pakai nama lama; selain itu harus lolos validasi.
function bacaNamaUbah(lama: string): string {
    let teks: string = tanya("Nama baru [" + lama + "] : ").trim();
    while (teks !== "" && validasiNama(teks) !== "") {       // hanya divalidasi jika pengguna mengetik
        console.log("[ERROR] " + validasiNama(teks));
        teks = tanya("Nama baru [" + lama + "] : ").trim();
    }
    return teks === "" ? lama : teks;                        // kosong -> nilai lama dipertahankan
}

// Membaca judul film baru; kosong = pakai judul lama.
function bacaFilmUbah(lama: string): string {
    let teks: string = tanya("Film baru [" + lama + "] : ").trim();
    while (teks !== "" && validasiFilm(teks) !== "") {
        console.log("[ERROR] " + validasiFilm(teks));
        teks = tanya("Film baru [" + lama + "] : ").trim();
    }
    return teks === "" ? lama : teks;
}

// Membaca studio baru (1-3); kosong = pakai studio lama.
function bacaStudioUbah(lama: string): string {
    let studio: string = "";
    while (studio === "") {
        console.log("Studio: 1. Reguler  2. Premium  3. VVIP");
        const pilihan: string = tanya("Studio baru [" + lama + "] (1-3, Enter = tetap) : ").trim();
        switch (pilihan) {
            case "": studio = lama; break;                   // dilewati
            case "1": studio = "Reguler"; break;
            case "2": studio = "Premium"; break;
            case "3": studio = "VVIP"; break;
            default: console.log("[ERROR] Pilihan studio tidak valid. Masukkan 1, 2, 3, atau kosongkan.");
        }
    }
    return studio;
}

// Membaca jumlah tiket baru; kosong = pakai jumlah lama.
function bacaJumlahUbah(lama: number): number {
    let teks: string = tanya("Jumlah baru [" + lama + "] (1-" + MAKSIMAL_TIKET + ") : ").trim();
    while (teks !== "" && validasiAngka(teks, "Jumlah tiket", 1, MAKSIMAL_TIKET) !== "") {
        console.log("[ERROR] " + validasiAngka(teks, "Jumlah tiket", 1, MAKSIMAL_TIKET));
        teks = tanya("Jumlah baru [" + lama + "] (1-" + MAKSIMAL_TIKET + ") : ").trim();
    }
    return teks === "" ? lama : Number(teks);
}

// Membaca status member baru (Y/N); kosong = pakai status lama.
function bacaMemberUbah(lama: boolean): boolean {
    let hasil: boolean | undefined = undefined;
    while (hasil === undefined) {
        const jawab: string = tanya("Member baru [" + (lama ? "Ya" : "Tidak") + "] (Y/N, Enter = tetap) : ").trim().toLowerCase();
        if (jawab === "") {
            hasil = lama;                                    // dilewati
        } else if (jawab === "y" || jawab === "ya") {
            hasil = true;
        } else if (jawab === "n" || jawab === "t" || jawab === "tidak") {
            hasil = false;
        } else {
            console.log("[ERROR] Jawaban tidak valid. Ketik Y, N, atau kosongkan.");
        }
    }
    return hasil;
}

// Mengubah data berdasarkan ID; total dihitung ulang. true = berhasil, false = ID tidak ada.
function ubahPemesanan(id: number, perubahan: PerubahanPemesanan): boolean {
    const indeks: number = cariIndeksById(id);               // findIndex: posisi data
    if (indeks === -1) {
        return false;
    }
    // Hitung ulang total karena studio, jumlah, atau member mungkin berubah.
    const total: number = hitungTotal(hitungHarga(perubahan.studio), perubahan.jumlah, perubahan.member);
    daftarPemesanan[indeks] = { id: id, ...perubahan, total: total };   // timpa data lama; ID tidak berubah
    return true;
}

// Menu 4: minta ID, tampilkan nilai lama, minta nilai baru (boleh dilewati), lalu simpan.
function prosesUbah(): void {
    console.log("\n--- UBAH PEMESANAN ---");

    // Kasus tepi: tidak ada data yang bisa diubah.
    if (daftarPemesanan.length === 0) {
        console.log("[INFO] Belum ada data pemesanan. Silakan tambah data lewat menu 1.");
        return;
    }

    const id: number = bacaAngka("Masukkan ID yang diubah : ", "ID", 1, MAKSIMAL_ID);
    const lama: Pemesanan | undefined = cariPemesananById(id);
    if (lama === undefined) {                                // pesan jika ID tidak ditemukan
        console.log("[ERROR] Pemesanan dengan ID " + id + " tidak ditemukan. Lihat daftar ID di menu 2.");
        return;
    }

    // Tampilkan nilai lama terlebih dahulu.
    console.log("\nData saat ini:");
    tampilkanStruk(lama);
    console.log("Tekan Enter pada kolom yang tidak ingin diubah.\n");

    // Minta nilai baru kolom demi kolom; kolom kosong dilewati.
    const perubahan: PerubahanPemesanan = {
        nama: bacaNamaUbah(lama.nama),
        film: bacaFilmUbah(lama.film),
        studio: bacaStudioUbah(lama.studio),
        jumlah: bacaJumlahUbah(lama.jumlah),
        member: bacaMemberUbah(lama.member)
    };

    // Jika tidak ada satu pun kolom yang berubah, tidak perlu menyimpan.
    if (perubahan.nama === lama.nama && perubahan.film === lama.film && perubahan.studio === lama.studio
        && perubahan.jumlah === lama.jumlah && perubahan.member === lama.member) {
        console.log("\n[INFO] Tidak ada perubahan data.");
        return;
    }

    if (ubahPemesanan(id, perubahan)) {
        console.log("\n[SUKSES] Data berhasil diubah. Total dihitung ulang.");
        const baru: Pemesanan | undefined = cariPemesananById(id);
        if (baru !== undefined) {
            tampilkanStruk(baru);
        }
    } else {
        console.log("[ERROR] Data gagal diubah.");
    }
}
// ----- 3G. Fitur DELETE -----

// Menghapus data berdasarkan ID dengan splice. true = berhasil, false = ID tidak ada.
function hapusPemesanan(id: number): boolean {
    const indeks: number = cariIndeksById(id);               // findIndex: posisi data
    if (indeks === -1) {
        return false;
    }
    daftarPemesanan.splice(indeks, 1);                       // splice: buang 1 elemen, sisanya otomatis rapat
    return true;
}

// Menu 5: minta ID, tampilkan data, minta konfirmasi Y/N, lalu hapus.
function prosesHapus(): void {
    console.log("\n--- HAPUS PEMESANAN ---");

    // Kasus tepi: tidak ada data yang bisa dihapus.
    if (daftarPemesanan.length === 0) {
        console.log("[INFO] Belum ada data pemesanan. Tidak ada yang bisa dihapus.");
        return;
    }

    const id: number = bacaAngka("Masukkan ID yang dihapus : ", "ID", 1, MAKSIMAL_ID);
    const p: Pemesanan | undefined = cariPemesananById(id);
    if (p === undefined) {                                   // pesan jika ID tidak ditemukan
        console.log("[ERROR] Pemesanan dengan ID " + id + " tidak ditemukan. Lihat daftar ID di menu 2.");
        return;
    }

    // Tampilkan data yang akan dihapus agar pengguna yakin.
    console.log("\nData yang akan dihapus:");
    tampilkanStruk(p);

    // Konfirmasi Y/N sebelum benar-benar menghapus.
    const yakin: boolean = bacaYaTidak("Yakin hapus data ini? (Y/N) : ");
    if (yakin) {
        if (hapusPemesanan(id)) {
            console.log("\n[SUKSES] Data ID " + id + " berhasil dihapus. Sisa data: " + daftarPemesanan.length + ".");
        } else {
            console.log("[ERROR] Data gagal dihapus.");
        }
    } else {
        console.log("\n[INFO] Penghapusan dibatalkan. Data tetap tersimpan.");
    }
}
// ----- 3H. Fitur SEARCH -----

// Memeriksa kata kunci pencarian: boleh kosong (artinya semua data), tetapi tidak terlalu panjang.
function validasiKataKunci(kataKunci: string): string {
    if (kataKunci.length > MAKSIMAL_KATA_KUNCI) {
        return "Kata kunci maksimal " + MAKSIMAL_KATA_KUNCI + " karakter.";
    }
    return "";
}

// Membaca kata kunci; Enter (kosong) = tidak memakai kata kunci.
function bacaKataKunci(): string {
    let teks: string = tanya("Kata kunci nama/film (Enter = semua) : ").trim();
    while (validasiKataKunci(teks) !== "") {
        console.log("[ERROR] " + validasiKataKunci(teks));
        teks = tanya("Kata kunci nama/film (Enter = semua) : ").trim();
    }
    return teks;
}

// Membaca filter studio memakai switch; hasilnya "Semua" atau nama studio.
function bacaFilterStudio(): string {
    let hasil: string = "";
    while (hasil === "") {                               // ulangi sampai pilihan valid
        console.log("Filter studio: 0. Semua  1. Reguler  2. Premium  3. VVIP");
        const pilihan: string = tanya("Pilihan studio (0-3, Enter = Semua) : ").trim();
        switch (pilihan) {
            case "": hasil = "Semua"; break;             // dilewati = semua studio
            case "0": hasil = "Semua"; break;
            case "1": hasil = "Reguler"; break;
            case "2": hasil = "Premium"; break;
            case "3": hasil = "VVIP"; break;
            default: console.log("[ERROR] Pilihan studio tidak valid. Masukkan 0, 1, 2, 3, atau kosongkan.");
        }
    }
    return hasil;
}

// Membaca filter status member memakai switch; hasilnya "Semua", "Member", atau "Non-member".
function bacaFilterMember(): string {
    let hasil: string = "";
    while (hasil === "") {
        console.log("Filter member: 0. Semua  1. Member  2. Non-member");
        const pilihan: string = tanya("Pilihan member (0-2, Enter = Semua) : ").trim();
        switch (pilihan) {
            case "": hasil = "Semua"; break;
            case "0": hasil = "Semua"; break;
            case "1": hasil = "Member"; break;
            case "2": hasil = "Non-member"; break;
            default: console.log("[ERROR] Pilihan member tidak valid. Masukkan 0, 1, 2, atau kosongkan.");
        }
    }
    return hasil;
}

// Mencari data dengan filter (array filter): kata kunci pada nama ATAU film (tidak sensitif
// huruf besar/kecil), ditambah filter studio dan filter status member.
function cariPemesanan(kataKunci: string, studio: string, filterMember: string): Pemesanan[] {
    const kunci: string = kataKunci.toLowerCase();       // samakan ke huruf kecil agar case-insensitive
    return daftarPemesanan.filter((p) => {
        // Kata kunci kosong = cocok semua; selain itu cari di nama atau judul film.
        const cocokKata: boolean = kunci === "" || p.nama.toLowerCase().includes(kunci) || p.film.toLowerCase().includes(kunci);
        // Filter studio: "Semua" = tidak dibatasi.
        const cocokStudio: boolean = studio === "Semua" || p.studio === studio;
        // Filter member: "Semua" = tidak dibatasi; "Member"/"Non-member" mengikuti status data.
        const cocokMember: boolean = filterMember === "Semua"
            || (filterMember === "Member" && p.member)
            || (filterMember === "Non-member" && !p.member);
        return cocokKata && cocokStudio && cocokMember;  // data harus lolos ketiga syarat
    });
}

// Menu 6: minta kata kunci dan filter, lalu tampilkan jumlah dan tabel hasil.
function prosesCari(): void {
    console.log("\n--- CARI PEMESANAN ---");

    // Kasus tepi: tidak ada data yang bisa dicari.
    if (daftarPemesanan.length === 0) {
        console.log("[INFO] Belum ada data pemesanan. Silakan tambah data lewat menu 1.");
        return;
    }

    // Baca kriteria pencarian.
    const kataKunci: string = bacaKataKunci();
    const studio: string = bacaFilterStudio();
    const filterMember: string = bacaFilterMember();

    // Jalankan pencarian lalu tampilkan kriteria yang dipakai.
    const hasil: Pemesanan[] = cariPemesanan(kataKunci, studio, filterMember);
    console.log("\nKriteria: kata kunci \"" + (kataKunci === "" ? "(semua)" : kataKunci) + "\" | studio: " + studio + " | member: " + filterMember);

    // Tidak ada yang cocok -> pesan jelas.
    if (hasil.length === 0) {
        console.log("[INFO] Tidak ada data yang cocok dengan kriteria pencarian.");
        return;
    }

    // Ada hasil -> tampilkan jumlah hasil dan tabelnya.
    console.log("Ditemukan " + hasil.length + " data dari " + daftarPemesanan.length + " data.");
    tampilkanTabel(hasil);
}

// ---------------------------------------------------------------------
// BAGIAN 4: MENU UTAMA (LOOP)
// ---------------------------------------------------------------------

function main(): void {
    isiDataAwal();                                   // isi data awal sebelum menu tampil
    let berjalan: boolean = true;                    // penanda loop: true = lanjut

    // LOOP MENU (do...while): berulang sampai pengguna memilih 0.
    do {
        tampilkanMenu();
        const pilihan: string = tanya("Pilih menu (0-6): ").trim();

        // Memilih aksi sesuai pilihan.
        switch (pilihan) {
            case "1": prosesTambah(); break;
            case "2": prosesTampilSemua(); break;
            case "3": prosesDetail(); break;
            case "4": prosesUbah(); break;
            case "5": prosesHapus(); break;
            case "6": prosesCari(); break;
            case "0":
                berjalan = false;                    // hentikan loop
                console.log("Terima kasih, sampai jumpa!");
                break;
            default:
                // Input tidak valid (huruf, kosong, angka di luar 0-6) -> loop tetap jalan.
                console.log("[ERROR] Pilihan tidak valid. Masukkan angka 0 sampai 6.");
        }
    } while (berjalan);                              // ulangi selama belum keluar
}

// Menjalankan program dan menangani kesalahan tak terduga.
try {
    main();
} catch (e: unknown) {
    console.error("Terjadi kesalahan:", e);
}