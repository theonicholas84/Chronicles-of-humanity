# Chronicles of Humanity · v0.5.1 Edisi Atlas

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

1. Buat repositori GitHub. Unggah isi folder hasil ekstraksi sehingga package.json berada di root. Abaikan node_modules dan dist. Sertakan vercel.json, public, worker.txt, vite.config.js dan lockfile.
2. Di Vercel, pilih Add New Project, impor repositori dan pilih preset Vite. Gunakan root proyek, perintah build `npm run build`, output `dist` dan Node 24. Tidak perlu variabel lingkungan.
3. Deploy ke root domain HTTPS. Buka URL di Chrome Android saat online, tunggu halaman selesai dimuat, lalu pilih Instal aplikasi atau Tambahkan ke layar utama dari menu browser.

## Mulai bermain

- Pilih Ciptakan Dunia. Coba seed **Theo1**, Kepulauan, 5 kerajaan, batas Perunggu dan semua hukum aktif. Jalankan 20× hingga tahun 300. Buka Kronik dan periksa perebutan wilayah. Untuk mengulang sejarah, samakan seed, tipe, jumlah, hukum, batas dan intervensi. Nama dunia hanya label.
- Satu langkah simulasi sama dengan setahun. Angka kecepatan adalah target tahun per detik. Tab tersembunyi dan panel menghentikan waktu. Gunakan spasi atau tombol jeda. Geser, gulir, cubit, atau tekan +/− dan tombol pusatkan. Menu Peta menyediakan politik, bentang alam, perdagangan dan diplomasi.
- Ketuk wilayah atau pilih Kerajaan untuk melihat penguasa, pangan, era dan kronik setempat. Favor menambah panen 25% selama 25 langkah berikutnya. Penerima baru menggantikan penerima lama.
- Menu Dunia mengatur hukum dan batas riset. Menurunkan batas tidak menghapus teknologi. Gagal panen mengatur kejutan hasil panen. Kekurangan pangan karena jumlah warga tetap mungkin terjadi.
- Petani meningkatkan kapasitas panen, penjelajah lebih sering memperluas wilayah, cendekia lebih cepat meneliti. Panen dibatasi tenaga dan lahan. Ekspansi menghabiskan pangan dan konflik mengurangi populasi penyerang. Hanya perbatasan yang dapat direbut. Semua pusat permukiman tetap dan tiap negeri memiliki batas bawah 12 jiwa. Angka ini menjaga kelangsungan simulasi awal. Kerajaan baru dapat dibentuk sampai batas enam negeri.
- Kronik menyimpan 3.000 kejadian terbaru termasuk ringkasan tiap 25 tahun. Ekspansi damai dicatat setiap kelipatan 10 petak. Angka 1 dan 0 pada perubahan hukum berarti aktif dan nonaktif.

## V0.5 · Player & Creator

**Era awal** berlaku sama bagi seluruh bangsa dan kerajaan. Bawaan Zaman Batu. Pilih Perunggu, Besi, Klasik, Abad Pertengahan, Renaissance atau Industrial untuk memulai dengan teknologi sebelumnya. Tahun tetap 0. Batas era otomatis disesuaikan bila lebih rendah dari era awal. Preset Pulau damai, Zaman beku dan Dua benua klasik mengubah peta, jumlah, era, konflik dan perdagangan.

**Teknologi** membuka daftar penemuan lintas dunia. Buka tiap baris untuk melihat seluruh pemilik. Tanggal penemuan disimpan terpisah dari kronik. Teknologi yang sudah tersedia saat mulai, diwarisi lewat pemisahan atau berasal dari versi lama memiliki label tersendiri. Empat fondasi Zaman Batu terpisah dari 24 teknologi riset. Geser pohon mendatar atau gunakan roda mouse. Warna hijau menandai pengetahuan yang dikuasai. Garis penghubung menunjukkan dua prasyarat antarera.

**Lambang kerajaan** bisa diubah melalui profil. Pilih satu dari enam motif perisai asli. Warna mengikuti kerajaan. Replay memakai lambang saat ini.

**Peta → Provinsi** membagi wilayah menjadi daerah administratif menurut pusat permukiman terdekat. Ketuk wilayah untuk melihat luas, hasil pangan dasar, populasi, loyalitas dan proyek. Setiap negeri punya maksimal empat provinsi. Angka populasi provinsi dialokasikan dari total negara, bukan simulasi individu. Proyek berbiaya 30 koin per penggantian dan berdampak pada tingkat kerajaan.

**Mode** membuka pilihan mode.

- Pengamat membiarkan negeri berjalan otomatis. Favor dan pengaturan riset tetap tersedia.
- Penguasa menentukan prioritas pembangunan dan kebijakan fiskal melalui profil. Diplomasi serta ekspansi tetap berjalan otomatis.
- Pencipta bisa memicu gempa, menambah 50 warga, memerdekakan provinsi atau mendirikan negeri di lahan bebas. Gunakan empat kerajaan awal untuk menyisakan dua slot. Negeri bentukan baru di lahan kosong mulai dari Zaman Batu. Provinsi merdeka mewarisi teknologi negara asal.

Saat konflik aktif, loyalitas provinsi nonibu kota yang turun sampai 15 dapat memicu pemberontakan. Pemisahan memerlukan minimal 12 warga dan slot kosong. Bila gagal, kerusuhan mengurangi stok pangan. Dua belas tahun kas kosong dan stabilitas paling tinggi 25 dapat menyebabkan negeri menjadi vasal negara lebih kuat. Vasal membayar upeti dan berhenti berekspansi sampai stabilitas mencapai 75 dan kas 70. Keruntuhan tidak menghapus negeri dari peta.

Pada jalur perdagangan aktif, warga dapat meninggalkan negeri yang mengalami krisis untuk menuju mitra yang aman. Komposisi kelompok disimpan sebagai proporsi nasional. Asimilasi berkala dan perpindahan penduduk memengaruhi kontribusi riset budaya. Ini model agregat sederhana.

## The Living Atlas

### Dua pohon teknologi

Buka **Kerajaan → nama negeri → Pohon teknologi**. Pilih tab **Kerajaan** atau **Bangsa / etnis**. Ketuk simpul untuk membaca efek dan prasyarat. Prioritas mengarahkan urutan riset. Pilihan otomatis mengikuti kebutuhan masyarakat atau karakter kerajaan. Setiap era memerlukan dua simpul era sebelumnya pada pohon yang sama. Keempat cabang memiliki enam tingkat dari Perunggu sampai Industrial. Zaman Batu adalah dasar.

| Lingkup | Cabang | Manfaat per tingkat |
|---|---|---|
| Bangsa | Budidaya | +4% kapasitas dasar pangan |
| Bangsa | Kerajinan | +6% kecepatan riset kerajaan |
| Kerajaan | Administrasi | +5% dasar pajak |
| Kerajaan | Prasarana | +5 petak jangkauan dagang berdasarkan mitra paling maju |

Bangsa diwakili oleh budaya dominan yang dipelajari dan dapat berubah. Semua kelompok memakai aturan yang sama. Satu budaya memiliki satu pohon bersama, termasuk prioritasnya. Populasi gabungan dan perdagangan lintas budaya mempercepat kemajuan. Bila tidak ada negeri yang memakai budaya itu, pengetahuannya tersimpan dan risetnya berhenti. Kerajaan yang berganti budaya mendapat akses ke pengetahuan budaya baru dan tetap memiliki semua prasarana serta administrasinya. Perdagangan dengan negeri lebih maju menambah 15% pada faktor laju riset negara.

Era kerajaan dihitung dari rata-rata kemajuan dua cabangnya. Batas era pada menu Dunia mengikat kedua pohon tanpa mencabut hasil riset lama.

### Peta dan arsip

- **Ciptakan Dunia** menyediakan kuas terrain dan radius pada preview. Usap untuk menggambar dan gunakan Urungkan untuk membatalkan hingga 12 sapuan. Wilayah awal dilindungi. Ganti seed, tipe atau jumlah negeri untuk membuat ulang peta. Simpan JSON untuk mereplikasi peta yang diedit.
- **Peta → Atlas waktu** menampilkan wilayah, populasi, era, budaya serta permukiman pada awal rekaman dan setiap 10 tahun. Slider hanya untuk melihat. Arsip mempertahankan rekaman awal dan 120 rekaman berkala terbaru. Sebelum tahun kelipatan 10 berikutnya, ujung kanan juga menampilkan keadaan terkini.
- **Peta → Ensiklopedia** menautkan kerajaan, kota, budaya, agama, wangsa dan biografi. Data kelompok mengikuti identitas dominan kerajaan. Lapisan baru menunjukkan budaya, kepercayaan, populasi, kas serta dua jenis teknologi. Populasi dan kas memakai total kerajaan.
- technology.js mengelola riset dan kompresi wilayah. atlas-ui.js menyediakan panel arsip dan editor.js menyediakan kuas peta.

| Pohon bangsa | Peta sejarah |
|---|---|
| ![Teknologi](docs/technology.png) | ![Atlas](docs/replay.png) |

## Age of Dynasties

Pilih Kerajaan → nama kerajaan → Wangsa untuk melihat garis takhta. Pilih satu generasi untuk biografi, hubungan orang tua dan penerus. Catatan dimulai dari penguasa saat dunia dibuat atau dimigrasikan.

- Pengayom menambah satu poin stabilitas per tahun, Pemikir menambah laju riset 20%, Penakluk meningkatkan peluang ekspansi 25%, Diplomat menambah kepercayaan saat perdagangan.
- Pernikahan politik dengan anggota wangsa mitra menambah 12 kepercayaan. Silsilah berfokus pada satu pewaris utama. Suksesi yang diperebutkan mengurangi stabilitas dan bisa mengakhiri wangsa. Matikan Perebutan takhta untuk mempertahankan wangsa melalui pewaris atau kerabat.
- Setiap akumulasi 400 pangan impor dari satu mitra dapat mengubah kepercayaan agama lalu budaya negeri pembeli. Warna atap lokal mengikuti budaya. Lihat komposisi kelompok di panel Provinsi.
- Untuk melihat permukiman, pilih Kota & ekonomi lalu ketuk namanya. Setiap tambahan 22 penduduk lokal membuka satu tempat bangunan, dari satu hingga 32, tergantung daratan yang tersedia. Saat kota baru berdiri, pembagian penduduk bisa mengecilkan ibu kota. Pasar, lumbung, balai, kincir, menara dan bengkel adalah visual. Bengkel baru tampak mulai era Besi jika kotanya cukup besar.
- landscape.js menangani tekstur pesisir dan relief, towns.js menggambar kota saat zoom dekat, dynasty.js mengatur silsilah dan pengaruh budaya.

### Karth pada seed Theo1 di versi 0.3

Dua tangkapan game dengan zoom yang sama. Angka di atas kota menunjukkan penduduk lokal.

| Tahun 0 | Tahun 300 |
|---|---|
| ![Karth awal](docs/start.png) | ![Karth berkembang](docs/end.png) |

## Living Kingdoms

- Pilih Kerajaan, lalu Kota & ekonomi. Ketuk nama permukiman untuk mengarahkan kamera. Negara berkembang sampai empat permukiman termasuk ibu kota. Setiap pendirian memerlukan minimal 240 penduduk dan 22 petak per permukiman yang sudah ada, stabilitas 55, lokasi yang cukup jauh, 55 koin dan 80 pangan. Penduduk dibagi secara agregat dengan bobot ibu kota dua kali kota lain. Desa menjadi kota saat mencapai 140 jiwa dan metropolis pada 450 jiwa.
- Kas awal 35 koin. Pajak berasal dari estimasi kegiatan produktif berdasarkan penduduk, kapasitas lahan, teknologi dan stabilitas. Belanja meliputi perawatan wilayah dan pembangunan. Krisis pangan serta kas kosong menurunkan stabilitas. Di bawah 40, ekspansi terhenti.
- Saudagar dapat berdagang lebih jauh dan menjual lebih banyak cadangan. Perdagangan otomatis mengirim lima pangan per koin dari penjual surplus ke pembeli dengan cadangan kurang dari 35% kebutuhan setahun. Hukum perdagangan bisa dimatikan di Dunia. Teknologi memperluas jangkauan.
- Diplomasi & perdagangan menampilkan skor kepercayaan dari −100 sampai 100. Jual beli menambah kepercayaan. Aliansi 30 tahun mensyaratkan kepercayaan 55, kontak dagang baru-baru ini dan stabilitas minimal 50 di kedua negeri. Setiap sekutu menambah bobot pertahanan 25%. Hanya tetangga dengan hubungan negatif yang boleh diserang. Selesai serangan berlaku gencatan 12 tahun.
- Garis perdagangan dan penghubung antarkota adalah visualisasi hubungan langsung. Belum ada simulasi lintasan jalan, kapal, pasar multi-komoditas atau populasi mandiri per kota.

## Save dan PWA

Save lokal V0.1 hingga V0.4 yang dibuka disalin ke slot V0.5. Untuk pindah domain, ekspor JSON dari game lama dan impor melalui Koleksi Dunia. Tahun, kronik, wilayah dan populasi dipertahankan. Ekonomi dan hubungan lama V0.2 dipertahankan. Pengujian migrasi menggunakan dunia V0.1 hingga V0.4 tahun 300 yang dilanjutkan sampai tahun 301.


V0.4 mempertahankan arsip dan kedua pohon tanpa mengarang tanggal penemuan lama. Untuk V0.1 hingga V0.3, tingkat teknologi lama menjadi nilai awal kedua cabang kerajaan. Pengetahuan budaya dimulai dari nol. Atlas mulai merekam pada tahun migrasi.

Save versi 5 memakai localStorage per browser dan domain. Simpan otomatis saat mulai, setiap 25 tahun, saat tab disembunyikan dan saat kembali ke menu. Muat Dunia Terakhir memilih slot yang paling baru dibuat. Pilih slot lain lewat Koleksi Dunia. Impor JSON membuat slot baru. Gunakan satu tab untuk tiap dunia. Jika penyimpanan penuh, ekspor dari menu Dunia. Cadangkan sebelum membersihkan data browser, pindah domain, atau mengganti versi. Tidak ada sinkronisasi cloud.

Build produksi membuat sw.js yang menyimpan halaman, ikon dan aset build. Setelah kunjungan online pertama, buka ulang dari root tanpa parameter untuk bermain offline. Tutup semua tab game dan buka kembali saat online untuk mengaktifkan pembaruan yang sudah diunduh. Pergantian cache tidak menghapus localStorage. Versi save asing ditolak.

## Pengujian

23 tes Node mencakup lima dunia 300 tahun, dua uji 1.000 tahun, reproduksi seed, kesinambungan setelah serialisasi tahun 147, batas teknologi, Favor, validasi dan pemeriksaan populasi. Hasil 300 tahun dengan batas Perunggu, hukum mati untuk Theo0 dan aktif untuk lainnya

| Seed | Peta | Negeri | Jiwa | Catatan | Perebutan berhasil |
|---|---|---:|---:|---:|---:|
| Theo0 | Pangaea | 4 | 3944 | 292 | 0 |
| Theo1 | Kepulauan | 5 | 5672 | 492 | 8 |
| Theo2 | Dua Benua | 6 | 7172 | 564 | 1 |
| Theo3 | Sungai Besar | 4 | 5180 | 281 | 0 |
| Theo4 | Acak | 5 | 6356 | 371 | 0 |

Theo1 menghasilkan 18 permukiman, 19.140 pangan diperdagangkan dan 34 pembentukan aliansi termasuk perjanjian ulang. Tes tambahan memeriksa neraca kas tahunan, jumlah penduduk kota, konservasi transaksi, masa aliansi serta migrasi.

Chromium headless dengan server statis lokal, desktop 1260×780 dan emulasi sentuh 390×844 serta 844×390. Alur meliputi pembuatan, 20×, tombol zoom dan pusatkan, Favor, Kronik, simpan, muat dan reload offline. Belum diuji pada perangkat fisik, instalasi Android, pinch dua jari, transfer berkas JSON melalui dialog browser, Safari, atau Vercel langsung. Hasil seed sampel tidak menjamin keseimbangan semua dunia.

## Struktur dan roadmap

generator.js menangani peta 96×96 dan angka acak deterministik. simulation.js menjalankan perubahan tahunan, ai.js mengevaluasi lahan, history.js mencatat kejadian, renderer.js menggambar peta, save.js menangani persistensi dan main.js menangani antarmuka serta waktu.

- **0.2 Living Kingdoms** — tersedia. kingdoms.js menangani perdagangan, kota dan diplomasi. routes.js menggambar jaringan pada peta.
- **0.3 Age of Dynasties** — tersedia. Keluarga, pewaris, budaya, kepercayaan, biografi.
- **0.4 The Living Atlas** — tersedia. Dua pohon teknologi, editor, replay, ensiklopedia, lapisan tambahan.
- **0.5 Player & Creator** — tersedia. Provinsi, lambang, pilihan era, daftar penemuan, Ruler, Creator, skenario dan penyempurnaan mobile.

V0.5 memakai bahasa Indonesia dan ukuran tetap. Tokoh warga bersifat visual. Pilihan iklim, pelabuhan dan kapal belum disertakan.

## Edisi Atlas 0.5.1

![Menu](docs/menu.png)
![Peta](docs/map.png)

Lambang di tepi layar membuka profil negeri. Teknologi dan Mode kini langsung tersedia di navigasi bawah. Format save tetap versi 5. Lihat docs/mobile.png untuk tampilan ponsel.

Perbarui seluruh isi proyek di cabang produksi, termasuk vercel.json dan worker.txt. Sesudah deployment berhasil, buka URL produksi saat online. Simpan permainan lalu tutup semua tab game dan buka ulang bila tulisan EDISI ATLAS / V0.5.1 belum muncul. Jangan hapus data situs. Ekspor JSON sebelum pindah domain karena penyimpanan lokal mengikuti domain.

Paket ini diuji di server statis lokal menggunakan Chromium, termasuk pergantian service worker dari 0.5 ke 0.5.1 dan pemuatan save lama saat offline.
