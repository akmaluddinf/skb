// Topik 4 — Pengembangan Sumber Belajar Berbasis Aneka Sumber (bagian E): grafis, interaktif, dan platform
export default [
  [
    "Tim PTP membuat logo dan ikon untuk aplikasi belajar yang akan ditampilkan di berbagai ukuran tanpa pecah. Jenis grafis yang paling tepat adalah ...",
    "Grafis vektor (misalnya SVG)",
    ["Grafis raster JPEG resolusi rendah", "GIF animasi", "Bitmap BMP", "Tangkapan layar"],
    "Grafis vektor berbasis persamaan matematis sehingga dapat diskalakan tanpa kehilangan kualitas."
  ],
  [
    "Foto dokumentasi kegiatan belajar akan dipublikasikan di e-modul daring dengan ukuran file kecil. Format yang paling efisien adalah ...",
    "JPEG atau WebP dengan kompresi yang sesuai",
    ["PNG tanpa kompresi untuk foto", "TIFF", "GIF dengan palet warna penuh agar kualitas foto tetap terjaga", "BMP"],
    "Foto bergradasi warna kompleks lebih efisien dikompresi dengan JPEG/WebP."
  ],
  [
    "Tangkapan layar aplikasi yang berisi teks dan antarmuka tajam sebaiknya disimpan dalam format ...",
    "PNG, karena kompresi lossless menjaga ketajaman teks",
    ["JPEG berkualitas rendah agar ukuran file sekecil mungkin", "GIF 256 warna untuk foto", "MP3", "DOCX"],
    "Kompresi lossy JPEG menimbulkan artefak di sekitar teks; PNG menjaga ketajaman."
  ],
  [
    "Poster pembelajaran akan dicetak berukuran A2. Mode warna dan resolusi yang tepat untuk berkas cetak adalah ...",
    "CMYK dengan resolusi sekitar 300 dpi pada ukuran cetak",
    ["RGB 72 dpi seperti tampilan layar monitor", "Grayscale 50 dpi", "Indexed color 96 dpi", "RGB dengan resolusi 150 dpi agar warna cerah seperti di layar komputer"],
    "Cetak memerlukan mode CMYK dan resolusi tinggi agar hasil tajam."
  ],
  [
    "Perbedaan kompresi lossy dan lossless yang paling tepat adalah ...",
    "Lossy membuang sebagian data demi ukuran kecil; lossless mempertahankan seluruh data asli",
    ["Lossy selalu menghasilkan file lebih besar karena menyimpan data tambahan untuk koreksi", "Lossless selalu menurunkan kualitas", "Keduanya identik", "Lossy hanya untuk teks"],
    "Kompresi lossy (JPEG, MP3) efisien namun mengurangi kualitas; lossless (PNG, FLAC) mempertahankan data."
  ],
  [
    "Tim membuat animasi 2D bola memantul. Agar gerakan tampak lebih hidup, bola dibuat sedikit memipih saat menyentuh lantai. Prinsip animasi ini disebut ...",
    "Squash and stretch",
    ["Anticipation", "Follow through", "Staging", "Arc"],
    "Squash and stretch memberi kesan bobot dan elastisitas objek."
  ],
  [
    "Sebelum karakter animasi melompat, karakter terlebih dahulu menekuk lutut. Prinsip animasi yang diterapkan adalah ...",
    "Anticipation",
    ["Squash and stretch", "Secondary action", "Timing", "Exaggeration"],
    "Anticipation mempersiapkan penonton terhadap aksi utama."
  ],
  [
    "Dalam animasi, objek bergerak lambat di awal, cepat di tengah, dan melambat di akhir. Prinsip ini disebut ...",
    "Slow in and slow out (easing)",
    ["Straight ahead", "Solid drawing", "Appeal", "Staging"],
    "Easing membuat gerakan lebih alami dibanding kecepatan konstan."
  ],
  [
    "Tim mengembangkan motion graphic untuk menjelaskan proses pemilu. Prinsip yang paling penting agar efektif secara pedagogis adalah ...",
    "Animasi mendukung penjelasan langkah demi langkah yang sinkron dengan narasi",
    ["Sebanyak mungkin efek transisi agar penonton tidak bosan sepanjang video", "Musik keras sepanjang video", "Teks panjang yang bergerak cepat", "Warna berubah setiap detik"],
    "Animasi bernilai bila memvisualisasikan proses atau hubungan yang sulit dijelaskan dengan gambar statis."
  ],
  [
    "Tim mengembangkan konten interaktif H5P jenis “Interactive Video”. Kegunaan utamanya adalah ...",
    "Menyisipkan pertanyaan, tautan, dan informasi pada titik waktu tertentu dalam video",
    ["Mengedit video mentah dan menambahkan efek transisi antaradegan", "Menyimpan video ukuran besar", "Mengonversi presentasi slide menjadi video dengan narasi otomatis dari teks catatan pembicara", "Mengonversi video menjadi teks transkrip secara otomatis"],
    "Interactive Video meningkatkan keterlibatan dan mengecek pemahaman di sela video."
  ],
  [
    "Tim ingin membuat latihan menempatkan label pada gambar organ tubuh di H5P. Jenis konten yang paling sesuai adalah ...",
    "Drag and Drop",
    ["Accordion", "Timeline", "Audio Recorder", "Chart"],
    "Drag and Drop memungkinkan pengguna menempatkan label pada area tertentu gambar."
  ],
  [
    "Tim mengembangkan aplikasi AR markerless untuk menampilkan model candi di meja siswa. Perbedaannya dengan AR berbasis marker adalah ...",
    "AR markerless mendeteksi permukaan nyata tanpa gambar penanda khusus",
    ["AR markerless memerlukan kode QR di setiap halaman buku sebagai pemicu", "AR markerless tidak memerlukan kamera", "AR markerless hanya bekerja di komputer desktop", "AR markerless tidak menampilkan objek 3D"],
    "AR markerless menggunakan pelacakan bidang/lingkungan, sedangkan AR marker bergantung pada gambar penanda."
  ],
  [
    "Tim memproduksi video 360° kunjungan virtual museum. Pertimbangan produksi yang paling khas untuk format ini adalah ...",
    "Tidak ada area di belakang kamera untuk kru, sehingga penempatan kru dan alat harus direncanakan",
    ["Kamera harus selalu bergerak cepat agar penonton merasakan sensasi berjalan", "Hanya dapat direkam dengan ponsel", "Penonton tidak dapat mengatur arah pandang sehingga sudut kamera ditentukan editor", "Hanya mendukung resolusi rendah"],
    "Kamera 360° merekam segala arah sehingga kru harus bersembunyi atau dihapus di pascaproduksi."
  ],
  [
    "Tim mengembangkan konten VR untuk simulasi praktik. Untuk mengurangi mabuk gerak (cybersickness), rancangan yang paling tepat adalah ...",
    "Menghindari gerakan kamera paksa, memakai teleportasi, dan menjaga frame rate tinggi",
    ["Menambah guncangan kamera agar terasa realistis", "Menambah detail tekstur dan resolusi setinggi mungkin meskipun frame rate turun", "Memaksa rotasi pandangan otomatis", "Memperpanjang sesi tanpa jeda agar pengguna cepat terbiasa"],
    "Ketidaksesuaian gerak visual dan vestibular memicu cybersickness; desain navigasi yang nyaman menguranginya."
  ],
  [
    "Tim mengembangkan e-book untuk dibaca di berbagai ukuran layar dengan teks yang dapat menyesuaikan. Format yang paling sesuai adalah ...",
    "EPUB reflowable",
    ["PDF hasil pindai", "EPUB fixed layout untuk novel teks", "JPEG per halaman", "PowerPoint"],
    "EPUB reflowable menyesuaikan teks dengan ukuran layar dan preferensi pembaca."
  ],
  [
    "Buku cerita anak bergambar dengan tata letak teks dan ilustrasi yang harus tetap posisinya lebih tepat dikembangkan dalam format ...",
    "EPUB fixed layout atau PDF interaktif",
    ["EPUB reflowable sederhana", "HTML responsif yang tata letaknya menyesuaikan ukuran layar", "CSV", "Audio saja"],
    "Fixed layout mempertahankan posisi teks dan gambar yang krusial untuk buku bergambar."
  ],
  [
    "Tim membuat PDF e-modul yang dapat diakses pembaca layar. Langkah terpenting adalah ...",
    "Membuat PDF bertag dengan struktur judul, urutan baca, dan teks alternatif gambar",
    ["Mengekspor semua halaman sebagai gambar beresolusi tinggi agar tampilannya konsisten", "Menggunakan font dekoratif", "Mengunci teks agar tidak dapat dipilih", "Menghapus judul bab"],
    "PDF bertag memberikan struktur semantik yang dibutuhkan teknologi asistif."
  ],
  [
    "Tim mengembangkan slide presentasi pembelajaran. Prinsip desain yang paling tepat adalah ...",
    "Satu gagasan utama per slide, visual pendukung, dan teks minimal",
    ["Seluruh naskah ditulis di slide agar peserta dapat membaca ulang penjelasan", "Banyak animasi transisi", "Ukuran huruf kecil agar muat banyak", "Latar bermotif ramai"],
    "Slide efektif mendukung penjelasan lisan, bukan menggantikannya."
  ],
  [
    "Tim mengembangkan sumber belajar berupa kunjungan ke museum daerah. Dalam klasifikasi AECT, museum termasuk sumber belajar ...",
    "Lingkungan (setting) yang dimanfaatkan (by utilization)",
    ["Pesan yang dirancang khusus (by design)", "Bahan berupa modul cetak", "Orang (people) yang berperan sebagai sumber belajar yang dirancang", "Teknik berupa diskusi"],
    "Museum adalah lingkungan yang tidak dirancang khusus untuk pembelajaran tertentu, tetapi dapat dimanfaatkan."
  ],
  [
    "Perbedaan sumber belajar “by design” dan “by utilization” yang paling tepat adalah ...",
    "By design dirancang khusus untuk pembelajaran; by utilization tidak dirancang khusus tetapi dimanfaatkan",
    ["By design selalu berbentuk digital, sedangkan by utilization selalu berbentuk cetak", "By design gratis, by utilization berbayar", "By utilization dirancang khusus oleh guru, sedangkan by design hanya memanfaatkan benda yang sudah ada di lingkungan", "By design dibuat oleh pemerintah, sedangkan by utilization dibuat oleh guru sendiri"],
    "Klasifikasi ini membedakan sumber berdasarkan asal tujuannya."
  ],
  [
    "Seorang petani diundang menjelaskan teknik budidaya hidroponik kepada siswa. Dalam klasifikasi sumber belajar, petani tersebut termasuk ...",
    "Orang (people)",
    ["Bahan (materials)", "Alat (devices)", "Teknik (techniques)", "Pesan (message)"],
    "Orang yang menyimpan atau menyampaikan informasi termasuk sumber belajar kategori orang."
  ],
  [
    "Dalam klasifikasi AECT, metode simulasi, diskusi, dan permainan peran termasuk sumber belajar kategori ...",
    "Teknik",
    ["Bahan", "Alat", "Lingkungan", "Orang"],
    "Teknik adalah prosedur atau langkah dalam memanfaatkan sumber belajar lain."
  ],
  [
    "Tim mengembangkan sumber belajar berbasis kebun sekolah. Agar bermakna, langkah pengembangan yang paling tepat adalah ...",
    "Menyusun panduan kegiatan, lembar observasi, dan kaitan dengan capaian pembelajaran",
    ["Membiarkan siswa bermain bebas di kebun agar mereka menemukan pengalaman sendiri", "Hanya memotret kebun", "Membuat poster nama tanaman saja", "Menunggu panen untuk belajar"],
    "Lingkungan menjadi sumber belajar efektif bila didukung rancangan aktivitas terarah."
  ],
  [
    "Tim mengembangkan sumber belajar berbasis perpustakaan digital. Fitur yang paling penting untuk efektivitas pencarian adalah ...",
    "Metadata lengkap, kategori, dan pencarian berbasis kata kunci",
    ["Tampilan berwarna-warni dengan sampul buku berukuran besar", "Animasi pembuka", "Musik latar", "Banyak iklan"],
    "Findability ditentukan oleh metadata dan sistem pencarian yang baik."
  ],
  [
    "Tim menyusun repositori OER dan memilih standar metadata sederhana yang banyak digunakan untuk sumber daya digital umum. Standar yang paling sesuai adalah ...",
    "Dublin Core",
    ["MIDI", "HTML", "JPEG", "MP4"],
    "Dublin Core menyediakan elemen metadata dasar seperti title, creator, subject, rights."
  ],
  [
    "Tim mengintegrasikan aplikasi laboratorium virtual pihak ketiga ke LMS agar siswa masuk tanpa login ulang dan nilainya tercatat otomatis. Standar yang paling relevan adalah ...",
    "LTI (Learning Tools Interoperability)",
    ["SCORM 1.2 (paket konten)", "Dublin Core Metadata", "xAPI saja untuk mencatat seluruh pengalaman belajar di luar LMS", "WCAG 2.1"],
    "LTI memungkinkan integrasi alat eksternal dengan single sign-on dan pengembalian nilai."
  ],
  [
    "Tim ingin melacak pengalaman belajar di luar LMS, seperti membaca artikel di aplikasi seluler atau simulasi luring. Standar yang paling sesuai adalah ...",
    "xAPI (Experience API)",
    ["SCORM 1.2", "LTI 1.0", "HTML5", "CSS"],
    "xAPI dapat merekam beragam pengalaman belajar di berbagai platform ke LRS."
  ],
  [
    "Tim mengembangkan kursus Moodle dan ingin peserta mendapatkan sertifikat otomatis setelah menyelesaikan semua aktivitas. Fitur yang diperlukan adalah ...",
    "Pelacakan penyelesaian aktivitas yang dihubungkan dengan plugin sertifikat",
    ["Forum berita yang mengumumkan peserta yang telah lulus", "Bank soal acak yang memberi nilai akhir kepada peserta", "Laporan aktivitas mingguan yang dikirim manual oleh fasilitator ke setiap peserta melalui surel", "Tema tampilan"],
    "Sertifikat otomatis bergantung pada kriteria penyelesaian aktivitas yang terdefinisi."
  ],
  [
    "Dalam LMS, PTP ingin peserta saling menilai tugas berdasarkan rubrik. Fitur Moodle yang paling sesuai adalah ...",
    "Workshop",
    ["Glossary", "Label", "Page", "URL"],
    "Aktivitas Workshop di Moodle mendukung penilaian sejawat dengan rubrik."
  ],
  [
    "Tim ingin membuat kamus istilah kolaboratif yang diisi peserta pelatihan di LMS. Aktivitas Moodle yang paling sesuai adalah ...",
    "Glossary",
    ["Quiz", "Assignment", "Feedback", "Lesson"],
    "Glossary memungkinkan peserta menambah dan mengomentari entri istilah."
  ],
  [
    "Tim mengembangkan kuis di LMS dengan bank soal per kategori, dan setiap peserta menerima soal acak dari tiap kategori. Manfaat utama rancangan ini adalah ...",
    "Menjaga keterwakilan materi sekaligus mengurangi peluang kecurangan",
    ["Membuat semua peserta mendapat soal identik agar penilaian adil", "Mengurangi validitas isi", "Menghapus kebutuhan kunci jawaban", "Menghilangkan umpan balik"],
    "Pengacakan per kategori memastikan setiap peserta diuji pada cakupan materi yang sama."
  ],
  [
    "Tim mengembangkan sumber belajar audio untuk siswa tunanetra. Fitur yang paling penting adalah ...",
    "Navigasi bab yang jelas, penanda audio, dan kontrol kecepatan pemutaran",
    ["Ilustrasi berwarna dengan kontras tinggi di setiap halaman", "Animasi transisi", "Teks transkrip berukuran besar dengan latar berwarna kontras", "Video tanpa narasi"],
    "Pengguna tunanetra membutuhkan navigasi dan kontrol audio yang mudah."
  ],
  [
    "Tim menyusun buku audio (audiobook) dengan format DAISY. Keunggulan format ini adalah ...",
    "Navigasi terstruktur per bab, subbab, dan halaman bagi pengguna berhambatan membaca",
    ["Ukuran file selalu terkecil dibandingkan format audio lain seperti MP3", "Hanya dapat diputar di bioskop", "Tidak memerlukan audio", "Hanya untuk musik"],
    "DAISY adalah standar buku digital aksesibel dengan navigasi terstruktur."
  ],
  [
    "Tim mengembangkan konten pembelajaran berbahasa isyarat. Praktik yang paling tepat adalah ...",
    "Melibatkan penerjemah bahasa isyarat dan komunitas Tuli dalam produksi serta validasi",
    ["Menggunakan animasi tangan buatan pengembang tanpa validasi", "Menambahkan takarir saja tanpa juru bahasa", "Menggunakan isyarat dari negara lain", "Merekam narator berbicara lambat lalu menambahkan gambar ilustrasi tangan"],
    "Bahasa isyarat memiliki tata bahasa tersendiri; pelibatan komunitas menjamin akurasi."
  ],
  [
    "Tim membuat takarir video pembelajaran. Praktik yang paling tepat adalah ...",
    "Takarir sinkron, akurat, terbagi per frasa, dan mencantumkan bunyi penting",
    ["Takarir otomatis tanpa diperiksa karena akurasinya sudah tinggi", "Takarir sepanjang paragraf", "Takarir muncul jauh sebelum ucapan", "Takarir berwarna kuning di latar putih"],
    "Takarir berkualitas mendukung pemahaman pengguna tunarungu dan pembelajar lain."
  ],
  [
    "Tim mengembangkan aplikasi pembelajaran berbasis web. Untuk memastikan dapat diakses di jaringan lambat, praktik pengembangan yang paling tepat adalah ...",
    "Optimasi ukuran aset, pemuatan bertahap (lazy loading), dan cache untuk akses berulang",
    ["Memuat semua video saat halaman dibuka agar tidak ada jeda ketika diputar", "Menggunakan gambar beresolusi maksimal", "Menghapus cache", "Menambah skrip pihak ketiga"],
    "Optimasi kinerja meningkatkan akses bagi pengguna berkoneksi terbatas."
  ],
  [
    "Tim mengembangkan aplikasi PWA untuk belajar luring. Teknologi yang memungkinkan aplikasi tetap berfungsi tanpa internet adalah ...",
    "Service worker yang menyimpan aset dan data di cache perangkat",
    ["Cookies pihak ketiga yang menyimpan sesi login pengguna", "Iklan daring", "Video streaming", "Server pusat saja"],
    "Service worker menyediakan kemampuan luring dan pemuatan cepat pada PWA."
  ],
  [
    "Tim mengembangkan sumber belajar interaktif berbasis kode QR di buku cetak. Pertimbangan yang paling penting adalah ...",
    "Tautan stabil dan terkelola (misalnya domain resmi) agar QR tidak mati saat konten dipindah",
    ["QR berukuran sekecil mungkin", "Menggunakan tautan pemendek pihak ketiga tanpa kendali", "Mencetak tautan panjang lengkap di bawah QR dan tidak perlu menyimpan cadangan konten", "QR berwarna kontras rendah agar menyatu dengan desain halaman"],
    "Tautan yang tidak terkelola berisiko mati (link rot) dan merusak pengalaman buku cetak."
  ],
  [
    "Tim menggunakan AI generatif untuk membuat draf naskah video. Langkah wajib sebelum produksi adalah ...",
    "Verifikasi akurasi oleh ahli materi dan penyuntingan sesuai tujuan pembelajaran",
    ["Langsung merekam naskah tanpa pemeriksaan karena AI sudah dilatih dengan data yang luas", "Menambah panjang naskah", "Mengganti seluruh istilah teknis", "Menghapus sumber rujukan"],
    "Keluaran AI dapat mengandung kesalahan (halusinasi); validasi ahli tetap diperlukan."
  ],
  [
    "Tim mengembangkan suara narasi menggunakan teknologi teks-ke-suara (TTS). Kelebihan dan pertimbangan yang paling tepat adalah ...",
    "Produksi cepat dan mudah diperbarui, tetapi intonasi dan pelafalan istilah perlu diperiksa",
    ["Selalu lebih ekspresif daripada narator manusia sehingga tidak perlu pemeriksaan apa pun", "Tidak memerlukan pemeriksaan", "Tidak dapat digunakan untuk bahasa Indonesia", "Melanggar semua lisensi"],
    "TTS efisien namun kualitas intonasi dan pelafalan perlu diverifikasi."
  ],
  [
    "Tim membuat avatar presenter berbasis AI yang menyerupai tokoh publik nyata tanpa izin. Penilaian yang paling tepat adalah ...",
    "Tidak etis dan berpotensi melanggar hak, karena memakai citra seseorang tanpa persetujuan",
    ["Diperbolehkan untuk pendidikan karena termasuk penggunaan wajar yang nonkomersial", "Diperbolehkan bila suara diubah", "Diperbolehkan bila tokoh sudah terkenal", "Diperbolehkan bila diberi tanda air kecil"],
    "Penggunaan citra atau suara orang nyata memerlukan persetujuan dan transparansi."
  ],
  [
    "Tim mengembangkan konten dan menggunakan simulasi PhET berlisensi CC BY. Kewajiban tim adalah ...",
    "Mencantumkan atribusi sesuai ketentuan lisensi",
    ["Meminta izin tertulis dari pembuat sebelum setiap kali penggunaan di kelas", "Tidak boleh menggunakannya di kelas", "Menghapus logo pembuat", "Mendaftarkan ulang hak cipta"],
    "CC BY mengizinkan penggunaan luas dengan syarat atribusi."
  ],
  [
    "Tim mengembangkan bahan ajar dengan foto dari situs penyedia foto gratis yang lisensinya membolehkan penggunaan tanpa atribusi. Praktik terbaik tetap adalah ...",
    "Mencatat sumber dan lisensi dalam dokumentasi proyek dan mencantumkan kredit bila memungkinkan",
    ["Mengklaim foto sebagai karya sendiri", "Mengganti nama berkas foto dengan nama instansi agar mudah ditemukan kembali di arsip proyek", "Mengubah foto agar tidak dikenali", "Menggunakan foto dengan bebas tanpa memeriksa ketentuan lisensinya lagi"],
    "Dokumentasi lisensi melindungi instansi bila terjadi klaim di kemudian hari."
  ],
  [
    "Tim mengembangkan konten pembelajaran berbasis peta interaktif dari data terbuka. Pertimbangan yang paling penting adalah ...",
    "Memeriksa lisensi data, kebaruan, dan akurasi sumber data",
    ["Memilih warna peta yang paling cerah agar menarik perhatian", "Menghapus legenda", "Menggunakan data tanpa sumber", "Menyembunyikan skala"],
    "Data terbuka tetap memiliki lisensi dan perlu diverifikasi kualitasnya."
  ],
  [
    "Tim PTP mengembangkan sumber belajar dengan melibatkan siswa sebagai pembuat konten (student-generated content). Manfaat pedagogis utamanya adalah ...",
    "Siswa memperdalam pemahaman lewat proses mencipta dan menjelaskan kepada orang lain",
    ["Mengurangi tanggung jawab guru sepenuhnya karena siswa menyiapkan materi sendiri", "Menghindari evaluasi mutu", "Membuat konten selalu sempurna", "Mengurangi keterlibatan siswa"],
    "Mencipta dan mengajarkan kepada orang lain merupakan aktivitas generatif yang kuat."
  ],
  [
    "Tim memproduksi video pembelajaran yang menampilkan siswa sebagai pemeran. Dokumen yang wajib disiapkan adalah ...",
    "Formulir persetujuan (release form) dari orang tua/wali",
    ["Rapor siswa semester terakhir", "Surat izin dari kepala dinas pendidikan provinsi", "Akta kelahiran", "Surat keterangan sehat"],
    "Persetujuan tertulis diperlukan untuk penggunaan citra anak dalam publikasi."
  ],
]
