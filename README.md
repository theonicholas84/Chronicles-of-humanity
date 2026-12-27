# Chronicles of Humanity v0.23 — First Fires

Ekstrak ZIP lalu buka Mainkan.html di Chrome atau Edge modern untuk bermain offline. Untuk Vercel, gunakan folder berisi package.json dan index.html sebagai root proyek Vite. Cadangkan permainan lama dengan ekspor JSON sebelum pindah versi. Buat dunia baru untuk mencoba awal perkemahan.

## Memulai dunia

- Mulai dengan satu kerajaan dan 32 warga atau pilih hingga delapan kerajaan. Tenda berkembang saat usia permukiman mencapai 10 tahun atau penduduk mencapai 50 orang.
- Pilih area bermain 48 × 48, 72 × 72 atau 96 × 96. Mesin tetap memakai kisi 96 × 96 dengan laut di luar area aktif. Pilihan baru mencakup Atol, Fjord, Laut Tengah dan Tiga Pulau.
- Di Dunia, atur agresivitas dan perantauan. Saat perantauan aktif, rombongan bisa mendirikan kerajaan baru dengan membawa 24 warga dan 18 pangan dari negeri asal jika syarat terpenuhi.
- Buka Negeri untuk detail kerajaan dan Kronik untuk riwayat. Di Peta, pilih Tebang pohon lalu ketuk pohon untuk memperoleh 5 kayu. Pohon bisa tumbuh lagi setelah 6 tahun jika lahannya belum dipakai kota. Pembangunan di hutan membuka lahan secara permanen dan menghasilkan 3 kayu.
- Lihat Riset untuk memeriksa 173 teknologi dalam satu pohon. Tujuh pencapaian baru mengikuti proyek permukiman. Bangunan produksi berganti sesuai perkembangan zaman.

## Riwayat versi

# Chronicles of Humanity v0.22 — Living Cities

Ekstrak ZIP, lalu buka Mainkan.html di Chrome atau Edge modern. Versi mandiri ini bisa dimainkan tanpa server. Untuk Vercel, pakai isi ZIP sebagai root proyek Vite. Ekspor simpanan lama ke JSON sebelum pindah versi.

## Melihat perubahan

- Klik wilayah, buka Negeri, lalu tekan Kota di bawah panorama. Panah kiri dan kanan menampilkan tujuh gaya arsitektur tanpa mengubah tahun simulasi atau membuka riset. Tanda centang menandai zaman aktif. Galeri adalah ilustrasi kota, bukan salinan tata letak peta.
- Pilih Lihat ibu kota untuk mendekat. Rumah berganti gaya sesuai zaman, dari pondok jerami hingga bangunan industri berasap. Istana mengikuti riset Sensus di ibu kota. Perisai anyam membuka barak di petak bangunan kedua dan Segel resmi membuka patung di petak ketiga. Bangunan tampil otomatis jika kota memiliki ruang. Ketiga penanda ini bersifat visual.
- Gunakan tombol mata untuk menyembunyikan panel dan label peta. Tekan lagi untuk kembali. Perbesar peta pada lapisan politik, bentang alam atau provinsi untuk melihat riak air, ikan, burung, bunga dan serangga. Mode gerak terbatas membekukan animasi dekoratif yang baru.
- Buka galeri untuk melihat 14 ikon komoditas. Ikon terkait juga muncul di gudang, panel peleburan, tabel ekonomi provinsi dan kargo.
- Pohon riset tetap memakai 166 simpul dari v0.21. Tidak ada perubahan aturan penelitian.
- Pengembang dapat menjalankan node --test dan python standalone.py untuk memperbarui versi HTML setelah mengedit sumber.

## Arsip perubahan sebelumnya

# Chronicles of Humanity v0.21 — Tides of Knowledge

Ekstrak lalu buka Mainkan.html di browser modern. Untuk Vercel, gunakan seluruh sumber di root repositori dan preset Vite. File index.html adalah titik masuk Vite. Cadangkan simpanan lama dengan ekspor JSON sebelum berganti versi.

## Teknologi dunia

Semua 166 simpul berada di satu bidang sepanjang tujuh zaman. Geser bidang dengan mouse atau sentuhan, pilih zaman dan jalur, atau cari nama teknologi. Tekan Enter untuk hasil berikutnya. Tombol 75% memperluas bidang pandang. Hijau berarti dikuasai, kuning berarti tersedia, biru kelabu berarti terkunci. Ketuk sebuah simpul lalu ketuk nama syaratnya untuk berpindah langsung. Fokus jalur memberi prioritas pada riset sesuai aturan kelompoknya, tanpa menghapus kemajuan lain. Fokus etnis dipakai bersama oleh negeri dengan etnis yang sama.

## Pelabuhan dan kapal

Pilih negeri → Ekonomi → Pelabuhan & kapal. Pelabuhan pesisir memerlukan 45 penduduk, 10 kayu, 5 batu dan setidaknya 22 koin. Pilih Otomatis, Prioritas laut atau Tahan ekspansi. Armada ditingkatkan bersama setelah dermaga memenuhi syarat. Pembangunan dan peningkatan memakai stok nyata. Setiap peningkatan berikutnya menunggu empat tahun.

| Tingkat prasarana | Pelabuhan | Kapal | Petak per tahun | Muatan dasar per kapal | Jangkauan dasar |
|---|---|---|---:|---:|---:|
| 0 | Dermaga kayu | Perahu dayung | 24 | 8 | 110 |
| 1 | Pelabuhan batu | Kapal layar | 30 | 11 | 136 |
| 3 | Galangan niaga | Galiung | 38 | 15 | 175 |
| 5 | Terminal samudra | Kapal uap | 50 | 21 | 220 |

Perdagangan antarkerajaan tetap memerlukan Jejak kafilah dan hubungan yang memungkinkan perdagangan. Kecepatan mengikuti armada yang lebih lambat dan kapasitas dasar mengikuti total muatan yang lebih kecil. Lima pangan menggunakan satu muatan. Riset dan perjanjian dapat menambah kapasitas. Kapal di sini adalah armada dagang.

## Peta dan keputusan AI

Dekatkan kamera ke kota untuk melihat gerak bangunan. Kehadiran bangunan sipil tergantung jumlah bidang kota serta penemuan proyek pangan, metalurgi, kesehatan, keuangan, logistik dan pendidikan. Peta menggunakan variasi warna, garis pesisir dan letak vegetasi yang konsisten untuk dunia yang sama.

Strategi aktif tercantum di Ekonomi. AI menilai cadangan pangan, ancaman perang, tren saldo tiga tahun, stabilitas dan peluang laut. Strategi ikut menentukan arah riset, anggaran, kebijakan serta penilaian petak perluasan. Pilihan fokus manual tetap diprioritaskan.

Untuk mencoba perdagangan lanjut, pilih Kepulauan dengan era awal Renaissance dan batas Industrial. Simpanan v0.20 memulai pelabuhan lama pada tingkat dasar.

## Arsip versi sebelumnya

# Chronicles of Humanity · v0.20 — Councils & Commerce

Ekstrak ZIP dan buka Mainkan.html di browser modern. Untuk Vercel, gunakan seluruh sumber proyek di root repositori dan pilih Vite. Mainkan.html merupakan salinan mandiri, sedangkan index.html memuat modul sumber.

## Mulai bermain

1. Ketuk negeri, lalu pilih tombol kas di samping penguasa. Lihat sifat, anggaran, dan riwayat kas hingga 12 tahun. Pilih batang untuk membuka rincian tahun itu. Saldo mencakup emas, impor, ekspor, pajak, serta biaya riset dan bantuan.
2. Buka Teknologi dunia. Pilih kerajaan dan zaman, lalu ketuk Fokus jalur. Enam proyek per zaman terbuka bertahap. Setiap jalur memerlukan proyek sebelumnya dan zaman yang sesuai. Fokus dapat diganti tanpa menghapus progres. Negara yang tidak mendapat arahan menentukan fokus otomatis sesuai kebutuhan dan watak penguasa.
3. Coba mode Tanpa biaya, Otomatis, atau Investasi. Riset tetap berjalan tanpa dana, lebih cepat jika kas mencukupi. Amati perbedaan antara penguasa Hemat, Perintis, Pedagang, Agraris, Industrialis dan Dermawan.
4. Jalan yang sudah selesai memungkinkan bantuan pangan dari surplus kota lain. Biaya angkut satu koin per sepuluh pangan, dibulatkan ke atas. Dekatkan kamera untuk melihat gerobak mineral, asap tungku, dan bendera. Kilatan di ibu kota menandai keberhasilan proyek.
5. Simpanan v0.19 memulai proyek baru dari nol dan mengisi laporan setelah tahun berikutnya. Ekspor JSON sebelum berpindah versi.

## Catatan versi lama

# Chronicles of Humanity · v0.19 — Forges & Seasons

Ekstrak lalu buka Mainkan.html di Chrome atau Edge modern. File tersebut adalah salinan mandiri untuk bermain. Gunakan index.html dan sumber JS untuk pengembangan Vite atau Vercel. Ekspor simpanan ke JSON sebelum pindah browser atau versi.

- Klik petak kerajaan pada skala mana pun. Buka Hidup untuk mengecek kebutuhan provinsi, stok, prioritas peleburan kerajaan, dan panen manual. Gunakan zoom dekat agar satwa dan pohon terlihat. Berburu memberi 8 pangan dan menebang memberi 5 kayu.
- Tambang aktif otomatis. Titik jingga menandai tembaga, putih timah, abu kebiruan besi, dan kuning emas. Jalan yang selesai memindahkan persediaan antara ibu kota dan provinsi. Jalan biasa mengangkut 3 unit per tahun, jalan batu 6, saat salju 1. Barang dagang dan besi olahan masuk pasar lama.
- Hujan menaikkan panen ladang 12%, salju menurunkannya 16%. Cuaca seragam di seluruh dunia. Indeks hidup memengaruhi pertumbuhan penduduk.
- Riset memuat 28 tonggak otomatis mengikuti tingkat empat jalur yang sudah ada. Pilih simpul untuk melihat manfaat. Pohon utama dan Terapan tetap bisa dibuka dari sana.
- Jeda, 1×, 3× dan 10×. Pada 1× satu tahun berjalan sekitar dua detik. Keterangan versi terdahulu di bawah adalah arsip.

# Chronicles of Humanity · V0.18 — Banners & Bastions

Ekstrak isi arsip ke root repositori GitHub. Jalankan `npm install`, lalu `npm run dev`. Jalankan `npm test` untuk tes otomatis dan `npm run build` untuk produksi. Di Vercel impor repositori dengan preset Vite dan direktori keluaran `dist`.

## Mulai cepat

- Impor `examples/Garrison.json`, pilih Namar, lalu **Lihat medan perang**. Jalankan waktu pada 1×. Saat damai, prajurit berpatroli di jalan atau dekat ibu kota. Saat perang, rombongan bergerak menuju front selama dua tahun pertama jika ada jalur darat tersambung. Jumlah sprite dibatasi untuk HP. Hasil perang dihitung per kerajaan, bukan per sprite.
- Ketuk kerajaan, buka panel dengan menarik gagang ke atas, pilih **💰 Ekonomi → 📦 Gudang kerajaan**. Tiga kebijakan menargetkan pengisian 25%, 65% dan 100%. Menurunkan target menghentikan setoran setelah target tercapai. Stok lama dilepas sesuai kebutuhan. Gudang menyalurkan cadangan ke kota yang kekurangan, lalu menyimpan surplus setiap tahun. Transfer gudang bersifat administratif tanpa kargo tersendiri. Δ menunjukkan perubahan bersih terakhir.
- **Ekonomi → Riset terapan** memuat 24 teknologi di samping 72 teknologi dasar. Pilih cabang untuk memprioritaskan riset otomatis. Ketuk tombol prasyarat pada kartu untuk menemukan teknologi dasar kerajaan atau etnis. Tingkat sebelumnya dan batas era tetap berlaku. Save lama memulai cabang baru dari nol. Dunia baru yang dimulai pada era lanjut sudah menguasai tingkat awal sesuai era.
- Empat jenis bangunan punya enam tingkat visual. Bangunan muncul saat kota memiliki petak yang cukup. Pertahanan dan taktik masing-masing memberi 4,5% per tingkat saat bertahan atau menyerang. Pemanah membuka animasi panah dan artileri membuka proyektil berat. Riset pergudangan menambah kapasitas. Industri menambah kapasitas bengkel dan membuka penempaan senjata di tingkat ketiga. Satu senjata memakai satu besi, satu papan dan satu alat. Pasokan penuh memberi bonus tempur 18% dan berkurang saat dipakai.

## Verifikasi

77 tes lulus. Simulasi `node balance.mjs` untuk lima seed berjalan hingga 1.000 tahun dengan pemeriksaan save pada tahun 300 dan 1.000. Alur gudang, prioritas, prasyarat dan fokus perang diuji di Chromium desktop 1280×800 serta emulasi sentuh 390×844 dan 844×390. Perangkat fisik, pemasangan PWA dan deployment langsung belum diuji.

## Arsip versi terdahulu

# Chronicles of Humanity · V0.17 The Living World

Ekstrak ZIP ke root repositori, unggah ke GitHub, preset Vite di Vercel, build `npm run build`, output `dist`. Save V0.16 dan contoh lama tetap memakai schema 7; sistem baru memiliki nilai awal kompatibel.

## Ekonomi & kota
- Jejak kafilah (prasarana 0,3) membuka perdagangan luar negeri jika kedua kerajaan menguasainya. Mata uang & peta bidang (administrasi 1,6) membuka harga pasar variabel jika dimiliki keduanya. Sebelumnya nilai tercatat menggunakan unit akuntansi lama, bukan mekanisme barter fisik. Harga 1–6 sesuai stok relatif terhadap kebutuhan; pangan dihargai per 5 unit.
- Spesialisasi otomatis: pertanian (+8% kapasitas pekerja panen), industri (+2 kapasitas bengkel), perdagangan (+20% kapasitas ekspor), pemerintahan (ibu kota administratif). Visual distrik memakai bangunan representatif.
- Desa (<140), kota kecil (140–299), kota besar (300–649), metropolis (650+). Kepadatan bangunan menyesuaikan tahap. Hunian dibangun otomatis memakai papan, batu dan kas, kemakmuran dipengaruhi pangan, hunian dan barang dagang. Migrasi internal terjadi dari kemakmuran rendah ke tinggi jika hunian tersedia, tanpa mengubah total populasi nasional.
- Jalan batu terbuka setelah teknologi Jalan batu, konsumsi batu dan kas, meningkatkan kapasitas distribusi internal menjadi 64 dari 48. Warna jalan berubah. Karavan dan kapal tetap memakai pengiriman fisik dari versi sebelumnya.
- Kartu kerajaan dan provinsi menampilkan ekonomi, spesialisasi, hunian, kemakmuran dan harga indikatif. Perbaikan bug tab ringkasan provinsi.

## UI V17
- Panel kerajaan dan provinsi mengikuti lebar konsisten; tab tidak lagi mewarisi posisi toolbar peta. Tombol ringkas dua kolom dan jarak seragam. Menu Kelola dikelompokkan menurut wilayah/ekonomi dan negara/dunia. Tampilan ringkas HP menampilkan penduduk, tentara dan kas, tanpa panel kosong ketika tab lain diperkecil. Tampilan browser belum diverifikasi langsung; kontrol provinsi diuji dengan DOM/canvas tiruan.

## Tentara
- Tentara aktif, cadangan potensial (maks. 6% warga) dan total tenaga potensial (16%) pada inspector. Jumlah aktif memengaruhi produksi pangan dan hasil pertempuran, diperbarui otomatis dari populasi, alat, pangan dan kas. Biaya serta konsumsi pangan tahunan. Unit pertempuran menampilkan jumlah tentara negeri, bukan unit individu atau pasukan terpisah. Cadangan merupakan potensi, bukan pasukan permanen atau tambahan populasi.

## Ekspansi
| Teknologi | Kapasitas |
|---|---:|
| Kesukuan | 1 |
| Aksara awal | 2 |
| Arsip wilayah | 3 |
| Kode hukum | 4 |
| Kas negara | 6 |
| Akuntansi | 8 |
| Biro statistik | 12 |

Syarat tambahan: stabilitas >=65%, minimal 25 tahun setelah kota terakhir, kas 80 + 12 × jumlah kota saat ini, populasi 300n + 45n², luas 30n + 2n², cadangan pangan dan bahan. Jarak minimum 6 petak antar pusat kota baru. Kota lama tidak dihapus ketika kapasitasnya melampaui riset; penggabungan negeri tetap memiliki batas teknis 12 dan bukan pendirian provinsi otomatis. 

## Arsip versi sebelumnya

# Chronicles of Humanity · V0.16 Lords & Dynasties

Ekstrak ZIP ke root repositori, unggah ke GitHub, Vercel preset Vite, build `npm run build`, output `dist`. Save V0.15 kompatibel.

## Inspector dan kota
- Klik negeri: **Negeri, Masyarakat, Ekonomi, Diplomasi, Sejarah**. Kelima tab tetap hidup saat waktu berjalan; grafik dipilih satu per satu. Daftar provinsi dan mitra memakai halaman kecil. Klik potret untuk Masyarakat. Zoom dekat memberi bingkai pixel, HP menggunakan panel geser yang ringkas.
- Klik provinsi saat zoom jauh/lapisan Provinsi: empat tab Ringkasan, Penguasa, Ekonomi, Bangunan; fungsi lama tetap dapat diakses. Warna provinsi tetap sama dengan kerajaan.
- Bangunan pinggir tidak tumbuh pada petak yang bersentuhan dengan provinsi milik negeri lain atau provinsi satu negeri yang berbeda. Ini menyisakan buffer pedesaan di kedua sisi batas, kecuali pusat kota lama yang dipertahankan. Tidak mengubah data pemilikan petak.

## Diplomasi & wangsa
- Hubungan wangsa memberi +15 pada skor penerimaan proposal. Skor juga dipengaruhi reputasi negeri. Pakta nonagresi 20 tahun memblokir deklarasi konflik, aliansi 30 tahun, perjanjian dagang 15 tahun memberi kapasitas ekspor +25%. Perjanjian dagang dengan negara lebih maju dapat mempercepat riset sampai +15%. Membatalkan pakta sebelum waktunya mengurangi reputasi 12 dan kepercayaan 15. NPC menilai pakta tiap lima tahun. Pada mode Pencipta atau Penguasa, pilih mitra lewat tab Diplomasi, lihat alasan penerimaan dan usulkan/batalkan secara manual.
- Perundingan damai setelah minimal satu tahun konflik memberikan gencatan senjata 12 tahun dengan kompensasi maksimal lima koin. Persatuan sukarela membutuhkan hubungan wangsa, aliansi, kepercayaan tinggi dan kelayakan kota; memakai sistem integrasi yang sudah ada. Hubungan vasal tetap memakai upeti lama.
- Kerabat dinasti dapat menjadi kandidat penerus jika monarki/suku tidak memiliki pewaris dan kepercayaan antar kerajaan memadai; calon dari garis keluarga tercatat di kronik. Peta diplomasi dari profil menampilkan hubungan negeri tersebut.
- Gubernur provinsi memiliki potret, umur, wangsa, ambisi, kekayaan dan pendahulu. AI menunjuk pejabat setelah memiliki dua kota dan Aksara awal; pejabat setempat menerima gaji kecil, umur pensiun memulai penerus kerabat, ambisi tinggi mengurangi loyalitas saat negara tidak stabil. Penguasa langsung masih tersedia. Kerajaan yang runtuh menyisakan reruntuhan yang dapat didirikan lagi jika lahan layak; arsip reruntuhan terbatas 240.
- Batas sejarah 12 identitas negeri dan maksimal 8 kota per negeri tetap berlaku. Belum ada pernikahan antarindividu bebas, silsilah keluarga gubernur lengkap, atau kongres multilateral. Upacara serta objek visual sebagian tetap ilustratif.

## Arsip rilis sebelumnya

# Chronicles of Humanity · V0.15 Unified Realms

Ekstrak ZIP ke root repositori. Gunakan Vercel preset Vite, build `npm run build`, output `dist`.

- Pada zoom jauh dan lapisan Provinsi, **warna isian sama persis dengan kerajaan**; garis internal tipis putus-putus memisahkan provinsi. Batas kerajaan tetap memakai warna kerajaan. Ibu kota ditandai mahkota kecil dan lambang negeri.
- Kapasitas pendirian provinsi mengikuti riset Administrasi (1–8): Token tanah liat, Aksara awal, Segel resmi, Arsip wilayah, Kode hukum, Kas negara dan Akuntansi. Syarat penduduk, luas, bahan, pangan, stabilitas, serta jarak kota tetap berlaku. Wilayah gabungan yang sudah melampaui kapasitas tidak dihapus; pendirian baru perlu meneliti kapasitas tambahan. Batas teknis delapan kota per negeri tetap berlaku.
- Kartu provinsi menunjukkan kapasitas dan syarat ekspansi; ibu kota ditandai secara eksplisit. Permukiman baru menampilkan animasi lokasi pembangunan selama tiga tahun (visual saja).
- Save V0.14 tetap kompatibel. Fitur lain tetap memakai sistem V0.14.

## Arsip rilis sebelumnya

# Chronicles of Humanity · V0.14 Cities & Provinces

Ekstrak ZIP dan unggah isinya ke root repositori GitHub. Di Vercel pilih Vite, build `npm run build` dan output `dist`. Untuk lokal jalankan `npm install`, `npm run dev`, dan `npm test`. Simulasi lima dunia tersedia lewat `node balance.mjs`.

## Jelajahi Yara

Impor `examples/Cities.json` lewat Koleksi dunia. Di tahun 260, Yara memiliki empat permukiman. Ketuk wilayah di peta politik saat zoom jauh untuk membuka kartu provinsi. Pilih **Amati kota** dan ikuti warga menyusuri jalan. Saat zoom dekat, ketuk wilayah untuk membuka negeri atau gunakan lambang di layar. Lapisan Provinsi tetap membuka provinsi pada semua tingkat zoom. Jalankan `node cities.mjs` untuk membuat ulang contoh.

![Yara](docs/city14.png)

Permukiman meluas mengikuti lahan darat terhubung dalam provinsi. Pasar muncul pada 120 warga atau setelah proyek niaga. Setiap simpul teknologi memiliki pratinjau bangunan. Saat lahan terbatas, kota memprioritaskan sebagian visual riset terbaru. Bangunan visual dan warga yang berjalan mewakili aktivitas kota secara agregat.

Pada kartu provinsi, buka **Penguasa** untuk memilih takhta, tetua (+1 loyalitas tiap tahun), atau saudagar (+8% dasar pajak dan −1 loyalitas). Penunjukan ini tersedia sebagai intervensi di semua mode. Tetua dan saudagar adalah pejabat lokal dengan nama tetap, tanpa silsilah sendiri.

## Syarat pertumbuhan

| Permukiman | Warga negeri | Petak negeri |
|---|---:|---:|
| Kedua | 215 | 25 |
| Ketiga | 505 | 50 |
| Keempat | 865 | 78 |

AI mengevaluasi lokasi setiap empat tahun, paling cepat 16 tahun setelah pendirian terakhir. Lokasi harus berjarak minimal 4,5 petak dari semua pusat kota dan memiliki dua tetangga milik negeri. Kesuburan dan pantai ikut menentukan pilihan. Syarat lain mencakup stabilitas 55, kas 70, pangan 80 ditambah cadangan 12% populasi, empat papan dan dua alat di satu bengkel. Biaya aktual 55 koin dan 80 pangan serta bahan tersebut. Hingga 95 orang berpindah dari kota terpadat.

Konfederasi membutuhkan Aksara awal, monarki membutuhkan Arsip wilayah, republik dagang membutuhkan Arsip wilayah dan Jembatan, dewan provinsi membutuhkan Arsip wilayah dan Ukuran baku. Riset membuka pilihan. Kondisi politik dan ekonomi tetap menentukan reformasi. Pemerintahan yang sudah ada di save lama dipertahankan hingga reformasi berikutnya.

Notifikasi otomatis memprioritaskan perang, teknologi dan kota baru. Kronik tetap menyimpan peristiwa lainnya. Pantauan negeri dan pesan konfirmasi tindakan tetap berlaku.

## Verifikasi

59 tes otomatis, lima seed hingga tahun 1.000, delapan contoh save dan build produksi. Uji Chromium 1280×800, 390×844 dan 844×390 meliputi pemilihan wilayah, penunjukan pejabat, fokus kota, kontrol waktu dan pohon teknologi. Android fisik dan deploy Vercel belum diuji. Catatan versi sebelumnya merupakan arsip.

## Arsip Chronicles of Humanity · V0.13 Crowns & Caravans

Ekstrak ZIP. Jalankan `npm install`, lalu `npm run dev` untuk membuka permainan lokal. Gunakan `npm test` dan `npm run build` untuk verifikasi. Unggah isi folder ke GitHub dan impor repositori di Vercel dengan preset Vite, perintah build `npm run build` dan output `dist`.

## Mulai dari kota klasik

Pilih Koleksi dunia → Impor JSON → `examples/Caravans.json`. Tekan II. Pada tahun 42 ada sembilan pengiriman aktif termasuk satu lewat laut. Pilih Kerajaan → Pasar dunia untuk melihat asal, tujuan, isi dan tahun tiba. Lihat jalur di peta dan lanjutkan pada 1×. Gunakan `node caravans.mjs` untuk membuat ulang contoh.

![Profil kerajaan](docs/v13-home1280.png)

- Delapan ikon dari kiri membuka Dunia, Kerajaan, Budaya, Favor, Kronik, Pengaturan, Lapisan peta dan Teknologi.
- Pada HP portrait ketuk negeri lalu tarik pegangan emas atau ketuk untuk memperluas. Di landscape panel samping tetap tersedia. Ketuk potret untuk membuka penguasa dan wangsa. Wajah kecil menandai sifat yang mengubah serangan, pertahanan, biaya benteng, sikap terhadap konflik atau kebutuhan bekal. Pengaruh persisnya tertulis di samping ikon.
- Kronik bisa disaring menurut kategori dan dicari berdasarkan tahun atau nama yang tercatat. Ketuk lambang untuk melihat profil atau arsip.
- Pilih Yara → Pusatkan lalu perbesar peta untuk melihat kuil. Coba Orvak untuk gereja. Buka Pasokan & fauna untuk melihat perburuan, ternak dan hasil pangan.

| Panel awal | Setelah ditarik |
|---|---|
| ![](docs/v13-home390.png) | ![](docs/v13-large390.png) |

## Aturan simulasi

Setiap pengiriman keluar dari stok saat berangkat. Ekspor dibayar saat keberangkatan. Muatan menempati kapasitas hingga tiba, minimal satu tahun. Kecepatan darat 10 petak per tahun, distribusi internal dengan sambungan jalan 18, laut 24. Kapasitas dasar ekspor darat lima muatan, laut delapan per kapal sesuai armada kedua pelabuhan. Satu muatan memuat lima pangan atau satu barang lain. Distribusi lokal memperhitungkan kebutuhan dan pesanan dalam perjalanan. Rute dihitung di awal. Jika kota berpindah tangan, penerima adalah pemilik baru. Jika kota hilang, kiriman kembali ke asal pada jadwal tiba. Jika keduanya hilang, muatan hilang. Belum ada pembajakan atau pengalihan rute di tengah perjalanan.

Hutan dan padang menentukan daya dukung satwa tiap provinsi. AI berburu lebih banyak ketika persediaan dan panen rendah. Teknologi Peternakan membuka domestikasi. Jumlah ternak dibatasi pakan, pekerja dan habitat. Hasil perburuan, pemotongan serta produksi ternak masuk stok pangan. Angka merupakan kawanan gabungan. Sprite mewakili populasi secara visual.

Teknologi menampilkan satu tahap per layar dengan 12 simpul per tahap. Pilih negeri untuk melihat prasyaratnya sendiri. Sudut pandang dunia merangkum seluruh penemuan. Untuk naik era, dua cabang kerajaan perlu selesai dan kedua cabang etnis harus mencapai era tujuan. Kegagalan riset dan batas dunia tetap berlaku. Awal era lanjutan memberikan pengetahuan pendahulu.

| Objek | Syarat |
|---|---|
| Patung | Segel resmi dan 70 warga |
| Kuil berkolom | Pilar batu dan 80 warga |
| Gereja | Syarat kuil, Kode hukum, dan tradisi kepercayaan dengan indeks ganjil |
| Tembok kota | Jembatan dan 100 warga |

Objek tampil saat zoom dekat. Bentuk tempat ibadah merupakan variasi visual berdasarkan identitas kepercayaan fiktif. Bonus pertahanan tetap mengikuti sistem benteng.

![Kota](docs/v13-town1280.png)
![Pohon teknologi](docs/v13-tech1280.png)
![Kronik](docs/v13-news1280.png)

## Verifikasi

54 tes Node berhasil. Lima seed diuji hingga 1.000 tahun lewat `node balance.mjs`. Dengan prasyarat tambahan, satu seed belum mencapai Perunggu pada tahun 300. Tes tetap memeriksa 300 tahun dan memberi waktu hingga tahun 500 untuk memeriksa tercapainya batas era. Tujuh contoh save dibaca, disimulasikan 12 tahun dan divalidasi kembali. Chromium diuji pada 1280×800, 390×844 dan 844×390. Belum ada pengujian pada perangkat Android fisik atau deploy Vercel.

Catatan rilis sebelumnya mengikuti di bawah. Aturan V0.13 di atas berlaku jika ada perbedaan.

## Arsip Chronicles of Humanity · V0.12 Living Realms

Ekstrak proyek dan jalankan `npm install`, lalu `npm run dev`. Untuk verifikasi jalankan `npm test`, `node balance.mjs` dan `npm run build`. Vercel menggunakan preset Vite dan direktori keluaran `dist`.

## Lihat perang dalam satu menit

Buka Koleksi dunia → Impor JSON → `examples/Siege.json`. Tekan II segera setelah peta muncul. Pilih Namar, gulir ke **Lihat medan perang · Orvak**. Kedua pasukan membawa warna negeri masing-masing. Simulasi menghitung hasil perang setelah tiga tahun jika konflik tidak berakhir lebih awal. Pada 20× pertempuran bisa lewat dalam sekejap. Gunakan 1× atau jeda. Jeda menghentikan tahun, animasi dekoratif tetap berjalan jika gerak diaktifkan.

![Panel Namar](docs/inspector12.png)
![Medan perang](docs/war12.png)

## Mengamati negeri

- Arahkan kursor ke wilayah untuk melihat lambang, nama, penguasa, dan populasi. Ketuk atau klik untuk membuka profil. Lapisan provinsi tetap membuka provinsi langsung.
- Negeri merangkum situasi terkini. **Pusatkan** membawa kamera ke ibu kota. **Ikuti** menandai satu negeri dan menyaring kabar otomatis serta Kronik. Pilih Semua peristiwa dunia untuk melihat riwayat global. Kamera tetap bebas digeser. Pantauan tersimpan di dunia dan berhenti saat negeri runtuh.
- Tekan potret atau **Takhta** untuk membuka profil penguasa, pasangan, pewaris, garis takhta, biografi dan wangsa. **Kelola** membuka tindakan serta panel rinci versi sebelumnya. Profil, peringkat, grafik dan perbandingan tetap berjalan mengikuti kecepatan waktu. Panel keputusan, arsip dan biografi lengkap menjeda simulasi.
- **Grafik** menampilkan populasi, kas, jumlah petak dan stabilitas dari rekaman tiap sepuluh tahun dan nilai sekarang. Sistem menyimpan rekaman awal dan 120 rekaman terbaru. Save sebelum V0.12 tidak memiliki data stabilitas historis. Pada save tersebut grafik stabilitas dimulai dari nilai saat ini dan bertambah pada dekade berikutnya.
- **Banding** menempatkan negeri pilihan di kiri dan pembanding di kanan. Pilih pembanding lain di bawah daftar. **Kerajaan → Peringkat dunia** mengurutkan negeri aktif menurut populasi, petak, pemasukan kotor tahunan (pajak dan ekspor), atau indeks kemajuan era.
- Perbesar peta untuk mengamati pusat permukiman. Dari Zaman Batu hingga Industrial efeknya berganti dari api unggun, bara tungku, palu tempa, kain awning, panji, kincir hingga asap cerobong. Animasi ini menggambarkan era. Pasukan menggambarkan konflik aktif dan tidak memiliki simulasi unit individu.

| Perbandingan | Grafik |
|---|---|
| ![](docs/compare12.png) | ![](docs/charts12.png) |

## Pengujian

49 tes Node, lima seed hingga tahun 1.000, serta interaksi Chromium 1280×800, 390×844 dan 844×390 dengan emulasi sentuh untuk dua layar kecil. Belum diuji di Android fisik atau Vercel. Untuk membuat ulang contoh perang jalankan `node siege.mjs`. Bagian versi sebelumnya di bawah merupakan catatan historis. Di versi ini mulailah dari Kelola untuk mengakses menu ekonomi lama.

## Arsip Chronicles of Humanity · V0.11

Jalankan `npm install`, lalu `npm run dev`. Untuk produksi jalankan `npm run build`. Di Vercel gunakan preset Vite dan direktori keluaran `dist`.

**Coba langsung** lewat Koleksi dunia → Impor JSON. Jeda dengan II.

- `examples/Industry.json` membawa kamu ke tahun 300. Pilih Kerajaan → Namar → Rantai pasok. Buka setiap kota untuk melihat prioritas, bahan terpakai dan pengiriman. Di profil, ketuk Kas → Alat → Papan untuk menelusuri istilah. Pada desktop arahkan penunjuk lalu klik untuk menyematkan penjelasan. Gunakan Kembali atau Esc.
- `examples/Councils.json` menampilkan tahun 1.000. Bandingkan profil negeri → Pemerintahan untuk melihat bobot reformasi dan keunggulan yang berlaku.
- Lima tombol utama menggantikan tujuh tombol. Pilihan mode ada di Dunia → Mode bermain. Berkah juga bisa diakses dari profil negeri.

| Penjelasan bertingkat | Produksi | Reformasi |
|---|---|---|
| ![](docs/guide11.png) | ![](docs/supply11.png) | ![](docs/gov11.png) |

## Pemerintahan dan perdagangan

Suku memperoleh tambahan kapasitas panen 8%. Konfederasi memperoleh tambahan distribusi 15% dan loyalitas +1. Monarki memperoleh pertahanan +10% dan pemulihan stabilitas +1 saat pangan cukup. Dewan provinsi memperoleh distribusi +30% dan loyalitas +1. Republik dagang memperoleh kapasitas ekspor +25% sebelum pembulatan dan peningkatan kepercayaan mitra lebih cepat.

Republik membutuhkan pelabuhan berkapal, stabilitas minimal 60 dan indeks ketergantungan ekspor minimal 16%. Setiap tahun, 6% bobot indeks berasal dari bagian ekspor dalam total ekspor, impor dan pajak. Pemerintahan terpusat dievaluasi setiap 20 tahun dengan masa minimum 60 tahun. Pesaing perlu unggul minimal 8 poin jika pemerintahan lama masih memenuhi syarat. Bobot yang terlihat saat ini belum tentu sama dengan bobot saat reformasi terakhir.

## Rantai pasok

Satu kayu menghasilkan dua papan. Satu papan dengan satu besi atau dua batu menjadi satu alat. Kebutuhan tahunan satu alat per 180 warga dibulatkan ke atas. Satu papan, satu alat dan satu garam menjadi barang dagang. Saat pangan sebelum konsumsi di bawah 115% kebutuhan, AI menunda produksi barang dagang. Kekurangan alat memangkas pertumbuhan dasar 20%. Pengali riset terkait alat berkisar 0,65–0,85. Kota baru membutuhkan tambahan empat papan dan dua alat di satu bengkel.

Distribusi dihitung per tahun melalui rute darat atau pelabuhan yang terhubung. Kota menerima hingga 16 muatan dasar, atau 48 jika ibu kota atau tersambung jalan. Satu muatan membawa lima pangan atau satu unit barang lain. Papan dan alat beredar di dalam negeri. Pasar luar negeri tetap memperdagangkan enam komoditas. Kendaraan di peta merupakan ilustrasi. Simpanan lama membentuk data bengkel setelah langkah tahunan pertama.

## Verifikasi

Jalankan `npm test` dan `node balance.mjs`. Lima seed Theo0–Theo4 dengan batas Industri menghasilkan 29 republik dari 33 negeri aktif pada tahun 1.000 di V0.10 dan 6 dari 33 di V0.11. Rata-rata nilai tech 24 negeri awal pada tahun 300 turun dari 1,58 menjadi 1,31. Sampel ini mengukur perubahan pada skenario yang sama, tanpa kuota untuk tiap bentuk pemerintahan. Catatan versi lama di bawah mendokumentasikan perilaku saat dirilis.

## Arsip Chronicles of Humanity · V0.10 Tribes & Trails

**Lihat jalan dalam satu menit.** Buka Koleksi dunia → Impor JSON → `examples/Trails.json`. Jeda di tahun 254. Pilih Kerajaan → Namar → Jalan → Ikuti jalur. Tiga rute yang selesai pada tahun 253 menghubungkan Namar dengan Teluk Namar, Bukit Namar dan Sari Namar. Perbesar untuk melihat gerobak, warga dan fauna.

![Jalan antarprovinsi](docs/roads.png)

| Profil negeri | Pembangunan | Riset terpadu |
|---|---|---|
| ![Profil](docs/nation.png) | ![Proyek](docs/works.png) | ![Teknologi](docs/research.png) |

## Dari suku ke negara

Dunia baru Zaman Batu dimulai sebagai suku dengan suksesi keluarga. Dua permukiman atau 300 warga dan stabilitas minimal 45 memicu konfederasi suku. Dewan memilih penerus dan memberi tambahan satu poin loyalitas provinsi per tahun. Pemerintahan selanjutnya memerlukan paling sedikit 400 penduduk, stabilitas 55, Arsip wilayah milik kerajaan dan Seleksi benih milik etnis. Perdagangan, pelabuhan dan jumlah kota menentukan bentuk pemerintahan. Jika memilih era awal Perunggu, negeri dimulai sebagai konfederasi. Besi atau lebih tinggi dimulai dengan monarki. Dunia tersimpan mempertahankan pemerintahan yang sudah ada.

## Membangun jalan

1. Gunakan Dunia → Mode bermain → pilih negeri. Buka profil → Jalan → kota tujuan. Dalam mode Pengamat, AI memeriksa proyek setiap lima tahun jika kas melebihi 50 koin.
2. Teliti Jalan tanah pada Prasarana kerajaan dan Cor perunggu pada Kerajinan etnis. Jalan memerlukan sedikitnya dua kota dan jalur daratan di dalam wilayah sendiri.
3. Siapkan empat kayu di ibu kota dan 12 koin ditambah dua koin per langkah. Tekan Bangun jalan lalu Ikuti jalur. Pekerjaan berlangsung tiga tahun. Pajak dasar kota tujuan naik 10% setelah jalur selesai. Batas penerimaan kas masih berlaku.
4. Jalur berpusat pada ibu kota dan putus jika koridornya kehilangan wilayah. Pekerja dan gerobak menggambarkan status jalan secara visual. Setiap gerobak tidak memiliki inventaris sendiri. Atlas waktu merekam jalur mulai V0.10. Save lama tidak memiliki rekaman jalan.

## Peta dan teknologi

Pohon yang sama dapat dibuka melalui menu Teknologi atau profil kerajaan. Gunakan pemilih negeri untuk membandingkan progres dua kelompok berisi masing-masing 36 simpul. Mayoritas fasilitas memerlukan kombinasi pengetahuan etnis dan teknologi negara. Prioritas riset etnis berlaku untuk semua negeri dengan etnis dominan tersebut.

Ada 17 jenis bangunan dan fasilitas khas, termasuk balai adat, bengkel perunggu, kandang, rumah kurir, pemandian, kincir air, menara jam, percetakan dan stasiun. Panel provinsi menampilkan daftar fasilitas berdasarkan populasi dan syarat teknologi. Ruang peta membatasi jumlah yang digambar. Fasilitas ini menjadi penanda visual perkembangan. Proyek provinsi, benteng, pelabuhan dan jalan memiliki dampak simulasi tersendiri.

Rusa, domba dan burung kini ditemani kuda, sapi, rubah, kelinci, kambing gunung, unta dan ikan. Fauna bersifat visual dan dibatasi hingga 48 sprite di layar.

Uji V0.10 mencakup lima dunia hingga tahun 1.000, pengujian otomatis Node dan Chromium lokal pada 1260×780, 390×844 dan 844×390. Pengujian UI menggunakan salinan dunia dengan satu jalan dikosongkan dan bahan disediakan untuk menguji tombol pembangunan, animasi, penyelesaian, riset dan muat ulang offline. Belum diuji di Android fisik atau Vercel.

## Contoh lain dari V0.9


**Mulai dari konflik nyata dalam simulasi.** Di Koleksi dunia pilih Impor JSON dan buka `examples/Frontier.json`. Jeda segera di tahun 125. Namar sedang menyerang Orvak untuk merebut lahan subur di (33, 62). Periksa **Kerajaan → Perang dunia**. Jika bekal cukup, pertempuran diputuskan tahun 128.

| Potret | Kota | Provinsi |
|---|---|---|
| ![Penguasa](docs/ruler.png) | ![Kota](docs/city9.png) | ![Provinsi](docs/province9.png) |

## Perang dan casus belli

Buka Dunia → Mode bermain → pilih negeri, lalu Perang & benteng. Dalam mode Penguasa, AI menyerahkan keputusan menyerang dan membangun benteng kepadamu. Pilih Nyatakan perang pada klaim yang tersedia. Pengamat dapat memeriksa alasan dan riwayat. AI menilai kemungkinan menyerang setiap lima tahun.

- Sasaran harus berupa petak perbatasan selain pusat kota. Empat alasan yang sah adalah merebut kembali petak terakhir yang hilang dalam 60 tahun, mengambil ladang subur saat stok pangan di bawah setengah populasi, hutan saat kayu di bawah 10 atau tambang saat besi di bawah 6.
- Konflik harus aktif. Penyerang bukan vasal, punya minimal 80 warga, stabilitas 40, 12 koin dan stok pangan 8% populasi. Kedua pihak harus bebas dari perang lain, aliansi bersama dan gencatan senjata.
- Kampanye berjalan tiga tahun. Setiap tahun penyerang membelanjakan 4 koin dan pangan sebesar 3% penduduk, kehilangan sekitar 1,2% warga dan 2 stabilitas. Perdagangan bilateral dijeda. Kekurangan bekal, perubahan sasaran atau pencabutan hukum perang bisa mengakhiri kampanye lebih awal.
- Kekuatan memperhitungkan penduduk, teknologi, sifat pemimpin, aliansi bertahan dan benteng provinsi. Kemenangan memindahkan satu petak. Setelah perang ada masa damai 12 tahun. Garis merah di peta menandai sasaran. Belum ada unit tentara individual, pengepungan bertahap atau pendudukan ibu kota.

## Teknologi dan benteng

Enam teknologi pertahanan terbuka otomatis saat Administrasi, Prasarana dan Kerajinan etnis sama-sama selesai di era terkait. Lihat syarat melalui Perang & benteng atau simpul akhir kedua cabang di Teknologi dunia. Ini enam hasil gabungan dari 72 simpul riset. Bangunan fisik memerlukan kas negara dan bahan lokal. Penguasa membangun di panel provinsi, sedangkan AI mengecek stok dan kas setiap lima tahun. Peningkatan harus berurutan.

| Era | Bangunan | Koin | Kayu | Batu | Besi | Bonus total |
|---|---|---:|---:|---:|---:|---:|
| Perunggu | Palisade | 20 | 8 | 0 | 0 | 18% |
| Besi | Menara kayu | 25 | 8 | 0 | 0 | 36% |
| Klasik | Tembok batu | 30 | 4 | 8 | 0 | 54% |
| Abad Pertengahan | Benteng berlapis | 35 | 4 | 8 | 0 | 72% |
| Renaissance | Bastion | 40 | 4 | 8 | 4 | 90% |
| Industrial | Benteng baja | 45 | 4 | 8 | 4 | 108% |

## Pemimpin dan peta

Di Editor dunia → Tokoh, ubah sifat strategis di samping kepribadian. Ahli siasat memberi bonus serangan 15%, Penjaga batas memberi bonus bertahan 15%, Insinyur menghemat koin pembangunan benteng 25% dengan pembulatan ke atas, Pendamai hanya memulai perang pemulihan wilayah saat dikendalikan AI, dan Logistik mengurangi biaya pangan kampanye separuh.

Ketuk pusat permukiman untuk panorama provinsi, lalu Lihat kota untuk pemandangan kota. Arsitektur, populasi, warna atap, pelabuhan dan benteng mengikuti kondisi setempat. Panorama adalah ilustrasi prosedural. Perbesar peta untuk melihat rusa di hutan, domba di padang dan burung di atas air. Hewan bergerak sebagai unsur visual tanpa simulasi ekosistem.

![Peta dekat](docs/map9.png)

Save V0.8 dapat dibuka. Benteng dan kampanye lama mulai kosong. Pada Chromium lokal ukuran 1260×780, 390×844 dan 844×390 telah diuji tampilan profil, biografi, kota, provinsi, teknologi, pembangunan palisade dan deklarasi perang. Uji tombol memakai salinan lokal contoh dengan kondisi awal yang disesuaikan. Belum diuji pada Android fisik atau Vercel.


## Teknologi dunia

Buka **Teknologi** di navigasi bawah. Pilih **Seluruh dunia** untuk membandingkan sejarah penemuan, atau pilih sebuah negara untuk melihat progres pemerintah dan bangsa dominannya. Cari nama teknologi, pilih era atau geser pohon. Ketuk simpul untuk melihat efek, pemilik, tanggal, prasyarat dan teknologi lanjutan. Lihat juga [tampilan HP](docs/tree-mobile.png).

![Pohon teknologi](docs/world-tree.png)

Terdapat 72 penemuan dalam enam era setelah Zaman Batu. Empat cabang masing-masing berisi 18 simpul. Hijau berarti dikuasai, biru berarti dapat diteliti oleh negeri terpilih. Tiap tahap memberi efek saat progres cabang mencapai 30%, 60% dan 100%. Contohnya, pengolahan lahan, irigasi alur dan seleksi benih memberi tambahan kapasitas pangan berturut-turut 1%, 1% dan 2%. Uji kegagalan berlaku pada tonggak 100%. Kedua cabang pada pohon yang sama harus mencapai tonggak era sebelum melanjutkan. Tombol prioritas berlaku untuk satu cabang. Prioritas budaya dibagi semua negeri yang memakai budaya itu.

Format save tetap versi 7 dengan catatan tambahan opsional. Pada save V0.7, penemuan antara yang sudah dilewati mengikuti progres lama dan diberi label warisan bila tanggalnya tidak diketahui. Catatan pertama hanya menghitung tanggal yang tersedia. Contoh tahun 300 berasal dari V0.7. Buat dunia baru untuk melihat tanggal lengkap.

## Hapus dunia

Dari menu utama pilih **Koleksi dunia → Hapus**. Periksa nama, tahun dan ID slot, kemudian pilih **Batal** atau **Hapus permanen**. Hanya slot yang dipilih di browser dan domain ini yang dihapus. Slot yang berubah sejak koleksi dibuka harus diperiksa ulang. Tutup tab lain untuk mencegah penyimpanan ulang otomatis. Cadangkan melalui **Dunia → Ekspor JSON** sebelumnya bila perlu.


**Langsung coba tahun 300** lewat Koleksi Dunia → Impor JSON → `examples/Theo1-300.json`. Gunakan jeda untuk memeriksa keadaan awal contoh. Di Kepulauan ini, Tirun sudah bergabung dengan Karth. Tujuh negara aktif mengelola 25 kota, 20 pelabuhan dan 44 kapal.

| Pasar dunia | Gudang provinsi | Arsip negara |
|---|---|---|
| ![Pasar](docs/market.png) | ![Gudang](docs/local.png) | ![Arsip](docs/archive.png) |

## Cara membaca dunia

- **Kerajaan → Pasar dunia** memperlihatkan transaksi tahun berjalan. Pilih kota untuk memeriksa keenam stok, produksi bruto sebelum konsumsi dan perdagangan, pemasukan lokal, pengeluaran, defisit, pelabuhan dan kapal. Kas kerajaan juga mencakup belanja nasional dan transfer wilayah.
- **Peta → Perdagangan** menandai perjalanan darat dengan garis emas putus dan pelayaran dengan garis biru. Kapal di jalur menunjukkan pengiriman tahunan. Perjalanan tidak dihitung per hari. Rute mencari sambungan medan, tanpa izin transit atau blokade negara ketiga.
- **Peta → Ensiklopedia → Negara terdahulu** memuat tahun berdiri dan berakhir, sebab, penduduk dan kas terakhir, kota, pemimpin dan kronik. Nama lama dalam catatan mengikuti waktu peristiwa.
- **Kerajaan → nama negeri → Teknologi** menampilkan kegagalan dan masa tunggu pada pohon kerajaan serta bangsa. Setiap era menambah beban riset. Peluang dasar gagal 16%, bertambah 4 poin persentase per tingkat. Krisis dan instabilitas meningkatkan risiko kerajaan, perguruan menguranginya. Uji gagal menyisakan 65% progres tahap tersebut. Riset pada pohon itu bisa dilanjutkan enam tahun kemudian.
- Pilih 4–8 kerajaan awal. Setiap 100 tahun komunitas baru dapat muncul di dataran bebas yang jauh dari kota lain. Batas 12 identitas sepanjang sejarah termasuk negara yang sudah berakhir. Enam kelompok budaya dapat dipakai bersama. Negara terakhir dilindungi.
- Monarki, republik dagang dan dewan provinsi memiliki perbedaan dalam suksesi, kepercayaan dagang atau loyalitas. Evaluasi pemerintahan berlangsung tiap 20 tahun. Mitra aliansi yang sangat dipercaya dengan perdagangan aktif, ketimpangan populasi dan kedekatan budaya atau hubungan vasal bisa bersatu. Penduduk, wilayah, kota dan kas berpindah ke negara penerus.
- Krisis dengan stabilitas ≤25 dan kas di bawah 8, atau populasi ≤18, menambah tekanan satu poin per tahun. Pemulihan menurunkannya dua poin. Pada 14 poin negara runtuh, wilayah bebas dan 40% penduduk mengungsi ke negeri berstok pangan terbesar. Sisanya keluar dari simulasi.


Sandbox pengamatan sejarah dengan Canvas 2D dan JavaScript ES Modules. Aset peta dan panorama digambar secara prosedural. Tidak ada CDN atau akun.

## Editor dunia

Untuk membuat dunia sendiri, buka **Ciptakan dunia → Mulai & edit tahun 0**. Game dijeda di tahun nol. Tekan 1× setelah selesai. Di tengah permainan, ketuk ikon pensil di samping kontrol zoom, buka **Dunia → Editor dunia**, atau pilih kerajaan lalu **Edit kerajaan & identitas**.

![Editor dunia](docs/editor.png)

Pilih kerajaan pada daftar kanan atas. Geser tab secara horizontal di HP. Anda dapat berpindah kerajaan dan tab sebelum menyimpan. **Simpan perubahan** menerapkan satu kumpulan perubahan ke slot saat ini. **Batal** atau Escape membuang draf. Untuk mempertahankan versi sebelumnya, gunakan Dunia → Ekspor JSON terlebih dahulu.

| Tab | Pengaturan |
|---|---|
| Negeri | Nama dunia, nama kerajaan, warna peta, perisai, watak AI, etnis dominan dan kepercayaan |
| Provinsi | Nama provinsi dan kota secara terpisah, loyalitas dan proyek |
| Etnis & iman | Nama enam kelompok, agama, warna atap, komposisi penduduk per kerajaan |
| Wangsa | Nama dua belas wangsa dalam satu dunia |
| Tokoh | Pilih generasi, ubah nama penguasa, wangsa, kepribadian, pasangan dan pewaris yang ada |
| Ekonomi | Populasi, stok pangan, kas dan stabilitas |
| Diplomasi | Kepercayaan dua arah dari −100 sampai 100. Perjanjian tetap mengikuti jangka waktunya |
| Riset | Atur kedua cabang kerajaan atau budaya ke tingkat era pilihan hingga batas dunia. Menurunkan era menghapus kemajuan di atasnya |

**Contoh** — ubah nama dunia menjadi Nusantara dan kerajaan menjadi Toba Raya. Di Provinsi, beri nama Toba dan ibu kota Balige. Ganti nama etnis pertama menjadi Batak Toba dan wangsa pertama menjadi Silitonga. Klik Simpan perubahan.

| Editor HP | Hasil di peta |
|---|---|
| ![Editor](docs/editor-mobile.png) | ![Balige](docs/balige.png) |

- Nama etnis, kepercayaan dan wangsa berlaku bagi semua pemakainya di dunia tersebut. Mengganti etnis dominan lewat Negeri hanya memengaruhi kerajaan terpilih dan mengalihkan akses riset budayanya. Bobot penduduk terpisah dari identitas dominan. Masukkan bobot 3 dan 1 dengan sisanya 0 untuk pembagian 75% dan 25%.
- Nama baru dibatasi 36 karakter. Hindari duplikasi nama kerajaan atau kelompok sejenis. Enam slot kelompok dan dua belas wangsa tetap. Anda dapat menamai ulang tokoh yang telah tercatat, tanpa mengubah urutan suksesi atau tanggal peristiwa. Jika pewaris sudah naik takhta, ganti namanya pada generasi yang bersangkutan.
- Riwayat sebelum penggantian nama tetap menggunakan nama pada saat kejadian. Editor menambah catatan dan memperbarui rekaman tahun berjalan. Bila ada beberapa edit dalam satu tahun, replay memakai keadaan terakhir tahun itu. Rekaman lama sebelum V0.6 memakai identitas yang tersedia saat migrasi.
- Dermaga mengikuti pelabuhan yang dibangun. Kapal memerlukan kayu, kas serta pemeliharaan.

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
- Petani meningkatkan kapasitas panen, penjelajah lebih sering memperluas wilayah, cendekia lebih cepat meneliti. Panen dibatasi tenaga dan lahan. Ekspansi menghabiskan pangan dan konflik mengurangi populasi penyerang. Hanya perbatasan yang dapat direbut. Pusat kota terlindung dari perebutan petak biasa.
- Kronik menyimpan 3.000 kejadian terbaru termasuk ringkasan tiap 25 tahun. Ekspansi damai dicatat setiap kelipatan 10 petak. Angka 1 dan 0 pada perubahan hukum berarti aktif dan nonaktif.

## V0.5 · Player & Creator

**Era awal** berlaku sama bagi seluruh bangsa dan kerajaan. Bawaan Zaman Batu. Pilih Perunggu, Besi, Klasik, Abad Pertengahan, Renaissance atau Industrial untuk memulai dengan teknologi sebelumnya. Tahun tetap 0. Batas era otomatis disesuaikan bila lebih rendah dari era awal. Preset Pulau damai, Zaman beku dan Dua benua klasik mengubah peta, jumlah, era, konflik dan perdagangan.

**Teknologi** membuka pohon lengkap. Profil menampilkan dua meter riset dan membuka pohon yang sama.

**Lambang kerajaan** bisa diubah melalui profil. Pilih satu dari enam motif perisai asli. Warna mengikuti kerajaan. Replay memakai lambang saat ini.

**Peta → Provinsi** membagi wilayah menjadi daerah administratif menurut pusat permukiman terdekat. Ketuk wilayah untuk melihat luas, hasil pangan dasar, populasi, loyalitas dan proyek. Pemukiman tumbuh sampai empat kota secara mandiri atau delapan melalui penyatuan. Proyek seharga 30 koin memberi manfaat setempat atau mendukung riset nasional.

**Mode** membuka pilihan mode.

- Pengamat membiarkan negeri berjalan otomatis. Favor dan pengaturan riset tetap tersedia.
- Penguasa menentukan prioritas pembangunan dan kebijakan fiskal melalui profil. Diplomasi serta ekspansi tetap berjalan otomatis.
- Pencipta bisa memicu gempa, menambah 50 warga, memerdekakan provinsi atau mendirikan negeri di lahan bebas. Negeri bentukan baru di lahan kosong mulai dari Zaman Batu. Provinsi merdeka mewarisi teknologi negara asal.

Saat konflik aktif, loyalitas provinsi nonibu kota yang turun sampai 15 dapat memicu pemberontakan. Pemisahan memerlukan minimal 12 warga dan slot kosong. Bila gagal, kerusuhan mengurangi stok pangan. Dua belas tahun kas kosong dan stabilitas paling tinggi 25 dapat menyebabkan negeri menjadi vasal negara lebih kuat. Vasal membayar upeti dan berhenti berekspansi sampai stabilitas mencapai 75 dan kas 70.

Pada jalur perdagangan aktif, warga dapat meninggalkan negeri yang mengalami krisis untuk menuju mitra yang aman. Komposisi kelompok disimpan sebagai proporsi nasional. Asimilasi berkala dan perpindahan penduduk memengaruhi kontribusi riset budaya. Ini model agregat sederhana.

## The Living Atlas

### Dua pohon teknologi

Buka **Kerajaan → nama negeri → Teknologi**. Pilih tab **Kerajaan** atau **Bangsa / etnis**. Ketuk simpul untuk membaca efek dan prasyarat. Prioritas mengarahkan urutan riset. Pilihan otomatis mengikuti kebutuhan masyarakat atau karakter kerajaan. Setiap era memerlukan dua simpul era sebelumnya pada pohon yang sama. Keempat cabang memiliki enam tingkat dari Perunggu sampai Industrial. Zaman Batu adalah dasar.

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
- Setiap akumulasi 400 unit barang impor dari satu mitra dapat mengubah kepercayaan agama lalu budaya negeri pembeli. Warna atap lokal mengikuti budaya. Lihat komposisi kelompok di panel Provinsi.
- Untuk melihat permukiman, pilih Kota & ekonomi lalu ketuk namanya. Setiap tambahan 22 penduduk lokal membuka satu tempat bangunan, dari satu hingga 32, tergantung daratan yang tersedia. Saat kota baru berdiri, pembagian penduduk bisa mengecilkan ibu kota. Pasar, lumbung, balai, kincir, menara dan bengkel adalah visual. Bengkel baru tampak mulai era Besi jika kotanya cukup besar.
- landscape.js menangani tekstur pesisir dan relief, towns.js menggambar kota saat zoom dekat, dynasty.js mengatur silsilah dan pengaruh budaya.

### Karth pada seed Theo1 di versi 0.3

Dua tangkapan game dengan zoom yang sama. Angka di atas kota menunjukkan penduduk lokal.

| Tahun 0 | Tahun 300 |
|---|---|
| ![Karth awal](docs/start.png) | ![Karth berkembang](docs/end.png) |

## Ekonomi kota

Setiap kota memiliki penduduk dan persediaannya sendiri. Luas dan jenis lahan, pekerja, hasil panen dan kebutuhan konsumsi menentukan pertumbuhan. Hutan memasok kayu, pegunungan memasok batu dan besi, pesisir dan gurun menghasilkan garam. Bengkel mengolah papan, alat dan garam menjadi barang dagang. Lumbung menaikkan kapasitas panen provinsi 18%. AI mempertimbangkan pangan, stabilitas, cadangan kas, karakter serta kondisi pesisir saat memilih kebijakan dan proyek.

Pelabuhan membutuhkan 45 warga, 10 kayu, 5 batu dan 12 koin dengan kas awal minimal 22. Kapal memakai 8 kayu dan 6 koin dengan kas minimal 18. Saudagar dapat memiliki tiga kapal per pelabuhan, lainnya dua. Kedua ujung jalur laut memerlukan kapal dan perairan tersambung.

Bantuan antarkota dalam satu negara didahulukan. Tiap pasangan negara memilih maksimal satu pengiriman per tahun menurut kebutuhan, surplus, jarak dan daya beli. Harga tetap per koin adalah lima pangan atau satu kayu, batu atau garam. Besi seharga dua koin, barang dagang tiga. Biaya angkutan dan pasar dengan harga dinamis belum dimodelkan.








## Save dan PWA

Save V0.1 sampai V0.6 dibuka sebagai salinan V0.7. Ekspor dahulu sebelum pindah domain. Saat migrasi, penduduk dan pangan lama dibagi ke kota dengan bobot ganda untuk ibu kota. Komoditas baru dan armada mulai dari nol.


V0.4 mempertahankan arsip dan kedua pohon tanpa mengarang tanggal penemuan lama. Untuk V0.1 hingga V0.3, tingkat teknologi lama menjadi nilai awal kedua cabang kerajaan. Pengetahuan budaya dimulai dari nol. Atlas mulai merekam pada tahun migrasi.

Save versi 7 memakai localStorage per browser dan domain. Simpan otomatis saat mulai, setiap 25 tahun, saat tab disembunyikan dan saat kembali ke menu. Muat Dunia Terakhir memilih slot yang paling baru dibuat. Pilih slot lain lewat Koleksi Dunia. Impor JSON membuat slot baru. Gunakan satu tab untuk tiap dunia. Jika penyimpanan penuh, ekspor dari menu Dunia. Cadangkan sebelum membersihkan data browser, pindah domain, atau mengganti versi. Tidak ada sinkronisasi cloud.

Build produksi membuat sw.js yang menyimpan halaman, ikon dan aset build. Setelah kunjungan online pertama, buka ulang dari root tanpa parameter untuk bermain offline. Tutup semua tab game dan buka kembali saat online untuk mengaktifkan pembaruan yang sudah diunduh. Pergantian cache tidak menghapus localStorage. Versi save asing ditolak.

## Pengujian dan roadmap

Jalankan `npm test` untuk 59 tes otomatis. Jalankan `node benchmark.mjs` untuk simulasi Theo0–Theo4 selama 1.000 tahun. Tiap baris menunjukkan indeks seed, tahun, penduduk, progres negara (X berarti berakhir), jumlah kumulatif kargo laut, jumlah kegagalan riset kerajaan, sebab negara berakhir, dan kota aktif.

Pengujian antarmuka V0.8 dilakukan dengan Chromium lokal pada 1260×780, 390×844 dan 844×390. Skenario meliputi 72 simpul, pemilihan kerajaan, pencarian Lokomotif, prioritas cabang, pembatalan dan penghapusan slot uji. Perangkat fisik dan deployment Vercel belum diuji.

Implementasi ekonomi ada di economy.js, pemerintahan di politics.js, provinsi di realms.js, siklus tahunan di simulation.js dan riset di technology.js. Rencana berikutnya meliputi perubahan harga, ongkos angkut, perjanjian transit dan arsip perdagangan jangka panjang. Bahasa Indonesia, ukuran 96×96. Beberapa gambar panduan fitur lama berasal dari versi saat fitur itu diperkenalkan.


## Antarmuka dan pembaruan

![Menu](docs/menu.png)
![Peta](docs/map.png)

Lambang di tepi layar membuka profil negeri. Teknologi dan Mode kini langsung tersedia di navigasi bawah. Format save sekarang versi 7. Lihat docs/mobile.png untuk tampilan ponsel.

Perbarui seluruh isi proyek di cabang produksi, termasuk vercel.json dan worker.txt. Sesudah deployment berhasil, buka URL produksi saat online. Simpan permainan lalu tutup semua tab game dan buka ulang bila tulisan TRIBES & TRAILS / V0.10 belum muncul. Jangan hapus data situs. Ekspor JSON sebelum pindah domain karena penyimpanan lokal mengikuti domain.

