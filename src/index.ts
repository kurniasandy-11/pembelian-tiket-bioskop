// =====================================================================
// KERANGKA PROGRESS 2 - APLIKASI PEMESANAN TIKET BIOSKOP (UAS)
// Isi: tipe data, array, fungsi bertipe, fondasi materi UTS, dan menu (loop).
// Fitur CRUD + Search diisi pada Progress 3-6.
// =====================================================================

// Mengimpor modul readline-sync untuk membaca input terminal secara sinkron.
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

// Array penyimpanan data di memori (const: referensi tetap, isi boleh berubah).
const daftarPemesanan: Pemesanan[] = [];

// Penghitung ID berikutnya (let: nilainya terus bertambah).
let idBerikutnya: number = 1;

// Konstanta aturan diskon (const: nilai tetap).
const MINIMAL_DISKON: number = 50000;   // subtotal minimal agar member dapat diskon
const DISKON_MEMBER: number = 0.1;      // diskon dasar member 10%
const TAMBAHAN_GRUP: number = 0.05;     // tambahan diskon 5% untuk pemesanan grup (4 tiket atau lebih)

// Membungkus readlineSync.question agar tetap rapi saat dipanggil di setiap fitur.
function tanya(pertanyaan: string): string {
    return readlineSync.question(pertanyaan);
}

// ---------------------------------------------------------------------
// BAGIAN 2: FUNGSI BERTIPE (FONDASI MATERI UTS)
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

// Membuat ID baru yang unik (fungsi tanpa parameter).
function buatIdBaru(): number {
    const idBaru: number = idBerikutnya;
    idBerikutnya += 1;                               // compound +=
    return idBaru;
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

// ---------------------------------------------------------------------
// BAGIAN 3: KERANGKA CRUD + SEARCH
// ---------------------------------------------------------------------

function prosesTambah(): void { belumTersedia("Tambah (Create)", 3); }
function prosesTampilSemua(): void { belumTersedia("Lihat Semua (Read)", 4); }
function prosesDetail(): void { belumTersedia("Detail per ID (Read)", 4); }
function prosesUbah(): void { belumTersedia("Ubah (Update)", 5); }
function prosesHapus(): void { belumTersedia("Hapus (Delete)", 5); }
function prosesCari(): void { belumTersedia("Cari (Search)", 6); }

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
    } while (berjalan);                             // ulangi selama belum keluar
}

// Menjalankan program dan menangani error.
try {
    main();
} catch (e: unknown) {
    console.error("Terjadi kesalahan:", e);
}