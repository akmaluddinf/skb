import { createClient } from '@supabase/supabase-js'

// URL & publishable key memang publik (dipakai di browser). Keamanan data dijaga oleh RLS di database.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://qoliypmqsdeevdbbxedf.supabase.co'
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_Qroyke9pYCn52TJgdGYr7w_kxGhCwR6'

export const supabase = createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'catptp.auth' },
})

/** Alamat kembali setelah klik tautan di email (konfirmasi / reset kata sandi). */
export const redirectUrl = () => `${window.location.origin}${import.meta.env.BASE_URL}`

const MESSAGES = [
  [/invalid login credentials/i, 'Email atau kata sandi salah.'],
  [/email not confirmed/i, 'Email belum dikonfirmasi. Buka tautan konfirmasi yang dikirim ke email Anda.'],
  [/user already registered|already been registered/i, 'Email ini sudah terdaftar. Silakan masuk.'],
  [/password should be at least (\d+)/i, (m) => `Kata sandi minimal ${m[1]} karakter.`],
  [/password.*(weak|pwned|leaked)/i, 'Kata sandi terlalu lemah atau pernah bocor. Gunakan kata sandi lain.'],
  [/rate limit|too many requests|security purposes/i, 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.'],
  [/unable to validate email|invalid email|email address .* is invalid/i, 'Format email tidak valid.'],
  [/failed to fetch|network|load failed/i, 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.'],
  [/jwt expired|invalid jwt|refresh token/i, 'Sesi login berakhir. Silakan masuk kembali.'],
  [/permission denied|42501/i, 'Akses ditolak. Akun Anda mungkin dinonaktifkan atau tidak memiliki izin.'],
  [/same_password|should be different/i, 'Kata sandi baru harus berbeda dari yang lama.'],
]

/** Pesan galat yang ramah pengguna (bahasa Indonesia). */
export function errMsg(e) {
  const raw = String(e?.message || e?.error_description || e || 'Terjadi kesalahan.')
  for (const [re, out] of MESSAGES) {
    const m = raw.match(re)
    if (m) return typeof out === 'function' ? out(m) : out
  }
  return raw
}

/** Memanggil fungsi RPC; melempar galat bila gagal. */
export async function rpc(name, args) {
  const { data, error } = await supabase.rpc(name, args)
  if (error) throw error
  return data
}
