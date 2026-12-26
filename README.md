# Chronicles of Humanity · v0.1 Birth of Civilizations

Sandbox pengamatan sejarah dengan Canvas 2D dan JavaScript ES Modules. Aset peta dan panorama digambar secara prosedural. Tidak ada CDN atau akun.

## Menjalankan

Ekstrak ZIP dan buka terminal di folder yang memuat package.json. Gunakan Node.js 22.12+ atau Node 24 dengan npm. Instalasi awal memerlukan internet.

```sh
npm install
npm run dev
```

Buka URL lokal yang dicetak Vite. Jangan membuka index.html langsung. Untuk pengujian dan pratinjau produksi jalankan

```sh
npm test
npm run build
npx vite preview
```

## GitHub dan Vercel

1. Buat repositori GitHub. Unggah isi folder hasil ekstraksi sehingga package.json berada di root. Abaikan node_modules dan dist. Sertakan public, worker.txt, vite.config.js dan lockfile.
2. Di Vercel, pilih Add New Project, impor repositori dan pilih preset Vite. Gunakan root proyek, perintah build `npm run build`, output `dist` dan Node 24. Tidak perlu variabel lingkungan.
3. Deploy ke root domain HTTPS. Buka URL di Chrome Android saat online, tunggu halaman selesai dimuat, lalu pilih Instal aplikasi atau Tambahkan ke layar utama dari menu browser.

## Mulai bermain

- Pilih Ciptakan Dunia. Coba seed **Theo1**, Kepulauan, 5 kerajaan, batas Perunggu dan semua hukum aktif. Jalankan 20× hingga tahun 300. Buka Kronik dan periksa perebutan wilayah. Untuk mengulang sejarah, samakan seed, tipe, jumlah, hukum, batas dan intervensi. Nama dunia hanya label.
- Satu langkah simulasi sama dengan setahun. Angka kecepatan adalah target tahun per detik. Tab tersembunyi dan panel menghentikan waktu. Gunakan spasi atau tombol jeda. Geser, gulir, cubit, atau tekan +/− dan tombol pusatkan. Peta berganti antara politik dan terrain.
- Ketuk wilayah atau pilih Kerajaan untuk melihat penguasa, pangan, era dan kronik setempat. Favor menambah panen 25% selama 25 langkah berikutnya. Penerima baru menggantikan penerima lama.
- Menu Dunia mengatur hukum dan batas riset. Menurunkan batas tidak menghapus teknologi. Gagal panen mengatur kejutan hasil panen. Kekurangan pangan karena jumlah warga tetap mungkin terjadi.
- Petani meningkatkan kapasitas panen, penjelajah lebih sering memperluas wilayah, cendekia lebih cepat meneliti. Panen dibatasi tenaga dan lahan. Ekspansi menghabiskan pangan dan konflik mengurangi populasi penyerang. Hanya perbatasan yang dapat direbut. Ibu kota tetap dan tiap negeri memiliki batas bawah 12 jiwa. Angka ini menjaga kelangsungan simulasi awal. Belum ada kepunahan atau kelahiran kerajaan baru setelah pembuatan dunia.
- Kronik menyimpan 3.000 kejadian terbaru termasuk ringkasan tiap 25 tahun. Ekspansi damai dicatat setiap kelipatan 10 petak. Angka 1 dan 0 pada perubahan hukum berarti aktif dan nonaktif.

## Save dan PWA

Save versi 1 memakai localStorage per browser dan domain. Simpan otomatis saat mulai, setiap 25 tahun, saat tab disembunyikan dan saat kembali ke menu. Muat Dunia Terakhir memilih slot yang paling baru dibuat. Pilih slot lain lewat Koleksi Dunia. Impor JSON membuat slot baru. Gunakan satu tab untuk tiap dunia. Jika penyimpanan penuh, ekspor dari menu Dunia. Cadangkan sebelum membersihkan data browser, pindah domain, atau mengganti versi. Tidak ada sinkronisasi cloud.

Build produksi membuat sw.js yang menyimpan halaman, ikon dan aset build. Setelah kunjungan online pertama, buka ulang dari root tanpa parameter untuk bermain offline. Tutup semua tab game dan buka kembali saat online untuk mengaktifkan pembaruan yang sudah diunduh. Pergantian cache tidak menghapus localStorage. Versi save asing ditolak.

## Pengujian

Delapan tes Node mencakup lima dunia 300 tahun, satu uji 1.000 tahun, reproduksi seed, kesinambungan setelah serialisasi tahun 147, batas teknologi, Favor, validasi dan pemeriksaan populasi. Hasil 300 tahun dengan batas Perunggu, hukum mati untuk Theo0 dan aktif untuk lainnya

| Seed | Peta | Negeri | Jiwa | Catatan | Perebutan berhasil |
|---|---|---:|---:|---:|---:|
| Theo0 | Pangaea | 4 | 4864 | 148 | 0 |
| Theo1 | Kepulauan | 5 | 4580 | 194 | 14 |
| Theo2 | Dua Benua | 6 | 6737 | 217 | 7 |
| Theo3 | Sungai Besar | 4 | 4909 | 132 | 0 |
| Theo4 | Acak | 5 | 5409 | 175 | 2 |

Chromium headless dengan server statis lokal, desktop 1260×780 dan emulasi sentuh 390×844 serta 844×390. Alur meliputi pembuatan, 20×, tombol zoom dan pusatkan, Favor, Kronik, simpan, muat dan reload offline. Belum diuji pada perangkat fisik, instalasi Android, pinch dua jari, transfer berkas JSON melalui dialog browser, Safari, atau Vercel langsung. Hasil seed sampel tidak menjamin keseimbangan semua dunia.

## Struktur dan roadmap

generator.js menangani peta 96×96 dan angka acak deterministik. simulation.js menjalankan perubahan tahunan, ai.js mengevaluasi lahan, history.js mencatat kejadian, renderer.js menggambar peta, save.js menangani persistensi dan main.js menangani antarmuka serta waktu.

- **0.2 Living Kingdoms** — kota, ekonomi, perdagangan dan diplomasi.
- **0.3 Age of Dynasties** — keluarga, pewaris, budaya, kepercayaan, biografi.
- **0.4 The Living Atlas** — editor, replay, ensiklopedia, lapisan tambahan.
- **0.5 Player & Creator** — Ruler, Creator, skenario dan penyempurnaan mobile.

V0.1 memakai bahasa Indonesia, ukuran tetap dan mode pengamat dengan Favor. Tokoh warga bersifat visual. Migrasi, pilihan iklim, editor khusus, pelabuhan, kapal dan sistem dinasti belum disertakan.
