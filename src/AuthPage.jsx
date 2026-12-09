import { useState } from 'react'
import { CircleCheck, GraduationCap, KeyRound, LoaderCircle, LogIn, Mail, TriangleAlert, UserPlus } from 'lucide-react'
import { supabase, redirectUrl, errMsg } from './lib/supabase.js'
import { Label, Modal, PasswordInput, ThemeToggle, btn, inputCls } from './shared.jsx'

function Notice({ tone = 'info', children }) {
  const cls = tone === 'error'
    ? 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200'
    : tone === 'success' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200' : 'bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200'
  const Icon = tone === 'error' ? TriangleAlert : CircleCheck
  return <p className={`flex gap-2 rounded-lg p-3 text-sm ${cls}`}><Icon size={16} className="mt-0.5 shrink-0" /><span>{children}</span></p>
}

/**
 * Halaman masuk / daftar / lupa kata sandi.
 * mode 'recovery' dipakai setelah pengguna membuka tautan reset kata sandi dari email.
 */
export default function AuthPage({ initialNotice, recovery = false, onRecovered }) {
  const [tab, setTab] = useState(recovery ? 'recovery' : 'login')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState(initialNotice || null)

  const go = (t) => { setTab(t); setNotice(null); setPassword(''); setPassword2('') }

  const submit = async (e) => {
    e.preventDefault()
    setNotice(null)
    if ((tab === 'register' || tab === 'recovery') && password !== password2) {
      setNotice({ tone: 'error', text: 'Konfirmasi kata sandi tidak sama.' })
      return
    }
    setBusy(true)
    try {
      if (tab === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (error) throw error
      } else if (tab === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: fullName.trim() }, emailRedirectTo: redirectUrl() },
        })
        if (error) throw error
        // Supabase mengembalikan user tanpa identitas bila email sudah terdaftar (perlindungan enumerasi).
        if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
          throw new Error('User already registered')
        }
        if (!data.session) {
          setNotice({ tone: 'success', text: `Pendaftaran berhasil. Kami mengirim tautan konfirmasi ke ${email.trim()}. Buka tautan itu, lalu masuk.` })
          setTab('login')
          setPassword('')
          setPassword2('')
        }
      } else if (tab === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: redirectUrl() })
        if (error) throw error
        setNotice({ tone: 'success', text: `Jika ${email.trim()} terdaftar, tautan untuk mengatur ulang kata sandi sudah dikirim ke email tersebut.` })
      } else if (tab === 'recovery') {
        const { error } = await supabase.auth.updateUser({ password })
        if (error) throw error
        onRecovered?.()
      }
    } catch (err) {
      setNotice({ tone: 'error', text: errMsg(err) })
    } finally {
      setBusy(false)
    }
  }

  const titles = {
    login: ['Masuk', 'Masuk untuk mulai latihan soal SKB.'],
    register: ['Daftar Akun', 'Buat akun gratis untuk menyimpan riwayat latihan Anda.'],
    forgot: ['Lupa Kata Sandi', 'Masukkan email akun Anda. Kami akan mengirim tautan untuk mengatur ulang kata sandi.'],
    recovery: ['Atur Kata Sandi Baru', 'Masukkan kata sandi baru untuk akun Anda.'],
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-linear-to-r from-blue-800 dark:from-blue-950 via-blue-700 dark:via-blue-900 to-indigo-700 dark:to-indigo-950 text-white">
        <div className="mx-auto flex max-w-md items-center gap-3 px-4 py-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25"><GraduationCap size={26} /></div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium uppercase tracking-wider text-blue-200">Simulasi CAT • SKB CPNS</p>
            <h1 className="text-base font-bold leading-tight sm:text-lg">Pengembang Teknologi Pembelajaran Ahli Pertama</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto w-full max-w-md flex-1 px-4 py-6">
        <div className="rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 sm:p-6">
          {(tab === 'login' || tab === 'register') && (
            <div className="mb-5 grid grid-cols-2 rounded-lg bg-slate-100 dark:bg-slate-800 p-1 text-sm">
              {[['login', 'Masuk', LogIn], ['register', 'Daftar', UserPlus]].map(([k, label, Icon]) => (
                <button key={k} type="button" onClick={() => go(k)} className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 font-semibold transition ${tab === k ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}>
                  <Icon size={15} /> {label}
                </button>
              ))}
            </div>
          )}

          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{titles[tab][0]}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{titles[tab][1]}</p>

          <form onSubmit={submit} className="mt-5 space-y-4">
            {notice && <Notice tone={notice.tone}>{notice.text}</Notice>}

            {tab === 'register' && (
              <div>
                <Label htmlFor="full_name">Nama lengkap</Label>
                <input id="full_name" value={fullName} onChange={(e) => setFullName(e.target.value)} required maxLength={80} autoComplete="name" placeholder="Nama Anda" className={inputCls} />
              </div>
            )}

            {tab !== 'recovery' && (
              <div>
                <Label htmlFor="email">Email</Label>
                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" placeholder="nama@email.com" className={inputCls} />
              </div>
            )}

            {(tab === 'login' || tab === 'register' || tab === 'recovery') && (
              <div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">{tab === 'recovery' ? 'Kata sandi baru' : 'Kata sandi'}</Label>
                  {tab === 'login' && <button type="button" onClick={() => go('forgot')} className="mb-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">Lupa kata sandi?</button>}
                </div>
                <PasswordInput id="password" value={password} onChange={setPassword} autoComplete={tab === 'login' ? 'current-password' : 'new-password'} placeholder={tab === 'login' ? 'Kata sandi' : 'Minimal 6 karakter'} />
              </div>
            )}

            {(tab === 'register' || tab === 'recovery') && (
              <div>
                <Label htmlFor="password2">Ulangi kata sandi</Label>
                <PasswordInput id="password2" value={password2} onChange={setPassword2} autoComplete="new-password" placeholder="Ketik ulang kata sandi" />
              </div>
            )}

            <button type="submit" disabled={busy} className={`${btn.primary} w-full py-3`}>
              {busy ? <LoaderCircle size={18} className="animate-spin" /> : tab === 'login' ? <LogIn size={18} /> : tab === 'register' ? <UserPlus size={18} /> : tab === 'forgot' ? <Mail size={18} /> : <KeyRound size={18} />}
              {tab === 'login' ? 'Masuk' : tab === 'register' ? 'Daftar' : tab === 'forgot' ? 'Kirim Tautan Reset' : 'Simpan Kata Sandi'}
            </button>

            {tab === 'forgot' && (
              <button type="button" onClick={() => go('login')} className="w-full text-center text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">Kembali ke halaman masuk</button>
            )}
          </form>
        </div>
        <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">Soal latihan disusun untuk persiapan SKB, bukan soal resmi ujian.</p>
      </main>
    </div>
  )
}

/** Ganti kata sandi akun sendiri (kata sandi lama diverifikasi dulu). */
export function ChangePasswordModal({ open, onClose, email, onDone }) {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [next2, setNext2] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const close = () => {
    if (busy) return
    setCurrent(''); setNext(''); setNext2(''); setError('')
    onClose()
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (next !== next2) { setError('Konfirmasi kata sandi baru tidak sama.'); return }
    if (next === current) { setError('Kata sandi baru harus berbeda dari yang lama.'); return }
    setBusy(true)
    try {
      const check = await supabase.auth.signInWithPassword({ email, password: current })
      if (check.error) {
        throw /invalid login credentials/i.test(check.error.message) ? new Error('Kata sandi saat ini salah.') : check.error
      }
      const { error: upd } = await supabase.auth.updateUser({ password: next })
      if (upd) throw upd
      setCurrent(''); setNext(''); setNext2('')
      onDone?.()
    } catch (err) {
      setError(errMsg(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title="Ganti kata sandi"
      icon={<KeyRound size={20} />}
      footer={(
        <>
          <button type="button" disabled={busy} onClick={close} className={btn.secondary}>Batal</button>
          <button type="submit" form="change-pw-form" disabled={busy} className={btn.primary}>{busy ? <LoaderCircle size={16} className="animate-spin" /> : <KeyRound size={16} />} Simpan</button>
        </>
      )}
    >
      <form id="change-pw-form" onSubmit={submit} className="space-y-4">
        <input type="email" value={email} autoComplete="username" readOnly hidden />
        <div>
          <Label htmlFor="cur-pw">Kata sandi saat ini</Label>
          <PasswordInput id="cur-pw" value={current} onChange={setCurrent} placeholder="Kata sandi saat ini" autoComplete="current-password" minLength={1} />
        </div>
        <div>
          <Label htmlFor="new-pw">Kata sandi baru</Label>
          <PasswordInput id="new-pw" value={next} onChange={setNext} placeholder="Minimal 6 karakter" autoComplete="new-password" />
        </div>
        <div>
          <Label htmlFor="new-pw2">Ulangi kata sandi baru</Label>
          <PasswordInput id="new-pw2" value={next2} onChange={setNext2} placeholder="Ulangi kata sandi baru" autoComplete="new-password" />
        </div>
        {error && <Notice tone="error">{error}</Notice>}
      </form>
    </Modal>
  )
}
