// Ringkasan materi cepat (cheat sheet) SKB PTP Ahli Pertama.
// Format blok: h (subjudul), p (paragraf), list, steps (langkah berlabel), table, box (tone: tip | trap | note).
// Teks mendukung **tebal**. Bagian regulasi bersumber dari teks resmi PermenPANRB 28/2017, 3/2021, dan 1/2023.

export const MATERI = [
  {
    id: 'desain',
    nav: 'Desain Instruksional',
    no: 1,
    title: 'Model Desain Instruksional',
    short: 'ADDIE • ASSURE • Dick & Carey',
    topics: ['Perancangan Sumber Belajar', 'Analisis Pengembangan Teknologi Pembelajaran'],
    intro: 'Soal SKB biasanya berupa kasus: "kegiatan X termasuk tahap apa?" Kuncinya adalah mengenali **keluaran (output)** setiap tahap, bukan sekadar hafal singkatan.',
    blocks: [
      { type: 'h', text: 'ADDIE — kerangka paling umum' },
      {
        type: 'steps',
        items: [
          { k: 'A', t: 'Analysis (Analisis)', d: 'Analisis kebutuhan (needs assessment), kesenjangan kinerja (performance gap), karakteristik peserta, konteks, dan materi/tugas. **Output:** laporan analisis dan tujuan umum.' },
          { k: 'D', t: 'Design (Desain)', d: 'Merumuskan tujuan pembelajaran, strategi dan urutan materi, rancangan asesmen, serta cetak biru media: **GBIM, jabaran materi (JM), flowchart, storyboard**. **Output:** rancangan.' },
          { k: 'D', t: 'Development (Pengembangan)', d: 'Memproduksi aset nyata (video, animasi, e-modul, aplikasi), merakit, previu/review ahli, dan uji coba prototipe. **Output:** produk siap diterapkan.' },
          { k: 'I', t: 'Implementation (Implementasi)', d: 'Menerapkan produk kepada pembelajar, menyiapkan lingkungan/LMS, dan melatih fasilitator atau guru.' },
          { k: 'E', t: 'Evaluation (Evaluasi)', d: '**Formatif** selama proses, untuk perbaikan produk. **Sumatif** setelah produk diterapkan, untuk menilai efektivitas dan memutuskan kelanjutan program.' },
        ],
      },
      { type: 'box', tone: 'trap', title: 'Jebakan soal', text: 'ADDIE yang baik **tidak linear kaku**: evaluasi formatif dan revisi dilakukan di setiap tahap. Storyboard adalah keluaran tahap **Design**; produksi video adalah tahap **Development**.' },

      { type: 'h', text: 'ASSURE — integrasi media & teknologi di kelas' },
      {
        type: 'steps',
        items: [
          { k: 'A', t: 'Analyze learners', d: 'Karakteristik umum, kompetensi awal (entry competencies), dan gaya belajar peserta.' },
          { k: 'S', t: 'State standards & objectives', d: 'Merumuskan tujuan dengan rumus **ABCD**: Audience (sasaran), Behavior (perilaku, kata kerja operasional), Condition (kondisi/alat saat kinerja ditunjukkan), Degree (kriteria ketuntasan).' },
          { k: 'S', t: 'Select strategies, technology, media & materials', d: 'Memilih bahan yang sudah ada, memodifikasinya, atau merancang yang baru.' },
          { k: 'U', t: 'Utilize technology, media & materials', d: 'Langkah **5P**: Preview (meninjau), Prepare materials (menyiapkan bahan), Prepare environment (menyiapkan lingkungan), Prepare learners (menyiapkan peserta), Provide the learning experience (menyajikan pengalaman belajar).' },
          { k: 'R', t: 'Require learner participation', d: 'Peserta aktif berlatih dan berinteraksi dengan media, serta mendapat umpan balik.' },
          { k: 'E', t: 'Evaluate & revise', d: 'Menilai hasil belajar dan efektivitas media/strategi, lalu merevisi.' },
        ],
      },
      { type: 'box', tone: 'tip', title: 'Contoh tujuan ABCD', text: '"Diberikan video simulasi K3 (**C**), peserta pelatihan (**A**) dapat mengurutkan lima langkah evakuasi (**B**) tanpa kesalahan (**D**)."' },

      { type: 'h', text: 'Dick & Carey — pendekatan sistem (10 langkah)' },
      {
        type: 'steps',
        items: [
          { k: '1', t: 'Mengidentifikasi tujuan pembelajaran', d: 'Tujuan umum (instructional goals).' },
          { k: '2', t: 'Melakukan analisis instruksional', d: 'Menguraikan keterampilan dan subketerampilan yang dibutuhkan.' },
          { k: '3', t: 'Menganalisis pembelajar dan konteks', d: 'Berjalan paralel dengan langkah 2.' },
          { k: '4', t: 'Merumuskan tujuan kinerja', d: 'Tujuan khusus yang terukur (performance objectives).' },
          { k: '5', t: 'Mengembangkan instrumen asesmen', d: 'Tes acuan kriteria, disusun **sebelum** strategi dan materi.' },
          { k: '6', t: 'Mengembangkan strategi pembelajaran', d: 'Kegiatan pra-pembelajaran, penyajian, partisipasi, asesmen, dan tindak lanjut.' },
          { k: '7', t: 'Mengembangkan dan memilih materi', d: 'Bahan ajar dan media.' },
          { k: '8', t: 'Merancang dan melakukan evaluasi formatif', d: 'Tiga tahap: **perorangan (one-to-one)**, **kelompok kecil**, dan **uji lapangan**.' },
          { k: '9', t: 'Merevisi pembelajaran', d: 'Berdasarkan data formatif; hasilnya diumpankan kembali ke langkah-langkah sebelumnya.' },
          { k: '10', t: 'Merancang dan melakukan evaluasi sumatif', d: 'Menilai nilai/efektivitas program; umumnya oleh evaluator eksternal dan dianggap di luar inti proses desain.' },
        ],
      },
      { type: 'box', tone: 'trap', title: 'Jebakan soal', text: 'Pada Dick & Carey, **instrumen asesmen disusun sebelum strategi dan materi**. Evaluasi formatif bertahap: perorangan → kelompok kecil → uji lapangan.' },

      { type: 'h', text: 'Perbandingan singkat' },
      {
        type: 'table',
        head: ['Model', 'Paling cocok untuk', 'Ciri khas'],
        rows: [
          ['ADDIE', 'Kerangka umum pengembangan program/media', '5 tahap; evaluasi di setiap tahap'],
          ['ASSURE', 'Guru/fasilitator yang mengintegrasikan media di kelas', 'Tujuan ABCD; langkah 5P saat memakai media'],
          ['Dick & Carey', 'Desain sistemik yang rinci', 'Asesmen sebelum strategi; formatif 3 tahap'],
        ],
      },
      {
        type: 'list',
        title: 'Model lain yang kadang muncul',
        items: [
          '**4D** (Thiagarajan): Define, Design, Develop, Disseminate. Sering dipakai dalam penelitian pengembangan.',
          '**Kemp**: model melingkar dengan elemen yang saling terkait; perancang boleh mulai dari elemen mana pun.',
          '**SAM** (Successive Approximation Model): iteratif dan cepat, berbasis prototipe berulang.',
        ],
      },
    ],
  },

  {
    id: 'teori',
    nav: 'Teori Belajar',
    no: 2,
    title: 'Empat Aliran Teori Belajar',
    short: 'Behavioristik • Kognitivistik • Konstruktivistik • Konektivisme',
    topics: ['Perancangan Sumber Belajar', 'Penerapan Model Pembelajaran Berbasis Teknologi'],
    intro: 'Dalam soal studi kasus, aliran teori biasanya tidak disebut langsung. Kenali dari **kata kunci kegiatannya**.',
    blocks: [
      {
        type: 'table',
        head: ['Aliran', 'Tokoh', 'Hakikat belajar', 'Kata kunci di soal'],
        rows: [
          ['**Behavioristik**', 'Thorndike, Pavlov, Watson, Skinner', 'Perubahan perilaku yang teramati akibat hubungan stimulus–respons dan penguatan', 'Drill and practice, penguatan (reinforcement), hadiah/hukuman, umpan balik segera, langkah kecil, hafalan, pembelajaran terprogram'],
          ['**Kognitivistik**', 'Ausubel, Bruner, Gagne, (Piaget)', 'Proses mental internal: mengolah, menyimpan, dan mengambil informasi dari memori', 'Pemrosesan informasi, skema, advance organizer, peta konsep, belajar bermakna, beban kognitif (cognitive load)'],
          ['**Konstruktivistik**', 'Piaget (personal), Vygotsky (sosial)', 'Pembelajar membangun sendiri pengetahuannya melalui pengalaman dan interaksi sosial', 'Pemecahan masalah (PBL), proyek (PjBL), inkuiri, simulasi, studi kasus, kolaborasi, scaffolding, ZPD'],
          ['**Konektivisme**', 'George Siemens, Stephen Downes', 'Pengetahuan tersebar dalam jaringan (orang, sumber, teknologi); belajar = membangun dan merawat koneksi', 'Jejaring belajar (PLN), komunitas daring, MOOC, kurasi informasi, literasi digital, "tahu di mana mencarinya"'],
        ],
      },
      { type: 'h', text: 'Tokoh dan konsep yang sering ditanyakan' },
      {
        type: 'list',
        items: [
          '**Skinner** — operant conditioning; dasar pembelajaran terprogram dan CAI tutorial/drill.',
          '**Pavlov** — classical conditioning. **Thorndike** — law of effect, law of exercise, law of readiness.',
          '**Ausubel** — belajar bermakna; **advance organizer** di awal pelajaran mengaitkan materi baru dengan pengetahuan awal.',
          '**Bruner** — discovery learning; tahap representasi **enaktif → ikonik → simbolik**; kurikulum spiral.',
          '**Gagne** — sembilan peristiwa pembelajaran (lihat di bawah) dan hierarki belajar.',
          '**Piaget** — asimilasi, akomodasi, ekuilibrasi; tahap perkembangan kognitif. Dibahas di kognitivistik (teori perkembangan) maupun konstruktivistik (konstruktivisme personal).',
          '**Vygotsky** — Zone of Proximal Development (**ZPD**), **scaffolding** (bantuan bertahap yang dikurangi), More Knowledgeable Other.',
          '**Sweller** — teori beban kognitif: intrinsik, ekstrinsik (extraneous), dan germane.',
        ],
      },
      {
        type: 'steps',
        title: '9 peristiwa pembelajaran Gagne',
        items: [
          { k: '1', t: 'Menarik perhatian', d: '' },
          { k: '2', t: 'Menyampaikan tujuan', d: '' },
          { k: '3', t: 'Mengingatkan materi prasyarat', d: '' },
          { k: '4', t: 'Menyajikan materi', d: '' },
          { k: '5', t: 'Memberikan bimbingan belajar', d: '' },
          { k: '6', t: 'Memancing kinerja (latihan)', d: '' },
          { k: '7', t: 'Memberikan umpan balik', d: '' },
          { k: '8', t: 'Menilai kinerja', d: '' },
          { k: '9', t: 'Meningkatkan retensi dan transfer', d: '' },
        ],
      },
      { type: 'box', tone: 'trap', title: 'Jebakan soal', text: '**Penguatan negatif bukan hukuman.** Penguatan negatif menghilangkan stimulus yang tidak menyenangkan agar perilaku meningkat (misalnya tugas tambahan dihapus bila peserta tuntas). Hukuman bertujuan menurunkan perilaku.' },
      {
        type: 'table',
        title: 'Trik cepat membaca soal',
        head: ['Jika kasusnya menonjolkan…', 'Kemungkinan besar'],
        rows: [
          ['Latihan berulang, poin/lencana, umpan balik benar–salah seketika', 'Behavioristik'],
          ['Mengaitkan dengan pengetahuan awal, peta konsep, mengurangi beban memori', 'Kognitivistik'],
          ['Peserta memecahkan masalah nyata, berdiskusi, dibantu bertahap', 'Konstruktivistik'],
          ['Peserta mencari, menyaring, dan menghubungkan sumber di jaringan/komunitas daring', 'Konektivisme'],
        ],
      },
    ],
  },

  {
    id: 'mayer',
    nav: 'Prinsip Mayer',
    no: 3,
    title: '12 Prinsip Multimedia Mayer',
    short: 'Cognitive Theory of Multimedia Learning',
    topics: ['Pengembangan Sumber Belajar Berbasis Aneka Sumber', 'Perancangan Sumber Belajar'],
    intro: 'Dasarnya tiga asumsi: **saluran ganda** (visual dan verbal diproses terpisah), **kapasitas terbatas** (memori kerja cepat penuh), dan **pemrosesan aktif**. Ke-12 prinsip dikelompokkan menurut jenis beban yang diatur.',
    blocks: [
      { type: 'h', text: 'A. Mengurangi pemrosesan yang tidak perlu (extraneous)' },
      {
        type: 'steps',
        items: [
          { k: '1', t: 'Coherence (Koherensi)', d: 'Buang kata, gambar, suara, atau musik latar yang tidak relevan. Lebih sedikit, lebih baik.' },
          { k: '2', t: 'Signaling (Pemberian isyarat)', d: 'Tonjolkan informasi penting: judul, panah, warna, cetak tebal, penekanan suara.' },
          { k: '3', t: 'Redundancy (Redundansi)', d: 'Gambar + narasi lebih baik daripada gambar + narasi + teks layar yang sama persis.' },
          { k: '4', t: 'Spatial contiguity (Kedekatan ruang)', d: 'Letakkan teks/label berdekatan dengan bagian gambar yang dijelaskan.' },
          { k: '5', t: 'Temporal contiguity (Kedekatan waktu)', d: 'Sajikan narasi dan animasi yang berkaitan secara bersamaan, bukan bergantian.' },
        ],
      },
      { type: 'h', text: 'B. Mengelola pemrosesan esensial' },
      {
        type: 'steps',
        items: [
          { k: '6', t: 'Segmenting (Segmentasi)', d: 'Pecah materi panjang menjadi bagian pendek yang lajunya dikendalikan pengguna (tombol "lanjut").' },
          { k: '7', t: 'Pre-training (Pelatihan awal)', d: 'Kenalkan nama dan ciri konsep kunci sebelum materi utama.' },
          { k: '8', t: 'Modality (Modalitas)', d: 'Gambar + narasi lisan lebih baik daripada gambar + teks tertulis di layar.' },
        ],
      },
      { type: 'h', text: 'C. Mendorong pemrosesan generatif (makna)' },
      {
        type: 'steps',
        items: [
          { k: '9', t: 'Multimedia', d: 'Kata + gambar lebih baik daripada kata saja.' },
          { k: '10', t: 'Personalization (Personalisasi)', d: 'Gaya bahasa percakapan ("Anda", "kita") lebih baik daripada gaya formal.' },
          { k: '11', t: 'Voice (Suara)', d: 'Narasi suara manusia yang ramah lebih baik daripada suara mesin.' },
          { k: '12', t: 'Image (Gambar narator)', d: 'Menampilkan wajah/gambar narator di layar tidak otomatis meningkatkan hasil belajar.' },
        ],
      },
      { type: 'box', tone: 'trap', title: 'Redundancy vs Modality', text: '**Modality**: ganti teks layar dengan narasi. **Redundancy**: jangan menambahkan teks layar yang identik saat sudah ada narasi. Teks singkat berupa istilah kunci tetap boleh, dan teks/caption tetap diperlukan untuk aksesibilitas (misalnya peserta tunarungu).' },
      { type: 'box', tone: 'trap', title: 'Spatial vs Temporal', text: '**Spatial** = dekat secara letak (ruang di layar). **Temporal** = dekat secara waktu (muncul bersamaan).' },
      { type: 'box', tone: 'note', title: 'Catatan', text: 'Prinsip-prinsip ini paling kuat untuk pembelajar pemula. Pada pembelajar yang sudah mahir, bantuan berlebihan dapat justru menghambat (expertise reversal effect).' },
    ],
  },

  {
    id: 'regulasi',
    nav: 'Regulasi PTP',
    no: 4,
    title: 'Regulasi Jabatan PTP',
    short: 'PermenPANRB 28/2017 • 3/2021 • 1/2023',
    topics: ['Regulasi Jabatan Fungsional PTP'],
    intro: 'Soal regulasi sering menguji **batas kewenangan antarjenjang**. Menurut teks resmi PermenPANRB 28/2017, pembeda utama antarjenjang adalah **jenis media/model** yang ditangani, bukan sekadar "sederhana" atau "kompleks".',
    blocks: [
      { type: 'h', text: 'Identitas jabatan (PermenPANRB 28/2017)' },
      {
        type: 'list',
        items: [
          'Rumpun **pendidikan lainnya**; kategori **keahlian**; jabatan karier PNS.',
          'Kedudukan: **pelaksana teknis fungsional** di bidang pengembangan teknologi pembelajaran pada Instansi Pusat dan Daerah.',
          'Tugas (Pasal 5): **analisis dan pengkajian, perancangan, produksi, implementasi, pengendalian, dan evaluasi** untuk pengembangan teknologi pembelajaran.',
          'Unsur utama: **pendidikan, pengembangan teknologi pembelajaran, pengembangan profesi**. Seminar, organisasi profesi, Tim Penilai, dan penghargaan termasuk unsur **penunjang**.',
          'Instansi Pembina: Kementerian Pendidikan dan Kebudayaan (kini kementerian yang menangani urusan pendidikan). Organisasi profesi: **APTPI**, dan PTP **wajib** menjadi anggotanya.',
        ],
      },
      { type: 'h', text: 'Pembeda jenjang (Pasal 7)' },
      {
        type: 'table',
        head: ['Jenjang', 'Pangkat/golongan', 'Lingkup media/model', 'Kegiatan khas'],
        rows: [
          ['**Ahli Pertama**', 'Penata Muda III/a – Penata Muda Tk. I III/b', 'Media **sederhana, audio, video, multimedia, multimedia interaktif, modul**', 'Analisis kebutuhan, rancangan, GBIM, JM/flowchart/storyboard, naskah, rembuk naskah, previu, uji coba prototipa, pemanfaatan, dan evaluasi pemanfaatan media'],
          ['**Ahli Muda**', 'Penata III/c – Penata Tk. I III/d', '**Hypermedia**', '**Menyutradarai/memimpin/menyelia produksi** semua jenis media; studi kelayakan pengembangan sebagai **anggota tim**'],
          ['**Ahli Madya**', 'Pembina IV/a – Pembina Utama Muda IV/c', '**E-pembelajaran** (model dan aplikasi)', '**Memimpin pembuatan aplikasi pembelajaran berbasis TIK**; studi kelayakan sebagai **ketua tim**'],
          ['**Ahli Utama**', 'Pembina Utama Madya IV/d – Pembina Utama IV/e', '**Pembelajaran kompleks** dan **inovasi teknologi pembelajaran**', 'Analisis, rancangan, pengendalian, dan evaluasi model kompleks/inovasi'],
        ],
      },
      { type: 'h', text: '43 uraian kegiatan Ahli Pertama (dikelompokkan)' },
      {
        type: 'table',
        head: ['Butir', 'Kelompok', 'Isi'],
        rows: [
          ['1', 'Analisis', 'Menganalisis kebutuhan teknologi pembelajaran berdasarkan kurikulum (sesuai jenis, jalur, jenjang pendidikan)'],
          ['2–7', 'Perancangan', 'Rancangan model/aplikasi, standar layanan, pedoman pengelolaan, petunjuk pelaksanaan/pemanfaatan, **GBIM**, rancangan **JM/flowchart/storyboard**'],
          ['8–13', 'Naskah', 'Naskah media sederhana, audio, video, multimedia, multimedia interaktif, dan modul'],
          ['14–17', 'Rembuk naskah', 'Script conference untuk produksi audio, video, multimedia, multimedia interaktif (**tidak** untuk media sederhana dan modul)'],
          ['18–22', 'Previu', 'Meninjau hasil produksi media sederhana, audio, video, multimedia, multimedia interaktif'],
          ['23–28', 'Uji coba prototipa', 'Keenam jenis media, termasuk modul'],
          ['29–32', 'Bahan penyerta', 'Naskah bahan penyerta media audio, video, multimedia, multimedia interaktif'],
          ['33–39', 'Pemanfaatan', 'Studi kelayakan pemanfaatan, perintisan, orientasi, pembimbingan pendidik/tenaga kependidikan, layanan konsultasi, fasilitasi, sosialisasi model'],
          ['40', 'Pengendalian', 'Mengendalikan/memantau sistem model pembelajaran terhadap pemanfaatan media'],
          ['41–43', 'Evaluasi', 'Menyusun desain evaluasi → menyusun instrumen → melakukan evaluasi pemanfaatan media'],
        ],
      },
      { type: 'box', tone: 'tip', title: 'Urutan logis pengembangan media (Ahli Pertama)', text: 'Analisis kebutuhan → GBIM → JM/storyboard → naskah → **rembuk naskah** (sebelum produksi) → produksi → **previu** (oleh tim ahli, sebelum uji coba) → **uji coba prototipa** (kepada pengguna sasaran).' },
      { type: 'box', tone: 'trap', title: 'Jebakan soal', text: 'Ahli Pertama **tidak** menyutradarai produksi; itu kegiatan Ahli Muda. "Studi kelayakan **pemanfaatan** media" adalah kegiatan Ahli Pertama, sedangkan "studi kelayakan **pengembangan** teknologi pembelajaran" adalah Ahli Muda (anggota tim) atau Ahli Madya (ketua tim).' },
      { type: 'h', text: 'Aturan lintas jenjang' },
      {
        type: 'list',
        items: [
          '**Pasal 9**: bila unit kerja tidak memiliki PTP jenjang yang sesuai, PTP **satu tingkat di atas atau di bawah** dapat mengerjakannya berdasarkan **penugasan tertulis** pimpinan unit kerja.',
          '**Pasal 10** (ketentuan asli): angka kredit **80%** untuk tugas satu tingkat di atas, **100%** untuk tugas satu tingkat di bawah. Sistem per butir ini kemudian diganti PermenPANRB 1/2023.',
        ],
      },
      { type: 'box', tone: 'note', title: 'Mana yang masih berlaku?', text: 'Sejak **1 Juli 2023**, PermenPANRB 1/2023 (Pasal 62) **mencabut** ketentuan butir kegiatan dan angka kreditnya, unsur penunjang, tim penilai, pengangkatan, serta kenaikan pangkat/jenjang dalam 28/2017. Peraturan 28/2017 sendiri **tidak dicabut seluruhnya** (misalnya nama jabatan dan tugas jabatan). Bila soal menyebut "menurut 28/2017", jawab sesuai isi 28/2017; bila menanyakan angka kredit atau kenaikan jenjang saat ini, pakai 1/2023.' },
      { type: 'h', text: 'Pengangkatan' },
      {
        type: 'list',
        items: [
          'Empat cara: **pengangkatan pertama, perpindahan dari jabatan lain, penyesuaian (inpassing), promosi**.',
          'Pendidikan paling rendah **S1/D-IV** bidang pendidikan, teknologi informasi/komputer, komunikasi/media, atau seni.',
          'Uji kompetensi mencakup kompetensi **teknis, manajerial, dan sosial kultural**.',
          '28/2017: CPNS yang sudah diangkat PNS dan lulus uji kompetensi diangkat dalam JF PTP **paling lama 1 tahun**.',
          '28/2017: wajib lulus **diklat fungsional paling lama 3 tahun** setelah pengangkatan pertama; bila tidak, diberhentikan dari jabatan (bukan dari PNS).',
          'Perpindahan dari jabatan lain: pengalaman paling sedikit 2 tahun; usia maksimal **53 tahun** (Ahli Pertama dan Muda), **55** (Madya), **60** (Utama, bagi yang telah menduduki JPT). Antar-JF ahli utama: paling tinggi **63**.',
          'SK pengangkatan (1/2023 Pasal 31): **PPK atas usulan PyB** untuk semua jenjang, kecuali **Ahli Utama oleh Presiden** atas usulan PPK. Setiap pejabat fungsional wajib dilantik dan diambil sumpah.',
        ],
      },
      {
        type: 'table',
        title: 'Syarat predikat kinerja (PermenPANRB 1/2023)',
        head: ['Jalur', 'Predikat paling rendah', 'Uji kompetensi'],
        rows: [
          ['Pengangkatan pertama', 'Baik, 1 tahun terakhir', 'Tidak disebut dalam Pasal 13'],
          ['Perpindahan dari jabatan lain', 'Baik, 2 tahun terakhir', 'Wajib lulus'],
          ['Penyesuaian', 'Baik, 2 tahun terakhir', 'Tidak disebut dalam Pasal 23'],
          ['Promosi ke dalam JF (diagonal)', '**Sangat Baik**, 2 tahun terakhir', 'Wajib lulus'],
          ['Kenaikan jenjang (vertikal)', 'Baik, 1 tahun terakhir', 'Wajib lulus, **setelah** angka kredit terpenuhi'],
        ],
      },
      {
        type: 'table',
        title: 'Arah perpindahan',
        head: ['Jenis', 'Arti', 'Contoh'],
        rows: [
          ['**Horizontal**', 'Ke posisi setara', 'Guru Ahli Pertama → PTP Ahli Pertama; pengawas → Ahli Muda; administrator → Ahli Madya'],
          ['**Vertikal**', 'Naik di dalam satu kelompok JF', 'Ahli Pertama → Ahli Muda'],
          ['**Diagonal**', 'Naik antarkelompok JA, JF, JPT', 'Ahli Pertama → pengawas; pengawas → Ahli Madya'],
        ],
      },
      { type: 'h', text: 'Standar kompetensi (PermenPANRB 3/2021)' },
      {
        type: 'list',
        items: [
          'Tiga komponen: **identitas jabatan, kompetensi jabatan, persyaratan jabatan**.',
          '**6 kompetensi teknis**: analisis pengembangan teknologi pembelajaran; perancangan; pengembangan; penerapan model pembelajaran berbasis teknologi; difusi hasil pengembangan; pengendalian dan evaluasi. Inilah dasar materi pokok SKB.',
          '**8 kompetensi manajerial**: integritas, kerja sama, komunikasi, orientasi pada hasil, pelayanan publik, pengembangan diri dan orang lain, mengelola perubahan, pengambilan keputusan.',
          'Kompetensi **sosial kultural**: perekat bangsa.',
          'Ahli Pertama: semua kompetensi manajerial **level 2**; kompetensi teknis level 2, kecuali **difusi** serta **pengendalian dan evaluasi** yang **level 3**.',
          'Ikhtisar jabatan Ahli Pertama berfokus pada **media pembelajaran**; Diklat Fungsional PTP Ahli Pertama bersifat **mutlak**.',
        ],
      },
      { type: 'h', text: 'Angka kredit (PermenPANRB 1/2023)' },
      {
        type: 'table',
        head: ['Predikat kinerja tahunan', 'Konversi', 'Ahli Pertama (koefisien 12,5)'],
        rows: [
          ['Sangat Baik', '150%', '18,75'],
          ['Baik', '100%', '12,5'],
          ['Butuh Perbaikan', '75%', '9,375'],
          ['Kurang', '50%', '6,25'],
          ['Sangat Kurang', '25%', '3,125'],
        ],
      },
      {
        type: 'list',
        items: [
          'Koefisien tahunan: Ahli Pertama **12,5**; Ahli Muda **25**; Ahli Madya **37,5**; Ahli Utama **50**.',
          'Kebutuhan angka kredit Ahli Pertama: **50** untuk kenaikan pangkat (III/a → III/b), **100** untuk kenaikan jenjang ke Ahli Muda.',
          'Kenaikan jenjang juga mensyaratkan **lulus uji kompetensi**, predikat paling rendah **Baik** 1 tahun terakhir, dan **tersedianya kebutuhan jabatan**.',
          'Konversi dan penetapan angka kredit dilakukan oleh **Pejabat Penilai Kinerja** (atasan langsung, paling rendah pejabat pengawas), bukan tim penilai.',
          'Tambahan dari **ijazah lebih tinggi**: 25% × angka kredit kenaikan pangkat, satu kali, dengan predikat paling rendah Baik. Ahli Pertama: 25% × 50 = **12,5**.',
          'Bila syarat pangkat dan jenjang terpenuhi bersamaan: **jenjang dulu, baru pangkat**. Bila lowongan jenjang belum ada, kenaikan pangkat satu tingkat tetap dapat diberikan.',
          'Kelebihan angka kredit dapat dipakai untuk kenaikan pangkat berikutnya **selama masih dalam jenjang yang sama**.',
        ],
      },
      { type: 'h', text: 'Pemberhentian dari jabatan (1/2023 Pasal 41–43)' },
      {
        type: 'table',
        head: ['Penyebab', 'Dapat diangkat kembali?'],
        rows: [
          ['Diberhentikan sementara sebagai PNS', 'Ya, bila tersedia kebutuhan'],
          ['Cuti di luar tanggungan negara', 'Ya, bila tersedia kebutuhan'],
          ['Tugas belajar lebih dari 6 bulan', 'Ya, bila tersedia kebutuhan'],
          ['Ditugaskan penuh pada JPT, administrator, pengawas, atau pelaksana', 'Ya, bila tersedia kebutuhan'],
          ['**Mengundurkan diri**', '**Tidak**, dalam JF yang sama'],
          ['**Tidak memenuhi persyaratan jabatan** (predikat Kurang/Sangat Kurang dan tidak membaik dalam 6 bulan, atau tidak memenuhi standar kompetensi)', '**Tidak**, dalam JF yang sama'],
        ],
      },
      {
        type: 'list',
        title: 'Organisasi profesi dan kualifikasi jenjang (1/2023)',
        items: [
          'Setiap JF memiliki **1 organisasi profesi**, paling lama **5 tahun** sejak JF ditetapkan. Tugasnya: menyusun kode etik, memberi advokasi, serta memeriksa pelanggaran kode etik.',
          'Kode etik ditetapkan **organisasi profesi** setelah disetujui pimpinan **instansi pembina**.',
          'Kualifikasi profesional: Ahli Pertama = **dasar**, Ahli Muda = **lanjutan**, Ahli Madya = **tinggi**, Ahli Utama = **tertinggi**.',
        ],
      },
    ],
  },
]
