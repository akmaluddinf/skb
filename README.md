# Simulasi CAT SKB PTP Ahli Pertama

Aplikasi latihan ujian CAT BKN untuk SKB CPNS Jabatan Fungsional **Pengembang Teknologi Pembelajaran (PTP) Ahli Pertama**.
Frontend React (GitHub Pages) dengan backend **Supabase** (Auth + Postgres + Row Level Security).

**Demo:** https://akmaluddinf.github.io/skb/

## Fitur
- **Wajib login** (email + kata sandi): daftar, masuk, dan ganti kata sandi sendiri.
  Admin dapat menonaktifkan akun dan **mereset kata sandi** peserta (tanpa perlu email/SMTP).
- Mode **Simulasi Penuh** (100 soal / 90 menit) dan **Latihan Per Topik** (20 soal / 20 menit), soal diacak di server.
- Ruang ujian bergaya CAT BKN: timer, navigasi nomor soal, ragu-ragu, progres tersimpan otomatis di perangkat.
- **Kunci jawaban dilindungi**: soal dikirim tanpa kunci; penilaian dilakukan di database (`submit_exam`), kunci & pembahasan baru dikirim setelah ujian dikumpulkan.
- Hasil, penguasaan per topik, pembahasan, ulangi soal yang salah; riwayat tersimpan di akun.
- **Ringkasan materi cepat** (`#/materi`): cheat sheet 4 pilar (model desain instruksional, teori belajar, 12 prinsip multimedia Mayer, regulasi jabatan PTP) dengan tombol latihan soal per bagian. Isinya ada di `src/materi.js`.
- **Panel admin** (`#/admin`): dasbor statistik, kelola soal (tambah/ubah/nonaktifkan/hapus, cari, filter), import/export JSON, isi ±2.080 soal bawaan, kelola peserta (riwayat, jadikan admin, nonaktifkan).
- Mode gelap, responsif untuk HP.

## Pemasangan Supabase (sekali saja)
1. **SQL Editor** → tempel isi [`supabase/schema.sql`](supabase/schema.sql) → **Run**.
2. **Authentication → URL Configuration**
   - Site URL: `https://akmaluddinf.github.io/skb/`
   - Redirect URLs: `https://akmaluddinf.github.io/skb/**` dan `http://localhost:5173/skb/**`
3. **Authentication → Sign In / Providers → Email**: matikan *Confirm email* **atau** pasang SMTP sendiri
   (SMTP bawaan Supabase hanya mengirim email ke anggota tim project, sehingga peserta umum tidak menerima email konfirmasi/reset).
   Peserta yang lupa kata sandi meminta admin meresetnya di **Panel Admin → Peserta → Reset sandi**.
4. Daftar akun di aplikasi, lalu jadikan admin lewat SQL Editor:
   ```sql
   update public.profiles set role = 'admin' where email = 'email-anda@contoh.com';
   ```
5. Masuk → **Panel Admin → Soal → Isi Soal Bawaan**.

URL project dan *publishable key* ada di `src/lib/supabase.js` (boleh publik; keamanan dijaga RLS).
Bisa diganti lewat variabel lingkungan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY`.
**Jangan** pernah menaruh *secret / service_role key* di kode frontend.

## Format JSON (import/export)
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
