// Topik 4 — Pengembangan Sumber Belajar Berbasis Aneka Sumber (bagian B)
export default [
  [
    "Pedoman aksesibilitas konten web WCAG dibangun di atas empat prinsip yang disingkat POUR, yaitu ...",
    "Perceivable, Operable, Understandable, Robust",
    ["Portable, Open, Usable, Reliable", "Practical, Organized, Useful, Readable", "Personal, Optimal, Universal, Responsive", "Public, Online, Updated, Reviewed"],
    "WCAG: konten harus dapat dipersepsi, dioperasikan, dipahami, dan andal di berbagai teknologi bantu."
  ],
  [
    "Menurut WCAG tingkat AA, rasio kontras minimal untuk teks berukuran normal terhadap latar belakang adalah ...",
    "4,5:1",
    ["2:1", "3:1 untuk semua teks", "7:1 untuk semua teks", "1,5:1"],
    "WCAG 2.x tingkat AA mensyaratkan kontras 4,5:1 untuk teks normal dan 3:1 untuk teks besar; tingkat AAA 7:1."
  ],
  [
    "Seorang PTP menambahkan teks alternatif pada gambar diagram di e-modul. Teks alternatif yang paling baik adalah ...",
    "Deskripsi singkat yang menyampaikan informasi penting yang ditunjukkan diagram",
    ["“Gambar”", "Nama file gambar seperti diagram_01.png", "Dibiarkan kosong untuk semua gambar informatif", "Deskripsi warna latar saja"],
    "Alt text harus menyampaikan fungsi dan informasi gambar. Gambar dekoratif murni dapat diberi alt kosong."
  ],
  [
    "Video pembelajaran memuat informasi penting yang hanya ditampilkan secara visual tanpa narasi. Untuk pengguna tunanetra, solusi aksesibilitas yang tepat adalah ...",
    "Menyediakan audio deskripsi atau transkrip yang menjelaskan konten visual penting",
    ["Menambah musik latar", "Menambah caption bahasa asing", "Mengurangi resolusi video", "Menambah efek transisi"],
    "Audio description menarasikan informasi visual penting sehingga dapat diakses pengguna tunanetra."
  ],
  [
    "E-modul interaktif hanya dapat dioperasikan dengan mouse (drag and drop). Masalah aksesibilitas yang timbul adalah ...",
    "Pengguna yang mengandalkan papan ketik atau teknologi bantu tidak dapat mengoperasikan konten",
    ["Ukuran file menjadi besar", "Warna menjadi pudar", "Teks tidak dapat dibaca", "Konten tidak dapat diunduh"],
    "Prinsip Operable mensyaratkan seluruh fungsi dapat diakses dengan papan ketik atau alternatif input."
  ],
  [
    "Tim PTP mengembangkan konten mobile learning. Prinsip desain yang paling penting adalah ...",
    "Desain responsif, target sentuh yang cukup besar, teks terbaca di layar kecil, dan ukuran file ringan",
    ["Tata letak desktop dengan teks kecil", "Banyak pop-up dan iklan", "Animasi berat yang memerlukan prosesor tinggi", "Navigasi dengan klik kanan mouse"],
    "Mobile learning menuntut desain yang menyesuaikan layar, mudah disentuh, ringan, dan efisien data."
  ],
  [
    "Aplikasi belajar dirancang “offline-first”. Artinya ...",
    "Aplikasi berfungsi tanpa koneksi dan menyinkronkan data saat koneksi tersedia",
    ["Aplikasi hanya dapat digunakan di laboratorium", "Aplikasi memerlukan koneksi setiap saat", "Aplikasi tidak menyimpan data apa pun", "Aplikasi dicetak sebelum digunakan"],
    "Offline-first memprioritaskan keberfungsian tanpa internet, relevan untuk daerah dengan konektivitas terbatas."
  ],
  [
    "Progressive Web App (PWA) menjadi pilihan pengembangan sumber belajar karena ...",
    "Dapat diakses melalui browser, dipasang di layar utama, dan mendukung akses luring melalui caching",
    ["Hanya dapat berjalan di iOS", "Memerlukan pengunduhan dari toko aplikasi berbayar", "Tidak dapat digunakan luring", "Memerlukan plugin Flash"],
    "PWA menggabungkan kemudahan web dan kemampuan aplikasi seperti instalasi dan akses luring melalui service worker."
  ],
  [
    "Tim PTP mengembangkan media Augmented Reality (AR) berbasis penanda (marker-based). Cara kerja media ini adalah ...",
    "Kamera mengenali gambar penanda tertentu lalu menampilkan objek virtual di atasnya",
    ["Pengguna sepenuhnya berada dalam lingkungan virtual dengan headset", "Objek virtual muncul tanpa kamera", "Video diputar di layar tanpa interaksi", "Data dikirim ke LRS"],
    "Marker-based AR menggunakan penanda visual (misalnya gambar di buku) sebagai acuan posisi objek virtual."
  ],
  [
    "Perbedaan utama AR dan VR adalah ...",
    "AR menambahkan objek virtual ke dunia nyata, sedangkan VR menempatkan pengguna dalam lingkungan virtual sepenuhnya",
    ["AR hanya untuk audio, VR hanya untuk video", "AR memerlukan headset, VR tidak", "AR dan VR identik", "VR hanya dapat digunakan di ponsel tanpa aplikasi"],
    "AR memperkaya realitas; VR menggantikan realitas dengan lingkungan simulasi imersif."
  ],
  [
    "Dalam uji coba media VR untuk siswa SMP, sebagian siswa mengalami pusing dan mual. Langkah pengembangan yang paling tepat adalah ...",
    "Membatasi durasi sesi, mengurangi gerakan kamera paksa, menjaga frame rate stabil, dan menyediakan alternatif non-VR",
    ["Memperpanjang sesi agar siswa terbiasa", "Menambah gerakan kamera cepat", "Menurunkan frame rate", "Mewajibkan semua siswa tetap menggunakan"],
    "Motion sickness pada VR dipengaruhi gerakan yang tidak dikendalikan pengguna dan frame rate rendah. Desain yang nyaman dan alternatif diperlukan."
  ],
  [
    "Tim PTP mengembangkan laboratorium virtual untuk praktikum kimia. Keunggulan utama dibandingkan laboratorium nyata adalah ...",
    "Memungkinkan eksperimen berulang yang aman, hemat bahan, dan dapat diakses tanpa fasilitas laboratorium",
    ["Sepenuhnya menggantikan keterampilan motorik praktikum nyata", "Tidak memerlukan desain pembelajaran", "Tidak memerlukan perangkat apa pun", "Selalu lebih murah dari semua media"],
    "Lab virtual efektif untuk pemahaman konsep dan eksperimen berisiko, namun keterampilan motorik tetap memerlukan praktik nyata."
  ],
  [
    "Tim PTP mengembangkan e-book interaktif. Format yang paling sesuai untuk teks yang dapat menyesuaikan ukuran layar (reflowable) dan mendukung multimedia adalah ...",
    "EPUB3",
    ["PDF hasil pindai", "JPEG", "TXT", "BMP"],
    "EPUB3 mendukung teks reflowable, audio, video, dan interaktivitas berbasis HTML5."
  ],
  [
    "E-modul disusun dalam PDF hasil pindai buku cetak. Kelemahan utama format ini untuk pembelajaran digital adalah ...",
    "Teks tidak dapat dicari, tidak dapat dibaca pembaca layar, dan tidak menyesuaikan layar ponsel",
    ["Ukuran file terlalu kecil", "Warna terlalu cerah", "Tidak dapat dicetak", "Terlalu interaktif"],
    "PDF hasil pindai berupa gambar sehingga tidak aksesibel dan sulit dibaca di layar kecil. Dokumen berbasis teks lebih baik."
  ],
  [
    "Tim PTP mengembangkan infografis pembelajaran. Prinsip yang paling penting adalah ...",
    "Menyajikan informasi kunci secara ringkas dengan hierarki visual yang jelas dan data yang akurat",
    ["Memuat sebanyak mungkin teks", "Menggunakan banyak jenis huruf berbeda", "Menggunakan grafik dekoratif tanpa data", "Menghindari judul"],
    "Infografis efektif bila ringkas, terstruktur, akurat, dan memiliki alur baca yang jelas."
  ],
  [
    "Dalam pengembangan media grafis untuk dicetak berukuran besar seperti banner, format grafis yang paling tepat agar tidak pecah saat diperbesar adalah ...",
    "Grafis vektor (misalnya SVG, AI, atau PDF vektor)",
    ["JPEG resolusi rendah", "GIF", "Bitmap dari tangkapan layar", "Thumbnail PNG kecil"],
    "Grafis vektor berbasis persamaan matematis sehingga dapat diperbesar tanpa kehilangan kualitas."
  ],
  [
    "Untuk gambar di e-modul daring yang memerlukan latar transparan, format yang paling sesuai adalah ...",
    "PNG atau SVG",
    ["JPEG", "BMP", "MP3", "DOCX"],
    "PNG dan SVG mendukung transparansi; JPEG tidak mendukung latar transparan."
  ],
  [
    "Tim PTP mengembangkan podcast pembelajaran. Struktur episode yang paling efektif adalah ...",
    "Pembuka yang menarik dan menyebut tujuan, isi yang tersegmentasi, rangkuman poin penting, dan ajakan tindak lanjut",
    ["Langsung ke isi tanpa pengantar", "Durasi panjang tanpa struktur", "Hanya musik tanpa narasi", "Membacakan buku teks kata per kata"],
    "Struktur yang jelas membantu pendengar mengikuti alur dan mengingat poin penting dalam media audio."
  ],
  [
    "Seorang PTP mengembangkan video pembelajaran untuk kanal resmi. Agar video mudah ditemukan, langkah yang paling tepat adalah ...",
    "Menyusun judul deskriptif, deskripsi lengkap, tag relevan, thumbnail informatif, dan daftar putar terstruktur",
    ["Memberi judul singkat tanpa kata kunci", "Mengunggah tanpa deskripsi", "Menggunakan thumbnail acak", "Mengunggah semua video dalam satu file panjang"],
    "Optimasi metadata dan organisasi playlist meningkatkan kemudahan pencarian dan pemanfaatan video."
  ],
  [
    "Dalam pengembangan konten e-learning, tim menggunakan sistem kontrol versi untuk berkas sumber. Manfaat utamanya adalah ...",
    "Melacak perubahan, memungkinkan kembali ke versi sebelumnya, dan mendukung kolaborasi tanpa saling menimpa",
    ["Mengompresi video", "Meningkatkan resolusi gambar", "Membuat konten otomatis", "Menghapus berkas lama secara otomatis"],
    "Kontrol versi menjaga riwayat perubahan dan memudahkan kolaborasi tim pengembang."
  ],
  [
    "Tim PTP mengembangkan e-learning dengan authoring tool seperti Articulate Storyline atau Adobe Captivate. Keunggulan utama authoring tool adalah ...",
    "Memungkinkan pembuatan konten interaktif dan publikasi ke standar e-learning (SCORM/xAPI) tanpa pemrograman mendalam",
    ["Menggantikan desain instruksional", "Menjamin konten pasti efektif", "Hanya untuk menyunting audio", "Hanya untuk membuat grafis vektor"],
    "Authoring tool mempercepat produksi konten interaktif dan mendukung ekspor ke standar e-learning, tetapi tidak menggantikan desain instruksional."
  ],
  [
    "Dalam pengembangan konten e-learning, tim PTP melakukan alpha testing. Kegiatan ini dilakukan oleh ...",
    "Tim internal pengembang untuk menemukan kesalahan fungsi, konten, dan tampilan sebelum diuji pengguna",
    ["Pengguna akhir dalam kondisi nyata secara luas", "Auditor keuangan", "Pejabat penilai kinerja", "Masyarakat umum melalui media sosial"],
    "Alpha testing adalah pengujian internal; beta testing melibatkan pengguna sasaran dalam kondisi nyata terbatas."
  ],
  [
    "Seorang programmer menguji apakah tombol, tautan, dan kuis pada multimedia interaktif berjalan sesuai spesifikasi tanpa melihat kode program. Pengujian ini disebut ...",
    "Black-box testing (pengujian fungsional)",
    ["White-box testing", "Uji validitas isi", "Uji reliabilitas", "Uji efektivitas"],
    "Black-box testing menguji fungsi berdasarkan input-output tanpa melihat struktur internal kode."
  ],
  [
    "Tim PTP menguji e-learning di berbagai browser (Chrome, Firefox, Safari) dan perangkat (Android, iOS, laptop). Pengujian ini disebut ...",
    "Uji kompatibilitas lintas platform",
    ["Uji efektivitas pembelajaran", "Uji keterbacaan teks", "Uji validitas konstruk", "Uji kepuasan pengguna"],
    "Uji kompatibilitas memastikan konten berfungsi dengan baik di berbagai lingkungan yang digunakan sasaran."
  ],
  [
    "Seorang PTP menggunakan ponsel untuk merekam video praktik di lapangan. Pengaturan yang paling disarankan untuk hasil yang stabil adalah ...",
    "Menggunakan tripod atau stabilizer, orientasi horizontal, mengunci fokus dan eksposur, serta mikrofon eksternal",
    ["Merekam dengan tangan sambil berjalan cepat", "Menggunakan zoom digital maksimal", "Merekam vertikal untuk semua kebutuhan", "Mengandalkan mikrofon bawaan dari jarak jauh"],
    "Stabilitas, pengaturan fokus/eksposur, dan audio yang baik merupakan kunci kualitas video dengan perangkat sederhana."
  ],
  [
    "Seorang PTP membuat video screencast untuk tutorial aplikasi. Resolusi perekaman layar yang paling disarankan agar teks tetap terbaca adalah ...",
    "Minimal 1280×720 (720p) dengan ukuran tampilan antarmuka yang cukup besar",
    ["320×240", "480×360 dengan teks kecil", "Resolusi acak tanpa pengaturan", "Resolusi tertinggi tanpa memperhatikan ukuran teks"],
    "Resolusi yang memadai dan pengaturan ukuran antarmuka (zoom) memastikan teks terbaca, terutama di layar kecil."
  ],
  [
    "Dalam animasi pembelajaran 2D, prinsip animasi yang membuat gerakan objek tidak kaku dengan percepatan dan perlambatan di awal dan akhir gerakan disebut ...",
    "Slow in and slow out (easing)",
    ["Squash and stretch", "Staging", "Solid drawing", "Appeal"],
    "Slow in and slow out membuat gerakan lebih alami karena objek nyata mengalami percepatan dan perlambatan."
  ],
  [
    "Tim PTP mengembangkan animasi stop motion menggunakan tanah liat untuk menjelaskan siklus air. Teknik ini dilakukan dengan ...",
    "Memotret objek bergerak sedikit demi sedikit lalu menggabungkan foto menjadi rangkaian gerak",
    ["Merekam video sekali tanpa jeda", "Menggunakan layar hijau", "Mempercepat video yang sudah ada", "Menggambar setiap frame di komputer secara vektor"],
    "Stop motion menghasilkan ilusi gerak dari rangkaian foto objek yang dipindahkan sedikit demi sedikit."
  ],
  [
    "Seorang PTP mengembangkan media pembelajaran berbasis web. Untuk menjamin keamanan akses data peserta, protokol yang harus digunakan adalah ...",
    "HTTPS dengan sertifikat TLS yang valid",
    ["HTTP tanpa enkripsi", "FTP publik", "Telnet", "Email tanpa enkripsi"],
    "HTTPS mengenkripsi komunikasi antara browser dan server sehingga melindungi data pengguna."
  ],
  [
    "Tim PTP akan menayangkan video pembelajaran kepada jutaan pengguna secara nasional. Teknologi yang membantu mempercepat distribusi dan mengurangi beban server pusat adalah ...",
    "Content Delivery Network (CDN)",
    ["Hard disk eksternal", "Flash disk", "Printer jaringan", "Server email"],
    "CDN mendistribusikan salinan konten ke banyak server di berbagai lokasi sehingga akses lebih cepat dan stabil."
  ],
  [
    "Untuk video daring yang diakses dari jaringan dengan kecepatan beragam, teknologi yang menyesuaikan kualitas video secara otomatis sesuai bandwidth pengguna adalah ...",
    "Adaptive bitrate streaming",
    ["Frame rate tetap", "Kompresi lossless", "Codec audio", "Resolusi tetap 4K"],
    "Adaptive bitrate streaming (misalnya HLS/DASH) mengubah kualitas video secara dinamis agar pemutaran lancar."
  ],
  [
    "Tim PTP mengembangkan konten pembelajaran berbasis kecerdasan artifisial generatif (misalnya gambar ilustrasi). Langkah yang paling bertanggung jawab adalah ...",
    "Memverifikasi akurasi konten, memeriksa ketentuan lisensi alat, menghindari bias, dan menandai penggunaan AI bila relevan",
    ["Menggunakan semua hasil AI tanpa pemeriksaan", "Mengklaim hasil AI sebagai foto dokumentasi asli", "Menggunakan wajah orang nyata tanpa izin", "Menghapus semua informasi sumber"],
    "Konten AI dapat mengandung kesalahan, bias, dan isu hak. Verifikasi dan transparansi diperlukan."
  ],
  [
    "Dalam pengembangan e-learning, tim membuat “template” tata letak dan gaya (style guide). Manfaat utama langkah ini adalah ...",
    "Menjamin konsistensi visual dan mempercepat produksi oleh berbagai anggota tim",
    ["Membatasi kreativitas tanpa manfaat", "Menggantikan storyboard", "Menghapus kebutuhan uji coba", "Mengurangi akurasi konten"],
    "Style guide dan template menyatukan standar visual sehingga produk konsisten meskipun dikerjakan banyak orang."
  ],
  [
    "Seorang PTP menyusun e-modul dengan prinsip “modul mandiri”. Karakteristik yang harus dipenuhi adalah ...",
    "Self-instructional, self-contained, stand-alone, adaptive, dan user-friendly",
    ["Bergantung pada penjelasan guru di setiap halaman", "Hanya berisi soal tanpa materi", "Memerlukan media lain agar dapat digunakan", "Tidak memiliki petunjuk"],
    "Modul yang baik memenuhi karakteristik self-instructional, self-contained, stand alone, adaptive, dan user friendly."
  ],
  [
    "Karakteristik e-modul “self-contained” berarti ...",
    "Seluruh materi dari satu unit kompetensi termuat dalam modul sehingga dapat dipelajari tuntas",
    ["Modul hanya dapat digunakan bersama modul lain", "Modul berisi petunjuk penggunaan saja", "Modul dapat digunakan tanpa perangkat", "Modul selalu interaktif"],
    "Self-contained berarti modul memuat seluruh materi yang diperlukan untuk mencapai kompetensi yang dituju."
  ],
  [
    "Tim PTP mengembangkan e-learning dengan fitur gamifikasi. Komponen teknis yang perlu disiapkan untuk mencatat poin dan lencana adalah ...",
    "Sistem pelacakan aktivitas dan aturan pemberian poin/lencana yang terintegrasi dengan LMS atau LRS",
    ["Hanya desain grafis lencana", "Hanya musik latar", "Hanya daftar hadir", "Hanya video pembuka"],
    "Gamifikasi memerlukan logika pelacakan dan aturan yang jelas agar penghargaan diberikan secara otomatis dan adil."
  ],
  [
    "Dalam pengembangan media pembelajaran berbasis audio-visual untuk anak usia dini, prinsip yang paling penting adalah ...",
    "Durasi pendek, visual sederhana dan cerah, bahasa yang sesuai usia, serta mengajak interaksi",
    ["Durasi panjang dengan banyak teks", "Visual rumit dan bertempo cepat", "Bahasa formal akademik", "Tanpa interaksi"],
    "Anak usia dini memiliki rentang perhatian pendek dan belajar melalui pengalaman konkret serta interaksi."
  ],
  [
    "Seorang PTP diminta mengembangkan media pembelajaran berbasis radio untuk daerah terpencil. Langkah pengembangan yang paling tepat adalah ...",
    "Menulis naskah dengan bahasa lisan sederhana, melibatkan penyiar lokal, dan menyediakan panduan guru pendamping",
    ["Menggunakan naskah buku teks tanpa adaptasi", "Menggunakan bahasa asing", "Menghilangkan musik dan efek suara", "Menyiarkan tanpa jadwal tetap"],
    "Radio pembelajaran efektif dengan naskah audio yang tepat, kedekatan budaya lokal, dan dukungan pendamping."
  ],
  [
    "Tim PTP mengembangkan modul cetak sebagai pendamping media digital. Prinsip tata letak modul cetak yang paling penting adalah ...",
    "Struktur jelas dengan penanda bagian, ilustrasi relevan, ruang untuk latihan, dan ukuran huruf terbaca",
    ["Teks padat tanpa jeda", "Ilustrasi dekoratif tanpa kaitan materi", "Margin sangat sempit", "Tanpa nomor halaman"],
    "Modul cetak efektif memerlukan organisasi visual yang jelas dan dukungan aktivitas belajar."
  ],
  [
    "Seorang PTP mengembangkan sumber belajar berbasis lingkungan (misalnya kebun sekolah). Konsep ini sesuai dengan pengertian sumber belajar ...",
    "By utilization, yaitu sumber yang sudah ada dan dimanfaatkan untuk keperluan pembelajaran",
    ["By design, yaitu sumber yang dirancang khusus untuk pembelajaran", "Hanya sumber berbentuk buku", "Hanya sumber berbentuk digital", "Sumber yang tidak dapat digunakan"],
    "AECT membedakan sumber belajar by design (dirancang khusus) dan by utilization (dimanfaatkan dari yang sudah ada)."
  ],
  [
    "Menurut AECT, sumber belajar dapat diklasifikasikan menjadi pesan, orang, bahan, alat, teknik, dan latar. Proyektor LCD termasuk kategori ...",
    "Alat (device)",
    ["Bahan (material)", "Pesan (message)", "Teknik (technique)", "Latar (setting)"],
    "Alat adalah perangkat keras untuk menyajikan pesan; bahan (software) adalah wadah pesan seperti video atau modul."
  ],
  [
    "Dalam klasifikasi sumber belajar AECT, video pembelajaran tentang fotosintesis termasuk kategori ...",
    "Bahan (material/software)",
    ["Alat (device/hardware)", "Orang (people)", "Latar (setting)", "Teknik (technique)"],
    "Bahan adalah perangkat lunak yang memuat pesan pembelajaran, seperti video, modul, dan program multimedia."
  ],
  [
    "Dalam klasifikasi sumber belajar AECT, museum yang dikunjungi siswa untuk belajar sejarah termasuk kategori ...",
    "Latar (setting/lingkungan)",
    ["Bahan", "Alat", "Pesan", "Teknik"],
    "Latar adalah lingkungan tempat pesan diterima, seperti museum, perpustakaan, dan laboratorium."
  ],
  [
    "Seorang guru mengundang petugas pemadam kebakaran sebagai narasumber dalam pembelajaran. Dalam klasifikasi sumber belajar, narasumber tersebut termasuk ...",
    "Orang (people)",
    ["Bahan", "Alat", "Latar", "Teknik"],
    "Orang yang menyimpan dan menyampaikan pesan, seperti guru, pakar, atau narasumber, termasuk sumber belajar kategori orang."
  ],
  [
    "Tim PTP mengembangkan konten pembelajaran berbasis aneka sumber. Makna “aneka sumber” yang paling tepat adalah ...",
    "Memanfaatkan beragam sumber belajar (orang, bahan, alat, lingkungan, media digital) secara terpadu untuk mencapai tujuan",
    ["Hanya menggunakan media digital", "Hanya menggunakan buku teks", "Menggunakan sumber sebanyak mungkin tanpa seleksi", "Mengganti guru dengan teknologi"],
    "Pembelajaran berbasis aneka sumber mengintegrasikan berbagai jenis sumber belajar secara terencana sesuai tujuan."
  ],
]
