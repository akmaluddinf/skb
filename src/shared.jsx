import { useEffect, useState } from 'react'
import { CircleCheck, Eye, EyeOff, Monitor, Moon, Search, Sun, TriangleAlert, X } from 'lucide-react'

/* =========================================================================
 * KONSTANTA
 * ========================================================================= */

export const LETTERS = ['A', 'B', 'C', 'D', 'E']
export const POINTS_PER_CORRECT = 5
export const DEFAULT_NAME = 'Calon PTP Ahli Pertama'

export const MODES = {
  full: { key: 'full', label: 'Simulasi Penuh', count: 100, minutes: 90, desc: '100 Soal • 90 Menit' },
  topic: { key: 'topic', label: 'Latihan Per Topik', count: 20, minutes: 20, desc: '20 Soal • 20 Menit' },
}

// Kelas Tailwind ditulis lengkap (bukan dirangkai) agar tidak terbuang saat build.
export const TOPICS = [
  { id: 1, name: 'Regulasi Jabatan Fungsional PTP', detail: 'PermenPANRB 28/2017, 3/2021, 1/2023 & Manajemen ASN', bar: 'bg-rose-500', badge: 'bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200 ring-rose-200 dark:ring-rose-800', dot: 'bg-rose-500' },
  { id: 2, name: 'Analisis Pengembangan Teknologi Pembelajaran', detail: 'Needs assessment, gap analysis, karakteristik pembelajar', bar: 'bg-orange-500', badge: 'bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-200 ring-orange-200 dark:ring-orange-800', dot: 'bg-orange-500' },
  { id: 3, name: 'Perancangan Sumber Belajar', detail: 'GBIM, JM, storyboard, ADDIE / ASSURE / Dick & Carey', bar: 'bg-amber-500', badge: 'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 ring-amber-200 dark:ring-amber-800', dot: 'bg-amber-500' },
  { id: 4, name: 'Pengembangan Sumber Belajar Berbasis Aneka Sumber', detail: 'Multimedia, LMS, SCORM/xAPI, OER, AR/VR', bar: 'bg-emerald-500', badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 ring-emerald-200 dark:ring-emerald-800', dot: 'bg-emerald-500' },
  { id: 5, name: 'Penerapan Model Pembelajaran Berbasis Teknologi', aliases: ['Penerapan Model Pembelajaran Berbasis TIK'], detail: 'Model berbasis TIK: blended, flipped, gamifikasi', bar: 'bg-sky-500', badge: 'bg-sky-100 dark:bg-sky-900/40 text-sky-800 dark:text-sky-200 ring-sky-200 dark:ring-sky-800', dot: 'bg-sky-500' },
  { id: 6, name: 'Difusi Hasil Pengembangan Teknologi Pembelajaran', detail: 'Difusi Inovasi Rogers, diseminasi, bimtek', bar: 'bg-violet-500', badge: 'bg-violet-100 dark:bg-violet-900/40 text-violet-800 dark:text-violet-200 ring-violet-200 dark:ring-violet-800', dot: 'bg-violet-500' },
  { id: 7, name: 'Pengendalian dan Evaluasi Penerapan Model Pembelajaran Berbasis Teknologi', aliases: ['Pengendalian dan Evaluasi Model & Media Pembelajaran'], detail: 'Pemantauan, evaluasi formatif, Kirkpatrick', bar: 'bg-fuchsia-500', badge: 'bg-fuchsia-100 dark:bg-fuchsia-900/40 text-fuchsia-800 dark:text-fuchsia-200 ring-fuchsia-200 dark:ring-fuchsia-800', dot: 'bg-fuchsia-500' },
]
export const OTHER_TOPIC = { id: 0, name: 'Lainnya', detail: 'Topik di luar 7 materi pokok', bar: 'bg-slate-500', badge: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 ring-slate-200 dark:ring-slate-800', dot: 'bg-slate-500' }

export const LS_KEYS = {
  prefs: 'catptp.prefs',
  history: 'catptp.history',
  session: 'catptp.session',
  lastResult: 'catptp.lastResult',
  theme: 'catptp.theme',
}

/* =========================================================================
 * UTILITAS
 * ========================================================================= */

export const uid = () =>
  (typeof crypto !== 'undefined' && crypto.randomUUID)
    ? crypto.randomUUID()
    : `q-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`

export const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Kunci normalisasi untuk deteksi duplikasi pertanyaan. */
export const questionKey = (text) =>
  String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

/** Memetakan label topik bebas ke salah satu dari 7 topik baku. */
export const normalizeTopic = (raw) => {
  const t = String(raw || '').trim()
  if (!t) return OTHER_TOPIC.name
  const l = t.toLowerCase()
  const exact = TOPICS.find((x) => x.name.toLowerCase() === l || x.aliases?.some((a) => a.toLowerCase() === l))
  if (exact) return exact.name
  const n = l.match(/^\s*(\d)\s*[.)-]/)
  if (n && TOPICS[Number(n[1]) - 1]) return TOPICS[Number(n[1]) - 1].name
  // Urutan pengecekan penting: banyak judul mengandung kata "pengembangan".
  if (l.includes('difusi') || l.includes('diseminasi')) return TOPICS[5].name
  if (l.includes('pengendalian') || l.includes('evaluasi')) return TOPICS[6].name
  if (l.includes('regulasi') || l.includes('jabatan fungsional') || l.includes('permenpan') || l.includes('asn')) return TOPICS[0].name
  if (l.includes('perancangan') || l.includes('desain')) return TOPICS[2].name
  if (l.includes('penerapan') || l.includes('model pembelajaran')) return TOPICS[4].name
  if (l.includes('aneka sumber') || l.includes('pengembangan sumber')) return TOPICS[3].name
  if (l.includes('analisis')) return TOPICS[1].name
  return t
}

export const topicMeta = (name) => TOPICS.find((t) => t.name === name || t.aliases?.includes(name)) || { ...OTHER_TOPIC, name }

export const formatTime = (sec) => {
  const s = Math.max(0, Math.floor(sec))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const r = s % 60
  const pad = (x) => String(x).padStart(2, '0')
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`
}

export const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
  } catch {
    return iso
  }
}

export const downloadJSON = (data, filename) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/* =========================================================================
 * LOCALSTORAGE (preferensi ringan, riwayat, sesi berjalan)
 * ========================================================================= */

export const ls = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key)
      return v == null ? fallback : JSON.parse(v)
    } catch {
      return fallback
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (e) {
      console.warn('LocalStorage gagal menyimpan', key, e)
      return false
    }
  },
  remove(key) {
    try { localStorage.removeItem(key) } catch { /* abaikan */ }
  },
}

/* =========================================================================
 * VALIDASI & NORMALISASI SOAL
 * ========================================================================= */

export function validateQuestion(raw, index) {
  const where = `Soal #${index + 1}${raw && raw.id != null ? ` (id: ${raw.id})` : ''}`
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { error: `${where}: bukan objek JSON.` }

  const question = typeof raw.question === 'string' ? raw.question.trim() : ''
  if (question.length < 5) return { error: `${where}: field "question" kosong atau terlalu pendek.` }

  let options = raw.options
  if (Array.isArray(options)) {
    if (options.length !== 5) return { error: `${where}: "options" berupa array harus berisi tepat 5 item.` }
    options = Object.fromEntries(LETTERS.map((L, i) => [L, options[i]]))
  }
  if (!options || typeof options !== 'object') return { error: `${where}: field "options" wajib berupa objek A–E.` }
  const normOptions = {}
  for (const L of LETTERS) {
    const v = options[L] ?? options[L.toLowerCase()]
    if (typeof v !== 'string' && typeof v !== 'number') return { error: `${where}: opsi ${L} tidak ditemukan.` }
    const s = String(v).trim()
    if (!s) return { error: `${where}: opsi ${L} kosong.` }
    normOptions[L] = s
  }

  const ca = String(raw.correctAnswer ?? raw.answer ?? '').trim().toUpperCase().charAt(0)
  if (!LETTERS.includes(ca)) return { error: `${where}: "correctAnswer" harus salah satu dari A, B, C, D, E.` }

  return {
    item: {
      topic: normalizeTopic(raw.topic),
      question,
      options: normOptions,
      correctAnswer: ca,
      explanation: typeof raw.explanation === 'string' && raw.explanation.trim() ? raw.explanation.trim() : 'Belum ada pembahasan untuk soal ini.',
      key: questionKey(question),
    },
  }
}

export const toExportShape = (q, i) => ({
  id: i + 1,
  topic: q.topic,
  question: q.question,
  options: q.options,
  correctAnswer: q.correctAnswer,
  explanation: q.explanation,
})

export const TEMPLATE_JSON = [
  {
    id: 1,
    topic: 'Perancangan Sumber Belajar',
    question: 'Teks studi kasus soal...',
    options: { A: 'Teks opsi A', B: 'Teks opsi B', C: 'Teks opsi C', D: 'Teks opsi D', E: 'Teks opsi E' },
    correctAnswer: 'C',
    explanation: 'Pembahasan mendalam mengapa C benar dan mengapa opsi pengecoh lain kurang tepat.',
  },
  {
    id: 2,
    topic: 'Difusi Hasil Pengembangan Teknologi Pembelajaran',
    question: 'Teks studi kasus soal kedua...',
    options: { A: '...', B: '...', C: '...', D: '...', E: '...' },
    correctAnswer: 'A',
    explanation: 'Pembahasan soal kedua...',
  },
]

/* =========================================================================
 * KOMPONEN UI DASAR
 * ========================================================================= */

export function TopicBadge({ topic, className = '' }) {
  const m = topicMeta(topic)
  return (
    <span className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-0.5 text-left text-xs font-medium ring-1 ring-inset ${m.badge} ${className}`}>
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${m.dot}`} />
      {topic}
    </span>
  )
}

export function Modal({ open, onClose, title, icon, children, footer, tone = 'default', wide = false }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose?.() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  const toneCls = tone === 'danger' ? 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400' : tone === 'warning' ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400' : 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400'
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.() }}>
      <div role="dialog" aria-modal="true" className={`max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white dark:bg-slate-900 shadow-2xl sm:rounded-2xl ${wide ? 'sm:max-w-2xl' : 'sm:max-w-md'}`}>
        <div className="flex items-start gap-3 border-b border-slate-100 dark:border-slate-800 p-5">
          {icon && <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${toneCls}`}>{icon}</div>}
          <h3 className="flex-1 pt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
          {onClose && (
            <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-300" aria-label="Tutup">
              <X size={18} />
            </button>
          )}
        </div>
        <div className="p-5 text-sm text-slate-700 dark:text-slate-300">{children}</div>
        {footer && <div className="flex flex-col-reverse gap-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-4 sm:flex-row sm:justify-end">{footer}</div>}
      </div>
    </div>
  )
}

/* Tema: terang / gelap / ikut sistem (disimpan di LocalStorage) */
export const THEMES = [
  { key: 'light', label: 'Terang', Icon: Sun },
  { key: 'dark', label: 'Gelap', Icon: Moon },
  { key: 'system', label: 'Ikuti sistem', Icon: Monitor },
]
export const darkQuery = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null

export function applyTheme(theme) {
  const dark = theme === 'dark' || (theme === 'system' && !!darkQuery?.matches)
  document.documentElement.classList.toggle('dark', dark)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0f172a' : '#1e40af')
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem(LS_KEYS.theme) || 'system' } catch { return 'system' }
  })
  useEffect(() => {
    applyTheme(theme)
    try { localStorage.setItem(LS_KEYS.theme, theme) } catch { /* abaikan */ }
    if (theme !== 'system' || !darkQuery) return
    const onChange = () => applyTheme('system')
    darkQuery.addEventListener('change', onChange)
    return () => darkQuery.removeEventListener('change', onChange)
  }, [theme])
  return [theme, setTheme]
}

export function ThemeToggle({ className = '' }) {
  const [theme, setTheme] = useTheme()
  const i = Math.max(0, THEMES.findIndex((t) => t.key === theme))
  const cur = THEMES[i]
  const next = THEMES[(i + 1) % THEMES.length]
  return (
    <button
      type="button"
      onClick={() => setTheme(next.key)}
      title={`Tema: ${cur.label} (klik untuk ${next.label.toLowerCase()})`}
      aria-label={`Tema: ${cur.label}. Ganti ke ${next.label}`}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white ring-1 ring-white/25 transition hover:bg-white/25 ${className}`}
    >
      <cur.Icon size={18} />
    </button>
  )
}

export const btn = {
  primary: 'inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-50',
  secondary: 'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-300 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50',
  danger: 'inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:cursor-not-allowed disabled:opacity-50',
  success: 'inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-50',
  warning: 'inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-semibold text-amber-950 shadow-sm hover:bg-amber-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-50',
}

export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(onClose, toast.duration || 4000)
    return () => clearTimeout(t)
  }, [toast, onClose])
  if (!toast) return null
  const cls = toast.type === 'error' ? 'bg-red-600' : toast.type === 'warning' ? 'bg-amber-500' : 'bg-slate-900'
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-60 flex justify-center px-4">
      <div className={`pointer-events-auto flex max-w-lg items-start gap-3 rounded-xl px-4 py-3 text-sm text-white shadow-xl ${cls}`}>
        {toast.type === 'error' ? <TriangleAlert size={18} className="mt-0.5 shrink-0" /> : <CircleCheck size={18} className="mt-0.5 shrink-0" />}
        <span className="flex-1">{toast.message}</span>
        <button onClick={onClose} className="opacity-70 hover:opacity-100" aria-label="Tutup notifikasi"><X size={16} /></button>
      </div>
    </div>
  )
}


export const inputCls = 'w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30'

/** Kolom pencarian dengan tombol X untuk mengosongkan isi. */
export function SearchInput({ value, onChange, placeholder = 'Cari…', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Escape' && value) { e.stopPropagation(); onChange('') } }}
        placeholder={placeholder}
        className={`${inputCls} pl-9 ${value ? 'pr-10' : ''} [&::-ms-clear]:hidden`}
      />
      {value && (
        <button
          type="button"
          onClick={(e) => { onChange(''); e.currentTarget.previousElementSibling?.focus() }}
          className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
          aria-label="Kosongkan pencarian"
          title="Kosongkan pencarian"
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}

/** Kolom kata sandi dengan tombol tampilkan/sembunyikan. */
export function PasswordInput({ value, onChange, placeholder = 'Kata sandi', autoComplete = 'current-password', id, minLength = 6 }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <input id={id} type={show ? 'text' : 'password'} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={autoComplete} required minLength={minLength} className={`${inputCls} pr-10`} />
      <button type="button" onClick={() => setShow((v) => !v)} className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" aria-label={show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}>
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  )
}

/** Label formulir. */
export const Label = ({ htmlFor, children }) => <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">{children}</label>

/** Urutan topik baku (topik di luar 7 materi pokok di akhir). */
export const topicOrder = (name) => { const i = TOPICS.findIndex((t) => t.name === name || t.aliases?.includes(name)); return i === -1 ? 99 : i }

/** Menyesuaikan hasil penilaian dari server ke bentuk yang dipakai halaman hasil. */
export const normalizeResult = (r) => ({
  ...r,
  topicStats: [...(r.topicStats || [])].sort((a, b) => topicOrder(a.topic) - topicOrder(b.topic)),
  items: (r.items || []).map((it) => ({ ...it, uid: it.id })),
})
