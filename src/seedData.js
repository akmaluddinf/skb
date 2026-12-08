// 15 soal HOTS bawaan yang mencakup 7 materi pokok SKB PTP Ahli Pertama.
// Dipakai untuk mengisi IndexedDB saat kunjungan pertama atau setelah reset.

export const SEED_QUESTIONS = [
  {
    id: 1,
    topic: 'Regulasi Jabatan Fungsional PTP',
    question:
      'Rina, seorang PTP Ahli Pertama di BBGTK, memperoleh predikat kinerja "Sangat Baik" pada penilaian SKP tahunan periode Januari–Desember. Mengacu pada PermenPANRB Nomor 1 Tahun 2023, koefisien angka kredit tahunan jenjang Ahli Pertama adalah 12,5. Berapa angka kredit yang diperoleh Rina dari hasil konversi predikat kinerja tersebut?',
    options: {
      A: '12,5',
      B: '18,75',
      C: '25,0',
      D: '15,0',
      E: '9,375',
    },
    correctAnswer: 'B',
    explanation:
      'PermenPANRB 1/2023 menetapkan konversi predikat kinerja ke angka kredit: Sangat Baik = 150%, Baik = 100%, Butuh Perbaikan = 75%, Kurang = 50%, Sangat Kurang = 25% dari koefisien tahunan. Untuk Ahli Pertama: 150% × 12,5 = 18,75 (B). Opsi A adalah nilai untuk predikat "Baik", E untuk "Butuh Perbaikan" (75%), C adalah koefisien yang digandakan (tidak ada dasar hukumnya), sedangkan D bukan hasil perhitungan persentase manapun.',
  },
  {
    id: 2,
    topic: 'Regulasi Jabatan Fungsional PTP',
    question:
      'Seorang PTP Ahli Pertama yang baru menerima SK pengangkatan bertanya kepada atasannya tentang cara mengumpulkan angka kredit. Ia berencana menyusun DUPAK berisi rincian butir kegiatan yang telah dikerjakan setiap semester sebagaimana dilakukan seniornya beberapa tahun lalu. Berdasarkan ketentuan manajemen kinerja JF terbaru (PermenPANRB 1/2023), arahan yang paling tepat dari atasan adalah ...',
    options: {
      A: 'Tetap menyusun DUPAK per butir kegiatan karena PermenPANRB 28/2017 masih menjadi satu-satunya acuan penilaian angka kredit',
      B: 'Mengumpulkan sertifikat pelatihan sebanyak-banyaknya karena unsur penunjang kini menjadi penentu utama kenaikan jenjang',
      C: 'Menyusun SKP yang selaras dengan ekspektasi pimpinan dan tugas jabatan, karena angka kredit diperoleh dari konversi predikat kinerja hasil evaluasi SKP',
      D: 'Menunggu penilaian tim penilai angka kredit instansi pembina yang akan menghitung butir kegiatan secara otomatis',
      E: 'Mengajukan penilaian angka kredit langsung ke BKN tanpa melalui atasan langsung agar lebih objektif',
    },
    correctAnswer: 'C',
    explanation:
      'Sejak PermenPANRB 1/2023, angka kredit JF tidak lagi dihitung dari akumulasi butir kegiatan dalam DUPAK, melainkan dari konversi predikat kinerja hasil evaluasi SKP yang disusun bersama pimpinan (C). Opsi A keliru karena ketentuan penilaian angka kredit berbasis butir telah disesuaikan. B keliru karena pengembangan kompetensi bukan penentu utama. D dan E keliru karena penilaian kinerja dilakukan oleh pejabat penilai kinerja dalam organisasi, bukan dihitung otomatis per butir atau diajukan langsung ke BKN.',
  },
  {
    id: 3,
    topic: 'Analisis Pengembangan Teknologi Pembelajaran',
    question:
      'Kepala BBGTK meminta tim PTP merancang pelatihan daring karena tingkat penggunaan LMS oleh guru sasaran sangat rendah. Hasil wawancara dan observasi menunjukkan sebagian besar guru sebenarnya sudah mampu mengoperasikan LMS dengan baik saat pelatihan sebelumnya, tetapi sekolah mereka tidak memiliki koneksi internet yang stabil dan tidak ada kebijakan kepala sekolah yang mewajibkan penggunaan LMS. Kesimpulan analisis yang paling tepat adalah ...',
    options: {
      A: 'Kesenjangan kinerja bukan disebabkan kurangnya kompetensi, sehingga solusi utamanya adalah intervensi non-instruksional seperti perbaikan infrastruktur dan kebijakan',
      B: 'Perlu dirancang pelatihan lanjutan LMS tingkat mahir karena kompetensi guru belum memadai',
      C: 'Perlu dibuat video tutorial LMS yang lebih menarik agar guru termotivasi menggunakan LMS',
      D: 'Pelatihan sebelumnya gagal sehingga harus diulang dengan model desain instruksional yang berbeda',
      E: 'Guru sasaran tergolong laggards sehingga perlu diberi sanksi administratif',
    },
    correctAnswer: 'A',
    explanation:
      'Dalam analisis kinerja (performance/gap analysis, misalnya model Mager & Pipe), langkah kunci adalah memastikan apakah kesenjangan disebabkan kekurangan pengetahuan/keterampilan. Karena guru terbukti mampu, penyebabnya adalah faktor lingkungan (infrastruktur) dan insentif/kebijakan, sehingga solusinya non-instruksional (A). Opsi B, C, dan D tetap menawarkan solusi instruksional untuk masalah non-instruksional. Opsi E melompat ke kategori adopter tanpa dasar dan tidak menyelesaikan akar masalah.',
  },
  {
    id: 4,
    topic: 'Analisis Pengembangan Teknologi Pembelajaran',
    question:
      'Tim PTP akan mengembangkan bahan belajar mandiri untuk guru SD di daerah 3T. Analisis karakteristik pembelajar menunjukkan: 92% guru memiliki ponsel Android kelas menengah ke bawah, sinyal internet hanya tersedia di kecamatan, waktu belajar efektif hanya 15–20 menit di sela mengajar, dan sebagian besar lebih nyaman belajar melalui contoh praktik. Keputusan pemilihan media yang paling sesuai dengan hasil analisis tersebut adalah ...',
    options: {
      A: 'Webinar sinkron mingguan berdurasi 2 jam melalui konferensi video',
      B: 'Kursus daring di LMS yang mewajibkan akses daring penuh dan forum diskusi real-time',
      C: 'Modul cetak tebal berisi teori pedagogi yang dikirim per semester',
      D: 'Aplikasi VR imersif yang memerlukan headset khusus untuk simulasi kelas',
      E: 'Seri video microlearning berukuran kecil berisi contoh praktik yang dapat diunduh sekali lalu diputar luring di ponsel',
    },
    correctAnswer: 'E',
    explanation:
      'Pemilihan media harus didasarkan pada karakteristik pembelajar dan konteks. Video microlearning ringan yang dapat diputar luring (E) cocok dengan perangkat Android, keterbatasan sinyal, waktu belajar singkat, dan preferensi contoh praktik. Opsi A dan B menuntut koneksi stabil dan waktu panjang. C tidak sesuai preferensi belajar berbasis contoh dan durasi singkat. D tidak realistis karena kebutuhan perangkat khusus dan biaya.',
  },
  {
    id: 5,
    topic: 'Perancangan Sumber Belajar',
    question:
      'Tim PTP menggunakan model Dick & Carey untuk merancang pelatihan "Penyusunan Asesmen Diagnostik" bagi guru. Mereka telah merumuskan tujuan instruksional umum (instructional goal) secara jelas. Langkah yang semestinya dilakukan berikutnya menurut model tersebut adalah ...',
    options: {
      A: 'Langsung mengembangkan bahan ajar dan memilih media agar pelatihan cepat terlaksana',
      B: 'Melakukan analisis instruksional untuk mengidentifikasi keterampilan bawahan, bersamaan dengan analisis karakteristik pembelajar dan konteks',
      C: 'Menyusun instrumen tes acuan patokan sebelum menentukan keterampilan yang akan diajarkan',
      D: 'Melaksanakan evaluasi sumatif untuk mengukur efektivitas tujuan yang dirumuskan',
      E: 'Merevisi tujuan instruksional berdasarkan hasil uji coba lapangan',
    },
    correctAnswer: 'B',
    explanation:
      'Urutan model Dick & Carey: (1) identifikasi tujuan instruksional, (2) analisis instruksional dan (3) analisis pembelajar & konteks yang dilakukan paralel, (4) merumuskan tujuan performansi, (5) mengembangkan instrumen penilaian, (6) strategi, (7) bahan ajar, (8) evaluasi formatif, (9) revisi, (10) evaluasi sumatif. Jadi langkah berikutnya adalah B. Opsi A melompati analisis, C mendahului perumusan tujuan performansi, D dan E merupakan tahap akhir.',
  },
  {
    id: 6,
    topic: 'Perancangan Sumber Belajar',
    question:
      'Dalam proyek pembuatan multimedia interaktif "Literasi Numerasi Kelas 4", tim PTP telah menyelesaikan GBIM yang memuat identitas program, tujuan pembelajaran, pokok bahasan, dan sub-pokok bahasan. Penulis naskah mengeluh tidak dapat langsung menulis naskah karena belum ada uraian isi materi yang rinci dan terverifikasi ahli materi. Dokumen yang perlu disusun terlebih dahulu adalah ...',
    options: {
      A: 'Storyboard dengan sketsa tampilan setiap layar',
      B: 'Jabaran Materi (JM) yang menguraikan secara rinci isi setiap pokok bahasan dalam GBIM',
      C: 'Flowchart navigasi antar menu',
      D: 'Rencana produksi dan jadwal shooting',
      E: 'Instrumen evaluasi media untuk ahli media',
    },
    correctAnswer: 'B',
    explanation:
      'Alur perancangan media: GBIM → Jabaran Materi (JM) → naskah/flowchart → storyboard → produksi. JM menjabarkan isi materi setiap pokok bahasan GBIM secara rinci dan menjadi bahan baku penulisan naskah (B). Storyboard (A) dan flowchart (C) disusun berdasarkan naskah/JM, sedangkan D dan E berada pada tahap produksi dan evaluasi.',
  },
  {
    id: 7,
    topic: 'Perancangan Sumber Belajar',
    question:
      'Seorang guru yang didampingi PTP menerapkan model ASSURE. Sebelum kelas dimulai, guru menonton ulang video yang akan diputar, menyiapkan proyektor dan pengeras suara, mengatur tempat duduk siswa, lalu memberi pengantar tentang apa yang harus diperhatikan siswa selama menonton. Rangkaian kegiatan tersebut termasuk tahap ...',
    options: {
      A: 'Analyze Learners',
      B: 'State Objectives',
      C: 'Select Methods, Media, and Materials',
      D: 'Utilize Media and Materials',
      E: 'Evaluate and Revise',
    },
    correctAnswer: 'D',
    explanation:
      'Tahap Utilize Media and Materials dalam ASSURE mencakup prinsip 5P: Preview the materials, Prepare the materials, Prepare the environment, Prepare the learners, dan Provide the learning experience. Seluruh kegiatan guru pada kasus sesuai dengan tahap ini (D). Tahap Select (C) adalah memilih/memodifikasi/merancang media, bukan menyiapkan penggunaannya.',
  },
  {
    id: 8,
    topic: 'Pengembangan Sumber Belajar Berbasis Aneka Sumber',
    question:
      'BBGTK mengembangkan simulasi praktikum berbasis aplikasi mobile yang dapat dipakai guru secara luring di laboratorium, serta modul VR untuk pelatihan keselamatan kerja. Pimpinan meminta agar seluruh aktivitas belajar tersebut—termasuk yang terjadi di luar LMS—tetap terekam secara rinci (misalnya "guru menyelesaikan langkah titrasi ke-3 dalam 2 menit"). Standar yang paling tepat digunakan adalah ...',
    options: {
      A: 'SCORM 1.2 karena paling banyak didukung LMS',
      B: 'Mengunggah file video hasil rekaman layar ke LMS',
      C: 'SCORM 2004 dengan fitur sequencing',
      D: 'Formulir Google untuk laporan mandiri peserta',
      E: 'xAPI (Experience API) dengan Learning Record Store (LRS)',
    },
    correctAnswer: 'E',
    explanation:
      'xAPI merekam pengalaman belajar dalam format pernyataan actor–verb–object yang dikirim ke Learning Record Store, sehingga dapat melacak aktivitas di luar browser/LMS, termasuk aplikasi mobile luring (disinkronkan kemudian) dan VR (E). SCORM 1.2/2004 (A, C) hanya berjalan di dalam LMS berbasis browser dengan data pelacakan terbatas (status, skor, waktu). B dan D tidak menghasilkan data pelacakan otomatis yang rinci.',
  },
  {
    id: 9,
    topic: 'Pengembangan Sumber Belajar Berbasis Aneka Sumber',
    question:
      'Tim PTP menemukan modul OER berkualitas tentang pembelajaran berdiferensiasi berlisensi Creative Commons BY-NC-SA. Tim ingin menerjemahkan dan mengadaptasi modul itu untuk pelatihan guru gratis, sementara salah satu mitra mengusulkan agar hasil adaptasi dijual sebagai buku ber-ISBN untuk menambah PNBP. Sikap yang paling tepat adalah ...',
    options: {
      A: 'Adaptasi boleh dilakukan untuk kepentingan nonkomersial dengan mencantumkan atribusi dan membagikan hasilnya dengan lisensi yang sama; penjualan tidak diperbolehkan tanpa izin pemegang hak',
      B: 'Adaptasi dan penjualan diperbolehkan asalkan nama penulis asli dicantumkan',
      C: 'Adaptasi tidak diperbolehkan sama sekali karena lisensi melarang karya turunan',
      D: 'Hasil adaptasi boleh diberi lisensi baru yang lebih ketat (All Rights Reserved) karena sudah diterjemahkan',
      E: 'Modul boleh dijual asalkan harganya sebatas biaya cetak karena tidak mencari keuntungan',
    },
    correctAnswer: 'A',
    explanation:
      'BY = wajib atribusi; NC = hanya untuk tujuan nonkomersial; SA = karya turunan wajib dibagikan dengan lisensi yang sama. Jadi adaptasi untuk pelatihan gratis diperbolehkan, tetapi penjualan tidak (A). B mengabaikan klausul NC; C keliru karena tidak ada klausul ND (NoDerivatives); D melanggar SA; E tetap merupakan penggunaan komersial (penjualan) yang memerlukan izin pemegang hak.',
  },
  {
    id: 10,
    topic: 'Penerapan Model Pembelajaran Berbasis Teknologi',
    question:
      'Seorang guru menerapkan flipped classroom. Setelah tiga minggu, ia mendapati sebagian besar siswa tidak menonton video pra-kelas sehingga diskusi di kelas tidak berjalan dan guru akhirnya kembali berceramah. Rekomendasi PTP yang paling tepat untuk memperbaiki implementasi tersebut adalah ...',
    options: {
      A: 'Kembali ke pembelajaran konvensional karena flipped classroom tidak cocok untuk siswa Indonesia',
      B: 'Memperpanjang durasi video agar materi lebih lengkap',
      C: 'Mengulang isi video secara lengkap di awal kelas agar siswa yang belum menonton tidak tertinggal',
      D: 'Memecah video menjadi segmen pendek disertai kuis/pertanyaan pemantik terintegrasi, lalu merancang aktivitas kelas yang benar-benar menuntut penguasaan materi pra-kelas',
      E: 'Memberikan nilai nol bagi siswa yang tidak menonton tanpa mengubah desain pembelajaran',
    },
    correctAnswer: 'D',
    explanation:
      'Kunci keberhasilan flipped classroom adalah akuntabilitas pra-kelas dan keterkaitan erat antara aktivitas daring dan tatap muka. Video pendek dengan kuis tertanam serta aktivitas kelas yang mensyaratkan pemahaman pra-kelas meningkatkan keterlibatan (D). Opsi C justru memperkuat kebiasaan tidak menonton; B menambah beban kognitif; A menggeneralisasi secara keliru; E hanya hukuman tanpa memperbaiki desain.',
  },
  {
    id: 11,
    topic: 'Penerapan Model Pembelajaran Berbasis Teknologi',
    question:
      'Dalam pelatihan daring guru yang menerapkan gamifikasi, PTP menggunakan papan peringkat (leaderboard) global. Data menunjukkan 10 peserta teratas semakin aktif, tetapi 60% peserta di peringkat bawah berhenti berpartisipasi setelah minggu kedua. Perbaikan desain gamifikasi yang paling tepat adalah ...',
    options: {
      A: 'Menambah hadiah uang bagi peringkat pertama agar persaingan semakin ketat',
      B: 'Menghapus seluruh unsur gamifikasi karena terbukti tidak efektif',
      C: 'Mengganti fokus ke mekanik berbasis kemajuan personal seperti level, lencana capaian, dan leaderboard relatif/tim agar setiap peserta merasakan kompetensi dan kemajuan',
      D: 'Menampilkan nama peserta yang tidak aktif di beranda kelas sebagai bentuk teguran',
      E: 'Mempertahankan leaderboard global dan menambah frekuensi pengumuman peringkat',
    },
    correctAnswer: 'C',
    explanation:
      'Leaderboard global cenderung memotivasi peserta teratas dan menurunkan motivasi peserta di bawah (rasa tidak kompeten). Berdasarkan Self-Determination Theory, desain yang menumbuhkan rasa kompetensi, otonomi, dan keterhubungan—misalnya progres personal, lencana capaian, dan kompetisi tim—lebih inklusif (C). A dan E memperparah masalah, B membuang potensi gamifikasi, D bersifat mempermalukan dan kontraproduktif.',
  },
  {
    id: 12,
    topic: 'Difusi Hasil Pengembangan Teknologi Pembelajaran',
    question:
      'BBGTK akan mendiseminasikan platform asesmen digital baru ke 200 sekolah. Dana pendampingan intensif hanya cukup untuk 20 guru. Berdasarkan teori Difusi Inovasi Rogers, kelompok yang paling strategis dijadikan sasaran pendampingan awal agar adopsi menyebar luas di komunitas guru adalah ...',
    options: {
      A: 'Early adopters, karena mereka umumnya dihormati sebagai pemimpin opini (opinion leader) dan menjadi rujukan rekan sejawat',
      B: 'Innovators, karena merekalah yang paling cepat mencoba teknologi baru',
      C: 'Laggards, karena kelompok ini paling membutuhkan bantuan',
      D: 'Late majority, karena jumlahnya paling besar',
      E: 'Guru yang dipilih acak agar adil',
    },
    correctAnswer: 'A',
    explanation:
      'Menurut Rogers, early adopters memiliki derajat opinion leadership tertinggi dan terintegrasi dengan sistem sosial lokal, sehingga keberhasilan mereka menjadi contoh bagi early majority (A). Innovators (B) cenderung kosmopolit dan sering dianggap "berbeda" sehingga kurang dirujuk rekan. Laggards (C) dan late majority (D) mengadopsi setelah inovasi terbukti luas, sehingga tidak efektif sebagai pemicu. Pemilihan acak (E) mengabaikan struktur jaringan sosial.',
  },
  {
    id: 13,
    topic: 'Difusi Hasil Pengembangan Teknologi Pembelajaran',
    question:
      'Saat bimbingan teknis aplikasi rapor digital, banyak guru menyatakan sebenarnya tertarik, tetapi khawatir data siswa hilang jika langsung dipakai untuk rapor semester berjalan. Mereka meminta kesempatan "mencoba dulu tanpa risiko". Atribut inovasi yang perlu diperkuat PTP dan strategi yang sesuai adalah ...',
    options: {
      A: 'Relative advantage, dengan menunjukkan data penghematan waktu',
      B: 'Complexity, dengan menyederhanakan seluruh fitur aplikasi',
      C: 'Observability, dengan memasang spanduk sosialisasi di sekolah',
      D: 'Compatibility, dengan menyesuaikan aplikasi dengan nilai budaya sekolah',
      E: 'Trialability, dengan menyediakan akun sandbox berisi data simulasi untuk uji coba terbatas sebelum digunakan secara resmi',
    },
    correctAnswer: 'E',
    explanation:
      'Trialability adalah sejauh mana inovasi dapat diujicobakan dalam skala terbatas. Kekhawatiran guru untuk "mencoba tanpa risiko" menunjukkan perlunya penguatan trialability, misalnya melalui lingkungan sandbox (E). Opsi lain merupakan atribut yang valid tetapi tidak menjawab kebutuhan spesifik yang diungkapkan guru.',
  },
  {
    id: 14,
    topic: 'Pengendalian dan Evaluasi Penerapan Model Pembelajaran Berbasis Teknologi',
    question:
      'Prototipe multimedia interaktif baru saja selesai ditelaah ahli materi dan ahli media. Tim PTP kemudian meminta tiga siswa dengan kemampuan rendah, sedang, dan tinggi untuk mencoba media satu per satu sambil didampingi, mencatat bagian yang membingungkan, kesalahan ketik, dan kendala navigasi. Kegiatan evaluasi formatif tersebut disebut ...',
    options: {
      A: 'Field trial',
      B: 'Small group evaluation',
      C: 'Alpha testing oleh tim pengembang internal',
      D: 'One-to-one evaluation',
      E: 'Evaluasi sumatif',
    },
    correctAnswer: 'D',
    explanation:
      'Dalam model evaluasi formatif Tessmer maupun Dick & Carey, setelah expert review dilakukan one-to-one evaluation dengan sekitar 1–3 pembelajar yang mewakili kemampuan berbeda, secara individual dan didampingi, untuk menemukan kesalahan yang jelas (D). Small group (B) melibatkan sekitar 8–20 peserta, field trial (A) dalam kondisi kelas nyata, alpha testing (C) dilakukan internal pengembang, dan evaluasi sumatif (E) menilai efektivitas akhir.',
  },
  {
    id: 15,
    topic: 'Pengendalian dan Evaluasi Penerapan Model Pembelajaran Berbasis Teknologi',
    question:
      'Tiga bulan setelah pelatihan "Pembelajaran Berbasis Proyek", tim PTP mengunjungi sekolah peserta, mengobservasi pembelajaran di kelas, dan mewawancarai kepala sekolah tentang sejauh mana guru menerapkan sintaks PjBL dalam mengajar. Menurut model Kirkpatrick, evaluasi tersebut berada pada level ...',
    options: {
      A: 'Level 1 – Reaction',
      B: 'Level 2 – Learning',
      C: 'Level 3 – Behavior',
      D: 'Level 4 – Results',
      E: 'Level 5 – Return on Investment',
    },
    correctAnswer: 'C',
    explanation:
      'Level 3 (Behavior) mengukur transfer hasil pelatihan ke perilaku kerja nyata, biasanya beberapa waktu setelah pelatihan melalui observasi dan wawancara atasan (C). Level 1 mengukur kepuasan, Level 2 peningkatan pengetahuan/keterampilan (misalnya pre-post test), Level 4 dampak terhadap organisasi (misalnya peningkatan hasil belajar siswa). Level 5 (ROI) merupakan tambahan Phillips, bukan bagian asli model Kirkpatrick.',
  },
]
