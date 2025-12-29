const fs = require('fs');
const fibIteratif = require('./fibonacci_iteratif');
const fibRekursif = require('./fibonacci_rekursif');

const daftar_n = [1, 5, 10, 15, 20, 25, 30, 35, 40, 42, 45];
const hasil = [];

console.log("---------------------------------------------------------");
console.log("HASIL EKSPERIMEN RUNNING TIME FIBONACCI (ms)");
console.log("---------------------------------------------------------");
console.log("n     | Iteratif (O(n)) | Rekursif (O(2^n))");
console.log("---------------------------------------------------------");

daftar_n.forEach(n => {
    const awal_iter = process.hrtime.bigint();
    fibIteratif(n);
    const akhir_iter = process.hrtime.bigint();
    const waktu_iter = Number(akhir_iter - awal_iter) / 1_000_000;

    const awal_rek = process.hrtime.bigint();
    fibRekursif(n);
    const akhir_rek = process.hrtime.bigint();
    const waktu_rek = Number(akhir_rek - awal_rek) / 1_000_000;

    console.log(`${n.toString().padEnd(5)} | ${waktu_iter.toFixed(5).padEnd(15)} | ${waktu_rek.toFixed(5)}`);
    
    hasil.push({ n, waktu_iter, waktu_rek });
});

const konten_csv = "n,iteratif_ms,rekursif_ms\n" + hasil.map(d => `${d.n},${d.waktu_iter},${d.waktu_rek}`).join("\n");
fs.writeFileSync('hasil_benchmark.csv', konten_csv);

console.log("---------------------------------------------------------");
console.log("Data berhasil disimpan ke 'hasil_benchmark.csv'");
console.log("Gunakan file CSV ini untuk membuat grafik di Excel.")