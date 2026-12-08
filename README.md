# Simulasi CAT SKB PTP Ahli Pertama

Aplikasi latihan ujian CAT BKN untuk SKB CPNS Jabatan Fungsional **Pengembang Teknologi Pembelajaran (PTP) Ahli Pertama**.
Berjalan 100% di browser: bank soal disimpan di **IndexedDB**, riwayat dan preferensi di **LocalStorage**.

**Demo:** https://akmaluddinf.github.io/skb/

## Fitur
- Mode **Simulasi Penuh** (100 soal / 90 menit) dan **Latihan Per Topik** (20 soal / 20 menit), soal diacak.
- Filter 7 materi pokok SKB PTP.
- Ruang ujian bergaya CAT BKN: timer otomatis, navigasi nomor soal, tandai ragu-ragu, progres tersimpan otomatis.
- Hasil: skor (+5 per benar), penguasaan per topik, pembahasan lengkap, dan ulangi soal yang salah.
- Import JSON (digabung, duplikat dilewati), export backup, template JSON, reset bank soal.
- ±2.080 soal latihan HOTS bawaan (15 soal inti + 2.067 soal bank latihan) untuk 7 materi pokok SKB (mengacu materi pokok SKB CAT 2024 dan PermenPANRB 28/2017 & 3/2021); pengguna lama otomatis menerima soal baru tanpa kehilangan soal impor.

## Format JSON
```json
[
  {
    "id": 1,
    "topic": "Perancangan Sumber Belajar",
    "question": "Teks studi kasus soal...",
    "options": { "A": "...", "B": "...", "C": "...", "D": "...", "E": "..." },
    "correctAnswer": "C",
    "explanation": "Pembahasan..."
  }
]
```

## Pengembangan
```bash
npm install
npm run dev
npm run build
```
Setiap push ke `main` di-deploy otomatis ke GitHub Pages oleh GitHub Actions.
