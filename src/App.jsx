import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Award, BookOpen, ChartColumn, Check, ChevronLeft, ChevronRight, CircleCheck, CircleX, Clock,
  CloudCheck, Database, Download, FileDown, FileJson, FileUp, Flag, GraduationCap, History, House,
  Info, Layers, LayoutGrid, ListChecks, LoaderCircle, Monitor, Moon, Pencil, Play, Repeat, RotateCcw, Save,
  SkipForward, Sun, Target, Timer, Trash2, TriangleAlert, Upload, User, X,
} from 'lucide-react'
import { SEED_QUESTIONS } from './seedData.js'

/* =========================================================================
 * KONSTANTA
 * ========================================================================= */

const LETTERS = ['A', 'B', 'C', 'D', 'E']
const POINTS_PER_CORRECT = 5
const DEFAULT_NAME = 'Calon PTP Ahli Pertama'

const MODES = {
  full: { key: 'full', label: 'Simulasi Penuh', count: 100, minutes: 90, desc: '100 Soal • 90 Menit' },
  topic: { key: 'topic', label: 'Latihan Per Topik', count: 20, minutes: 20, desc: '20 Soal • 20 Menit' },
}

// Kelas Tailwind ditulis lengkap (bukan dirangkai) agar tidak terbuang saat build.
const TOPICS = [
  { id: 1, name: 'Regulasi Jabatan Fungsional PTP', detail: 'PermenPANRB 28/2017, 3/2021, 1/2023 & Manajemen ASN', bar: 'bg-rose-500', badge: 'bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200 ring-rose-200 dark:ring-rose-800', dot: 'bg-rose-500' },
  { id: 2, name: 'Analisis Pengembangan Teknologi Pembelajaran', detail: 'Needs assessment, gap analysis, karakteristik pembelajar', bar: 'bg-orange-500', badge: 'bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-200 ring-orange-200 dark:ring-orange-800', dot: 'bg-orange-500' },
  { id: 3, name: 'Perancangan Sumber Belajar', detail: 'GBIM, JM, storyboard, ADDIE / ASSURE / Dick & Carey', bar: 'bg-amber-500', badge: 'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 ring-amber-200 dark:ring-amber-800', dot: 'bg-amber-500' },
  { id: 4, name: 'Pengembangan Sumber Belajar Berbasis Aneka Sumber', detail: 'Multimedia, LMS, SCORM/xAPI, OER, AR/VR', bar: 'bg-emerald-500', badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 ring-emerald-200 dark:ring-emerald-800', dot: 'bg-emerald-500' },
  { id: 5, name: 'Penerapan Model Pembelajaran Berbasis Teknologi', aliases: ['Penerapan Model Pembelajaran Berbasis TIK'], detail: 'Model berbasis TIK: blended, flipped, gamifikasi', bar: 'bg-sky-500', badge: 'bg-sky-100 dark:bg-sky-900/40 text-sky-800 dark:text-sky-200 ring-sky-200 dark:ring-sky-800', dot: 'bg-sky-500' },
  { id: 6, name: 'Difusi Hasil Pengembangan Teknologi Pembelajaran', detail: 'Difusi Inovasi Rogers, diseminasi, bimtek', bar: 'bg-violet-500', badge: 'bg-violet-100 dark:bg-violet-900/40 text-violet-800 dark:text-violet-200 ring-violet-200 dark:ring-violet-800', dot: 'bg-violet-500' },
  { id: 7, name: 'Pengendalian dan Evaluasi Penerapan Model Pembelajaran Berbasis Teknologi', aliases: ['Pengendalian dan Evaluasi Model & Media Pembelajaran'], detail: 'Pemantauan, evaluasi formatif, Kirkpatrick', bar: 'bg-fuchsia-500', badge: 'bg-fuchsia-100 dark:bg-fuchsia-900/40 text-fuchsia-800 dark:text-fuchsia-200 ring-fuchsia-200 dark:ring-fuchsia-800', dot: 'bg-fuchsia-500' },
]
const OTHER_TOPIC = { id: 0, name: 'Lainnya', detail: 'Topik di luar 7 materi pokok', bar: 'bg-slate-500', badge: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 ring-slate-200 dark:ring-slate-800', dot: 'bg-slate-500' }

const LS_KEYS = {
  prefs: 'catptp.prefs',
  history: 'catptp.history',
  session: 'catptp.session',
  lastResult: 'catptp.lastResult',
  theme: 'catptp.theme',
}

/* =========================================================================
 * UTILITAS
 * ========================================================================= */

const uid = () =>
  (typeof crypto !== 'undefined' && crypto.randomUUID)
    ? crypto.randomUUID()
    : `q-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`

const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Kunci normalisasi untuk deteksi duplikasi pertanyaan. */
const questionKey = (text) =>
  String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

/** Memetakan label topik bebas ke salah satu dari 7 topik baku. */
const normalizeTopic = (raw) => {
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

const topicMeta = (name) => TOPICS.find((t) => t.name === name || t.aliases?.includes(name)) || { ...OTHER_TOPIC, name }

const formatTime = (sec) => {
  const s = Math.max(0, Math.floor(sec))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const r = s % 60
  const pad = (x) => String(x).padStart(2, '0')
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`
}

const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
  } catch {
    return iso
  }
}

const downloadJSON = (data, filename) => {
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

const ls = {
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
 * INDEXEDDB WRAPPER (native, tanpa library)
 * ========================================================================= */

const DB_NAME = 'cat-skb-ptp'
const DB_VERSION = 1
const STORE = 'questions'
let dbPromise = null

function openDB() {
  if (dbPromise) return dbPromise
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('Browser ini tidak mendukung IndexedDB (atau sedang dalam mode privat yang membatasinya).'))
      return
    }
    let req
    try {
      req = indexedDB.open(DB_NAME, DB_VERSION)
    } catch (e) {
      reject(e)
      return
    }
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: 'uid' })
        store.createIndex('topic', 'topic', { unique: false })
        store.createIndex('key', 'key', { unique: false })
      }
    }
    req.onsuccess = () => {
      const db = req.result
      db.onversionchange = () => {
        db.close()
        dbPromise = null
      }
      resolve(db)
    }
    req.onerror = () => reject(req.error || new Error('Gagal membuka IndexedDB'))
    req.onblocked = () => reject(new Error('IndexedDB terblokir oleh tab lain. Tutup tab aplikasi lain lalu muat ulang.'))
  }).catch((e) => {
    dbPromise = null
    throw e
  })
  return dbPromise
}

/** Menjalankan satu transaksi; resolve saat transaksi benar-benar selesai. */
async function withStore(mode, fn) {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    let result
    let tx
    try {
      tx = db.transaction(STORE, mode)
    } catch (e) {
      reject(e)
      return
    }
    const store = tx.objectStore(STORE)
    tx.oncomplete = () => resolve(result)
    tx.onerror = () => reject(tx.error || new Error('Transaksi IndexedDB gagal'))
    tx.onabort = () => reject(tx.error || new Error('Transaksi IndexedDB dibatalkan (kemungkinan kuota penyimpanan penuh)'))
    try {
      const r = fn(store)
      if (r && typeof r === 'object' && 'onsuccess' in r) {
        r.onsuccess = () => { result = r.result }
      } else {
        result = r
      }
    } catch (e) {
      try { tx.abort() } catch { /* abaikan */ }
      reject(e)
    }
  })
}

const idb = {
  getAll: () => withStore('readonly', (s) => s.getAll()),
  count: () => withStore('readonly', (s) => s.count()),
  putMany: (items) => withStore('readwrite', (s) => { items.forEach((it) => s.put(it)); return items.length }),
  clear: () => withStore('readwrite', (s) => s.clear()),
}

/* =========================================================================
 * VALIDASI & NORMALISASI SOAL
 * ========================================================================= */

function validateQuestion(raw, index) {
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

/** Versi bank soal bawaan. Naikkan bila isi bank berubah agar pengguna lama ikut menerima soal baru. */
const SEED_VERSION = 4
const LS_SEED_VERSION = 'catptp.seedVersion'

/** Soal bawaan lengkap: 15 soal inti + bank latihan (dimuat lazy agar bundle awal tetap ringan). */
async function buildSeed() {
  const now = new Date().toISOString()
  const core = SEED_QUESTIONS.map((q, i) => {
    const { item } = validateQuestion(q, i)
    return { ...item, uid: `seed-${q.id}`, seed: true, createdAt: now }
  })
  const { buildBank } = await import('./bank/index.js')
  const extra = buildBank().map((q, i) => {
    const { item } = validateQuestion(q, i)
    return { ...item, uid: q.uid, seed: true, createdAt: now }
  })
  const seen = new Set()
  return [...core, ...extra].filter((q) => (seen.has(q.key) ? false : (seen.add(q.key), true)))
}

async function putInChunks(items, size = 500) {
  for (let i = 0; i < items.length; i += size) await idb.putMany(items.slice(i, i + size))
}

/**
 * Mengisi soal bawaan bila database kosong atau versi bank bawaan lebih baru.
 * Soal impor pengguna dipertahankan; soal yang sudah ada (berdasarkan isi pertanyaan) dilewati.
 * @returns {Promise<number>} jumlah soal yang ditambahkan
 */
async function ensureSeeded() {
  const stored = Number(localStorage.getItem(LS_SEED_VERSION) || 0)
  const n = await idb.count()
  if (n > 0 && stored >= SEED_VERSION) return 0
  const existing = n > 0 ? await idb.getAll() : []
  // Migrasi nama topik lama (mis. "... Berbasis TIK") ke nama baku terbaru.
  const renamed = existing.filter((q) => normalizeTopic(q.topic) !== q.topic).map((q) => ({ ...q, topic: normalizeTopic(q.topic) }))
  if (renamed.length) await putInChunks(renamed)
  const keys = new Set(existing.map((q) => q.key))
  const toAdd = (await buildSeed()).filter((q) => !keys.has(q.key))
  await putInChunks(toAdd)
  localStorage.setItem(LS_SEED_VERSION, String(SEED_VERSION))
  return toAdd.length
}

const toExportShape = (q, i) => ({
  id: i + 1,
  topic: q.topic,
  question: q.question,
  options: q.options,
  correctAnswer: q.correctAnswer,
  explanation: q.explanation,
})

const TEMPLATE_JSON = [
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
 * SESI UJIAN & PENILAIAN
 * ========================================================================= */

function createSession({ mode, title, questions, secondsPerQuestion, durationSec }) {
  const now = Date.now()
  const duration = durationSec ?? Math.max(60, Math.round(questions.length * secondsPerQuestion))
  return {
    id: uid(),
    mode,
    title,
    questions: questions.map((q) => ({
      uid: q.uid, topic: q.topic, question: q.question, options: q.options,
      correctAnswer: q.correctAnswer, explanation: q.explanation,
    })),
    answers: {},
    doubts: [],
    current: 0,
    startedAt: now,
    endAt: now + duration * 1000,
    durationSec: duration,
  }
}

function gradeSession(session, { timeUp = false } = {}) {
  const items = session.questions.map((q, i) => {
    const userAnswer = session.answers[i] || null
    return {
      ...q,
      no: i + 1,
      userAnswer,
      isCorrect: userAnswer === q.correctAnswer,
      isBlank: !userAnswer,
      doubt: session.doubts.includes(i),
    }
  })
  const correct = items.filter((x) => x.isCorrect).length
  const blank = items.filter((x) => x.isBlank).length
  const wrong = items.length - correct - blank

  const byTopic = {}
  items.forEach((x) => {
    byTopic[x.topic] ||= { topic: x.topic, total: 0, correct: 0 }
    byTopic[x.topic].total++
    if (x.isCorrect) byTopic[x.topic].correct++
  })
  const order = (name) => { const t = TOPICS.findIndex((x) => x.name === name); return t === -1 ? 99 : t }
  const topicStats = Object.values(byTopic)
    .map((t) => ({ ...t, pct: Math.round((t.correct / t.total) * 100) }))
    .sort((a, b) => order(a.topic) - order(b.topic))

  const finishedAt = Date.now()
  return {
    id: session.id,
    mode: session.mode,
    title: session.title,
    participant: session.participant,
    date: new Date(finishedAt).toISOString(),
    durationSec: session.durationSec,
    usedSec: Math.min(session.durationSec, Math.round((finishedAt - session.startedAt) / 1000)),
    timeUp,
    total: items.length,
    correct, wrong, blank,
    score: correct * POINTS_PER_CORRECT,
    maxScore: items.length * POINTS_PER_CORRECT,
    topicStats,
    items,
  }
}

/* =========================================================================
 * KOMPONEN UI DASAR
 * ========================================================================= */

function TopicBadge({ topic, className = '' }) {
  const m = topicMeta(topic)
  return (
    <span className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-0.5 text-left text-xs font-medium ring-1 ring-inset ${m.badge} ${className}`}>
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${m.dot}`} />
      {topic}
    </span>
  )
}

function Modal({ open, onClose, title, icon, children, footer, tone = 'default', wide = false }) {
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
const THEMES = [
  { key: 'light', label: 'Terang', Icon: Sun },
  { key: 'dark', label: 'Gelap', Icon: Moon },
  { key: 'system', label: 'Ikuti sistem', Icon: Monitor },
]
const darkQuery = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null

function applyTheme(theme) {
  const dark = theme === 'dark' || (theme === 'system' && !!darkQuery?.matches)
  document.documentElement.classList.toggle('dark', dark)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0f172a' : '#1e40af')
}

function useTheme() {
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

function ThemeToggle({ className = '' }) {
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

const btn = {
  primary: 'inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-50',
  secondary: 'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-300 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50',
  danger: 'inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:cursor-not-allowed disabled:opacity-50',
  success: 'inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-50',
  warning: 'inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-semibold text-amber-950 shadow-sm hover:bg-amber-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-50',
}

function Toast({ toast, onClose }) {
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

/* =========================================================================
 * HALAMAN BERANDA
 * ========================================================================= */

function HomePage({ bank, dbStatus, dbError, name, setName, history, pendingSession, onStart, onResume, onDiscardSession, onImport, onExport, onTemplate, onReset, onClearHistory, onOpenLastResult, hasLastResult, busy }) {
  const [mode, setMode] = useState('full')
  const [selected, setSelected] = useState(() => new Set(TOPICS.map((t) => t.name)))
  const [editingName, setEditingName] = useState(false)
  const fileRef = useRef(null)

  const counts = useMemo(() => {
    const c = {}
    bank.forEach((q) => { c[q.topic] = (c[q.topic] || 0) + 1 })
    return c
  }, [bank])
  const extraTopics = Object.keys(counts).filter((t) => !TOPICS.some((x) => x.name === t))
  const allTopicNames = [...TOPICS.map((t) => t.name), ...extraTopics]

  const pool = useMemo(() => bank.filter((q) => selected.has(q.topic)), [bank, selected])
  const cfg = MODES[mode]
  const willUse = Math.min(cfg.count, pool.length)
  const willMinutes = Math.max(1, Math.round((willUse * cfg.minutes * 60) / cfg.count / 60))
  const maxCount = Math.max(1, ...Object.values(counts))

  const toggleTopic = (t) => {
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(t) ? next.delete(t) : next.add(t)
      return next
    })
  }
  const allSelected = allTopicNames.every((t) => selected.has(t))

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-linear-to-r from-blue-800 dark:from-blue-950 via-blue-700 dark:via-blue-900 to-indigo-700 dark:to-indigo-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                <GraduationCap size={28} />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-blue-200">Simulasi CAT • SKB CPNS</p>
                <h1 className="text-lg font-bold leading-tight sm:text-2xl">Pengembang Teknologi Pembelajaran Ahli Pertama</h1>
              </div>
            </div>
            <div className="flex min-w-0 items-center gap-2 sm:shrink-0">
            <div className="flex min-w-0 flex-1 items-center gap-2 self-stretch rounded-xl bg-white/10 px-3 py-2 ring-1 ring-white/20 sm:max-w-xs sm:shrink-0 sm:self-auto">
              <User size={18} className="shrink-0 text-blue-200" />
              {editingName ? (
                <form onSubmit={(e) => { e.preventDefault(); setEditingName(false) }} className="flex min-w-0 flex-1 items-center gap-1">
                  <input autoFocus value={name} onChange={(e) => setName(e.target.value)} onBlur={() => setEditingName(false)} maxLength={60} className="w-full min-w-0 rounded sm:w-48 bg-white/90 dark:bg-slate-800 px-2 py-1 text-sm text-slate-900 dark:text-slate-100 outline-none" />
                  <button type="submit" className="rounded p-1 hover:bg-white/20" aria-label="Simpan nama"><Check size={16} /></button>
                </form>
              ) : (
                <>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium">{name || DEFAULT_NAME}</span>
                  <button onClick={() => setEditingName(true)} className="rounded p-1 text-blue-200 hover:bg-white/20 hover:text-white" aria-label="Ubah nama peserta"><Pencil size={14} /></button>
                </>
              )}
            </div>
            <ThemeToggle className="h-10 w-10 rounded-xl" />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        {dbError && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-4 text-sm text-red-800 dark:text-red-200">
            <TriangleAlert size={18} className="mt-0.5 shrink-0" />
            <div><p className="font-semibold">Gagal mengakses IndexedDB</p><p>{dbError}</p></div>
          </div>
        )}

        {pendingSession && (
          <div className="flex flex-col gap-3 rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/40 p-4 sm:flex-row sm:items-center">
            <Clock size={22} className="shrink-0 text-amber-600 dark:text-amber-400" />
            <div className="flex-1 text-sm text-amber-900 dark:text-amber-200">
              <p className="font-semibold">Ada ujian yang belum selesai: {pendingSession.title}</p>
              <p>{Object.keys(pendingSession.answers).length} dari {pendingSession.questions.length} soal terjawab • sisa waktu {formatTime((pendingSession.endAt - Date.now()) / 1000)}</p>
            </div>
            <div className="flex gap-2">
              <button className={btn.secondary} onClick={onDiscardSession}>Buang</button>
              <button className={btn.warning} onClick={onResume}><Play size={16} /> Lanjutkan</button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Kolom kiri: mode & topik */}
          <section className="min-w-0 space-y-6 lg:col-span-2">
            <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 sm:p-5">
              <h2 className="mb-4 flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100"><Target size={18} className="text-blue-600 dark:text-blue-400" /> Pilih Mode Ujian</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {Object.values(MODES).map((m) => {
                  const active = mode === m.key
                  return (
                    <button key={m.key} onClick={() => setMode(m.key)} className={`rounded-xl border-2 p-4 text-left transition ${active ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/50' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-500'}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">{m.label}</span>
                        <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${active ? 'border-blue-600 dark:border-blue-500 bg-blue-600 text-white' : 'border-slate-300 dark:border-slate-600'}`}>{active && <Check size={12} strokeWidth={3} />}</span>
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400"><Timer size={14} /> {m.desc}</p>
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{m.key === 'full' ? 'Mensimulasikan durasi & jumlah soal SKB sesungguhnya.' : 'Latihan singkat terfokus pada topik yang dipilih.'}</p>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Filter Topik ({selected.size} dipilih)</h3>
                  <button onClick={() => setSelected(allSelected ? new Set() : new Set(allTopicNames))} className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                    {allSelected ? 'Kosongkan' : 'Pilih semua'}
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {allTopicNames.map((t, i) => {
                    const m = topicMeta(t)
                    const on = selected.has(t)
                    return (
                      <label key={t} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition ${on ? 'border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/30' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                        <input type="checkbox" checked={on} onChange={() => toggleTopic(t)} className="h-4 w-4 rounded border-slate-300 dark:border-slate-600 accent-blue-600" />
                        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${m.dot}`} />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-slate-800 dark:text-slate-200">{m.id ? `${i + 1}. ` : ''}{t}</span>
                          <span className="block truncate text-xs text-slate-500 dark:text-slate-400">{m.detail}</span>
                        </span>
                        <span className="shrink-0 rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:text-slate-400">{counts[t] || 0}</span>
                      </label>
                    )
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 sm:flex-row sm:items-center">
                <div className="flex-1 text-sm text-slate-600 dark:text-slate-400">
                  {pool.length === 0 ? (
                    <span className="text-red-600 dark:text-red-400">Tidak ada soal pada topik yang dipilih.</span>
                  ) : (
                    <>
                      Akan dimainkan <b className="text-slate-900 dark:text-slate-100">{willUse} soal</b> acak selama <b className="text-slate-900 dark:text-slate-100">{willMinutes} menit</b>
                      {willUse < cfg.count && <span className="block text-xs text-amber-700 dark:text-amber-300">Bank soal pada topik terpilih baru {pool.length} soal (target {cfg.count}). Import lebih banyak soal untuk simulasi penuh.</span>}
                    </>
                  )}
                </div>
                <button disabled={!pool.length || busy || !!dbError} onClick={() => onStart(mode, pool)} className={`${btn.primary} px-6 py-3`}>
                  <Play size={18} /> Mulai Ujian
                </button>
              </div>
            </div>

            {/* Riwayat */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100"><History size={18} className="text-blue-600 dark:text-blue-400" /> Riwayat Latihan</h2>
                <div className="flex gap-3">
                  {hasLastResult && <button onClick={onOpenLastResult} className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">Lihat hasil terakhir</button>}
                  {history.length > 0 && <button onClick={onClearHistory} className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline">Hapus riwayat</button>}
                </div>
              </div>
              {history.length === 0 ? (
                <p className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4 text-center text-sm text-slate-500 dark:text-slate-400">Belum ada riwayat. Mulai ujian pertamamu!</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700 text-left text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        <th className="py-2 pr-3 font-medium">Tanggal</th>
                        <th className="py-2 pr-3 font-medium">Mode</th>
                        <th className="hidden py-2 pr-3 text-center font-medium sm:table-cell">B/S/K</th>
                        <th className="py-2 pr-3 text-right font-medium">Skor</th>
                        <th className="py-2 text-right font-medium">%</th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.slice(0, 20).map((h) => {
                        const pct = h.total ? Math.round((h.correct / h.total) * 100) : 0
                        return (
                          <tr key={h.id} className="border-b border-slate-100 dark:border-slate-800 last:border-0">
                            <td className="whitespace-nowrap py-2 pr-3 text-slate-600 dark:text-slate-400">{formatDate(h.date)}</td>
                            <td className="py-2 pr-3 text-slate-800 dark:text-slate-200">{h.title}</td>
                            <td className="hidden whitespace-nowrap py-2 pr-3 text-center text-slate-600 dark:text-slate-400 sm:table-cell"><span className="text-emerald-600 dark:text-emerald-400">{h.correct}</span>/<span className="text-red-600 dark:text-red-400">{h.wrong}</span>/<span className="text-slate-400 dark:text-slate-500">{h.blank}</span></td>
                            <td className="whitespace-nowrap py-2 pr-3 text-right font-semibold text-slate-900 dark:text-slate-100">{h.score}<span className="font-normal text-slate-400 dark:text-slate-500">/{h.maxScore}</span></td>
                            <td className={`py-2 text-right font-semibold ${pct >= 70 ? 'text-emerald-600 dark:text-emerald-400' : pct >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>{pct}%</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>

          {/* Kolom kanan: bank soal */}
          <aside className="min-w-0 space-y-6">
            <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 sm:p-5">
              <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100"><Database size={18} className="text-blue-600 dark:text-blue-400" /> Bank Soal (IndexedDB)</h2>
              <div className="flex items-end gap-2">
                {dbStatus === 'loading' ? (
                  <LoaderCircle className="animate-spin text-blue-600 dark:text-blue-400" size={32} />
                ) : (
                  <span className="text-4xl font-bold tabular-nums text-slate-900 dark:text-slate-100">{bank.length.toLocaleString('id-ID')}</span>
                )}
                <span className="pb-1 text-sm text-slate-500 dark:text-slate-400">soal tersimpan</span>
              </div>
              <div className="mt-4 space-y-2.5">
                {allTopicNames.map((t, i) => {
                  const m = topicMeta(t)
                  const c = counts[t] || 0
                  return (
                    <div key={t}>
                      <div className="mb-1 flex justify-between gap-2 text-xs">
                        <span className="truncate text-slate-600 dark:text-slate-400" title={t}>{m.id ? `${i + 1}. ` : ''}{t}</span>
                        <span className="font-semibold tabular-nums text-slate-800 dark:text-slate-200">{c}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div className={`h-full rounded-full ${m.bar} transition-all`} style={{ width: `${(c / maxCount) * 100}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 sm:p-5">
              <h2 className="mb-4 flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100"><FileJson size={18} className="text-blue-600 dark:text-blue-400" /> Manajemen JSON</h2>
              <input
                ref={fileRef}
                type="file"
                accept=".json,application/json"
                multiple
                className="hidden"
                onChange={(e) => { const files = [...(e.target.files || [])]; e.target.value = ''; if (files.length) onImport(files) }}
              />
              <div className="grid grid-cols-1 gap-2">
                <button disabled={busy || !!dbError} onClick={() => fileRef.current?.click()} className={btn.primary}>
                  {busy ? <LoaderCircle size={16} className="animate-spin" /> : <Upload size={16} />} Import Bank Soal (JSON)
                </button>
                <button disabled={busy || !bank.length} onClick={onExport} className={btn.secondary}><Download size={16} /> Export Backup Soal (JSON)</button>
                <button onClick={onTemplate} className={btn.secondary}><FileDown size={16} /> Download Template JSON</button>
                <button disabled={busy || !!dbError} onClick={onReset} className={`${btn.secondary} border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40`}><RotateCcw size={16} /> Reset Bank Soal</button>
              </div>
              <p className="mt-4 flex gap-2 rounded-lg bg-blue-50 dark:bg-blue-950/50 p-3 text-xs text-blue-900 dark:text-blue-200">
                <Info size={14} className="mt-0.5 shrink-0" />
                <span>Import bersifat <b>menggabungkan</b>: soal lama tetap aman dan pertanyaan duplikat dilewati otomatis. Bisa memilih beberapa file sekaligus.</span>
              </p>
            </div>
          </aside>
        </div>

        <footer className="pb-6 pt-2 text-center text-xs text-slate-400 dark:text-slate-500">
          Seluruh data tersimpan lokal di browser Anda (IndexedDB & LocalStorage). Tanpa server, tanpa akun.
        </footer>
      </main>
    </div>
  )
}

/* =========================================================================
 * RUANG UJIAN
 * ========================================================================= */

function ExamPage({ session, name, setName, onChange, onSubmit, saveState }) {
  const [now, setNow] = useState(() => Date.now())
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const submittedRef = useRef(false)

  const total = session.questions.length
  const idx = session.current
  const q = session.questions[idx]
  const remaining = Math.max(0, Math.round((session.endAt - now) / 1000))
  const answeredCount = Object.keys(session.answers).length
  const doubtCount = session.doubts.length
  const unanswered = total - answeredCount

  const submit = useCallback((timeUp = false) => {
    if (submittedRef.current) return
    submittedRef.current = true
    onSubmit(session, timeUp)
  }, [onSubmit, session])

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (remaining <= 0) submit(true)
  }, [remaining, submit])

  const update = useCallback((patch) => onChange({ ...session, ...patch }), [onChange, session])

  const choose = useCallback((L) => update({ answers: { ...session.answers, [idx]: L } }), [update, session.answers, idx])
  const go = useCallback((i) => { update({ current: Math.min(total - 1, Math.max(0, i)) }); setNavOpen(false) }, [update, total])
  const toggleDoubt = useCallback(() => {
    const has = session.doubts.includes(idx)
    update({ doubts: has ? session.doubts.filter((d) => d !== idx) : [...session.doubts, idx] })
  }, [update, session.doubts, idx])

  const nextIdx = idx < total - 1 ? idx + 1 : idx
  const saveAndNext = () => {
    if (idx === total - 1) setConfirmOpen(true)
    else go(nextIdx)
  }
  const skip = () => {
    // Lewati: pindah ke soal berikutnya yang belum dijawab (berputar), atau berikutnya.
    for (let k = 1; k <= total; k++) {
      const j = (idx + k) % total
      if (!session.answers[j] && j !== idx) { go(j); return }
    }
    go(nextIdx)
  }

  // Pintasan keyboard: A–E memilih, panah kiri/kanan berpindah soal.
  useEffect(() => {
    const onKey = (e) => {
      if (confirmOpen || e.ctrlKey || e.metaKey || e.altKey) return
      const tag = (e.target?.tagName || '').toLowerCase()
      if (tag === 'input' || tag === 'textarea') return
      const k = e.key.toUpperCase()
      if (LETTERS.includes(k)) { e.preventDefault(); choose(k) }
      else if (e.key === 'ArrowRight') go(idx + 1)
      else if (e.key === 'ArrowLeft') go(idx - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [confirmOpen, choose, go, idx])

  const isDoubt = session.doubts.includes(idx)
  const selected = session.answers[idx]
  const lowTime = remaining <= 300

  const NavGrid = (
    <div>
      <div className="grid grid-cols-5 gap-1.5">
        {session.questions.map((_, i) => {
          const ans = !!session.answers[i]
          const dbt = session.doubts.includes(i)
          const cur = i === idx
          const color = dbt ? 'bg-amber-400 text-amber-950 border-amber-500' : ans ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700'
          return (
            <button key={i} onClick={() => go(i)} className={`relative aspect-square rounded-md border text-xs font-semibold tabular-nums transition sm:text-sm ${color} ${cur ? 'ring-2 ring-blue-600 ring-offset-1 dark:ring-offset-slate-900' : ''}`} aria-label={`Soal ${i + 1}`}>
              {i + 1}
            </button>
          )
        })}
      </div>
      <div className="mt-4 grid grid-cols-1 gap-1.5 text-xs text-slate-600 dark:text-slate-400">
        <span className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded border border-emerald-600 bg-emerald-500" /> Sudah dijawab ({answeredCount - session.doubts.filter((d) => session.answers[d]).length})</span>
        <span className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded border border-amber-500 bg-amber-400" /> Ragu-ragu ({doubtCount})</span>
        <span className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900" /> Belum dijawab ({unanswered})</span>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 dark:bg-slate-800">
      {/* Header ujian */}
      <header className="sticky top-0 z-30 bg-blue-800 dark:bg-slate-900 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5 sm:px-4">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <BookOpen size={22} className="hidden shrink-0 text-blue-200 sm:block" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold sm:text-base">{session.title}</p>
              <div className="flex items-center gap-1.5 text-xs text-blue-200">
                <User size={12} />
                <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} className="w-32 min-w-0 truncate rounded bg-transparent px-1 py-0.5 text-blue-100 outline-none hover:bg-white/10 focus:bg-white/15 sm:w-56" aria-label="Nama peserta" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-blue-200" title="Progres ujian disimpan otomatis di perangkat">
            {saveState === 'error' ? <TriangleAlert size={14} className="text-amber-300" /> : <CloudCheck size={14} />}
            <span className="hidden sm:inline">{saveState === 'error' ? 'Gagal menyimpan' : 'Tersimpan otomatis'}</span>
          </div>
          <ThemeToggle />
          <div className={`flex items-center gap-2 rounded-lg px-3 py-1.5 font-mono text-lg font-bold tabular-nums ${lowTime ? 'animate-pulse bg-red-600' : 'bg-white/15'}`} aria-live="polite">
            <Clock size={18} /> {formatTime(remaining)}
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 p-3 sm:p-4 lg:flex-row">
        {/* Panel soal (70%) */}
        <main className="flex min-w-0 flex-col rounded-2xl bg-white dark:bg-slate-900 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 lg:w-[70%]">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 dark:border-slate-800 px-4 py-3 sm:px-6">
            <span className="rounded-lg bg-blue-600 px-3 py-1 text-sm font-bold text-white">Soal No. {idx + 1}</span>
            <span className="text-sm text-slate-500 dark:text-slate-400">dari {total}</span>
            <TopicBadge topic={q.topic} className="ml-auto" />
          </div>

          <div className="flex-1 px-4 py-5 break-words sm:px-6">
            <p className="whitespace-pre-line text-[15px] leading-relaxed text-slate-800 dark:text-slate-200 sm:text-base">{q.question}</p>
            <div className="mt-6 space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban">
              {LETTERS.map((L) => {
                const on = selected === L
                return (
                  <label key={L} className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3 transition sm:p-3.5 ${on ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/50' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                    <input type="radio" name={`q-${idx}`} checked={on} onChange={() => choose(L)} className="sr-only" />
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold ${on ? 'border-blue-600 dark:border-blue-500 bg-blue-600 text-white' : 'border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400'}`}>{L}</span>
                    <span className="min-w-0 pt-0.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">{q.options[L]}</span>
                  </label>
                )
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 px-4 py-3 sm:px-6">
            <button onClick={() => go(idx - 1)} disabled={idx === 0} className={btn.secondary}><ChevronLeft size={16} /> <span className="hidden sm:inline">Sebelumnya</span></button>
            <button onClick={toggleDoubt} className={isDoubt ? btn.warning : `${btn.secondary} border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40`}>
              <Flag size={16} /> {isDoubt ? 'Batal Ragu' : 'Ragu-ragu'}
            </button>
            <div className="flex w-full gap-2 sm:ml-auto sm:w-auto [&>button]:flex-1 sm:[&>button]:flex-none">
              <button onClick={skip} className={btn.secondary}><SkipForward size={16} /> <span className="hidden sm:inline">Lewatkan Soal</span><span className="sm:hidden">Lewati</span></button>
              <button onClick={saveAndNext} className={btn.success}><Save size={16} /> <span className="hidden sm:inline">{idx === total - 1 ? 'Simpan & Selesai' : 'Simpan dan Lanjutkan'}</span><span className="sm:hidden">Simpan</span> <ChevronRight size={16} /></button>
            </div>
          </div>
        </main>

        {/* Panel navigasi (30%) */}
        <aside className="lg:w-[30%]">
          <div className="sticky top-20 rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800">
            <button onClick={() => setNavOpen((v) => !v)} className="flex w-full items-center justify-between lg:pointer-events-none">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100"><LayoutGrid size={16} className="text-blue-600 dark:text-blue-400" /> Navigasi Soal</h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">{answeredCount}/{total} terjawab <span className="lg:hidden">{navOpen ? '▲' : '▼'}</span></span>
            </button>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${(answeredCount / total) * 100}%` }} />
            </div>
            <div className={`mt-4 ${navOpen ? 'block' : 'hidden'} max-h-[50vh] overflow-y-auto pr-1 lg:block lg:max-h-[calc(100vh-18rem)]`}>{NavGrid}</div>
            <button onClick={() => setConfirmOpen(true)} className={`${btn.danger} mt-4 w-full`}><CircleCheck size={16} /> Selesai Ujian</button>
            <p className="mt-3 hidden text-center text-[11px] text-slate-400 dark:text-slate-500 lg:block">Pintasan: tombol A–E untuk menjawab, ← → untuk berpindah soal</p>
          </div>
        </aside>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Akhiri ujian sekarang?"
        tone={unanswered || doubtCount ? 'warning' : 'default'}
        icon={unanswered || doubtCount ? <TriangleAlert size={20} /> : <CircleCheck size={20} />}
        footer={
          <>
            <button className={btn.secondary} onClick={() => setConfirmOpen(false)}>Kembali Mengerjakan</button>
            <button className={btn.danger} onClick={() => { setConfirmOpen(false); submit(false) }}>Ya, Selesaikan Ujian</button>
          </>
        }
      >
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-3"><p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{answeredCount}</p><p className="text-xs text-emerald-800 dark:text-emerald-200">Dijawab</p></div>
          <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 p-3"><p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{doubtCount}</p><p className="text-xs text-amber-800 dark:text-amber-200">Ragu-ragu</p></div>
          <div className="rounded-lg bg-slate-100 dark:bg-slate-800 p-3"><p className="text-2xl font-bold text-slate-600 dark:text-slate-400">{unanswered}</p><p className="text-xs text-slate-700 dark:text-slate-300">Belum dijawab</p></div>
        </div>
        {(unanswered > 0 || doubtCount > 0) && (
          <p className="mt-4 rounded-lg bg-amber-50 dark:bg-amber-950/40 p-3 text-amber-900 dark:text-amber-200">
            Perhatian: masih ada {unanswered > 0 && <b>{unanswered} soal belum dijawab</b>}{unanswered > 0 && doubtCount > 0 && ' dan '}{doubtCount > 0 && <b>{doubtCount} soal ditandai ragu-ragu</b>}. Soal kosong bernilai 0.
          </p>
        )}
        <p className="mt-3 text-slate-600 dark:text-slate-400">Sisa waktu: <b>{formatTime(remaining)}</b>. Jawaban tidak dapat diubah setelah ujian diselesaikan.</p>
      </Modal>
    </div>
  )
}

/* =========================================================================
 * HALAMAN HASIL & PEMBAHASAN
 * ========================================================================= */

function ResultPage({ result, onHome, onRetryWrong, onRetrySame }) {
  const [filter, setFilter] = useState('all')
  const pct = result.total ? Math.round((result.correct / result.total) * 100) : 0
  const wrongItems = result.items.filter((x) => !x.isCorrect)
  const shown = filter === 'wrong' ? wrongItems : filter === 'doubt' ? result.items.filter((x) => x.doubt) : result.items
  const weakest = [...result.topicStats].sort((a, b) => a.pct - b.pct)[0]
  const grade = pct >= 80 ? { label: 'Sangat Baik', cls: 'text-emerald-600 dark:text-emerald-400' } : pct >= 65 ? { label: 'Baik', cls: 'text-blue-600 dark:text-blue-400' } : pct >= 50 ? { label: 'Cukup', cls: 'text-amber-600 dark:text-amber-400' } : { label: 'Perlu Ditingkatkan', cls: 'text-red-600 dark:text-red-400' }

  return (
    <div className="min-h-screen">
      <header className="bg-linear-to-r from-blue-800 dark:from-blue-950 via-blue-700 dark:via-blue-900 to-indigo-700 dark:to-indigo-950 text-white">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-5">
          <Award size={28} className="shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-xs uppercase tracking-wider text-blue-200">Hasil Ujian</p>
            <h1 className="text-base font-bold leading-tight sm:text-xl">{result.title}</h1>
          </div>
          <ThemeToggle />
          <button onClick={onHome} className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-3 py-2 text-sm font-semibold ring-1 ring-white/25 hover:bg-white/25" aria-label="Beranda"><House size={16} /> <span className="hidden sm:inline">Beranda</span></button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6">
        {result.timeUp && (
          <div className="flex items-center gap-2 rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/40 p-3 text-sm text-amber-900 dark:text-amber-200">
            <Clock size={16} /> Waktu habis — ujian dikumpulkan otomatis.
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 text-center shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 md:col-span-1">
            <p className="text-sm text-slate-500 dark:text-slate-400">{result.participant || DEFAULT_NAME}</p>
            <p className="mt-3 text-5xl font-extrabold sm:text-6xl tabular-nums text-slate-900 dark:text-slate-100">{result.score}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">dari skor maksimal {result.maxScore}</p>
            {result.total !== 100 && <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Setara skala 500: <b>{Math.round((result.score / result.maxScore) * 500)}</b></p>}
            <p className={`mt-3 text-lg font-bold ${grade.cls}`}>{grade.label} • {pct}%</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:col-span-2">
            <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800"><CircleCheck className="text-emerald-500" size={22} /><p className="mt-2 text-2xl font-bold sm:text-3xl text-slate-900 dark:text-slate-100">{result.correct}</p><p className="text-sm text-slate-500 dark:text-slate-400">Benar (+{POINTS_PER_CORRECT})</p></div>
            <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800"><CircleX className="text-red-500" size={22} /><p className="mt-2 text-2xl font-bold sm:text-3xl text-slate-900 dark:text-slate-100">{result.wrong}</p><p className="text-sm text-slate-500 dark:text-slate-400">Salah (0)</p></div>
            <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800"><Layers className="text-slate-400 dark:text-slate-500" size={22} /><p className="mt-2 text-2xl font-bold sm:text-3xl text-slate-900 dark:text-slate-100">{result.blank}</p><p className="text-sm text-slate-500 dark:text-slate-400">Tidak dijawab (0)</p></div>
            <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800"><Timer className="text-blue-500" size={22} /><p className="mt-2 text-2xl font-bold sm:text-3xl tabular-nums text-slate-900 dark:text-slate-100">{formatTime(result.usedSec)}</p><p className="text-sm text-slate-500 dark:text-slate-400">dari {formatTime(result.durationSec)}</p></div>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 sm:p-5">
          <h2 className="mb-4 flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100"><ChartColumn size={18} className="text-blue-600 dark:text-blue-400" /> Penguasaan per Topik</h2>
          <div className="space-y-4">
            {result.topicStats.map((t) => {
              const m = topicMeta(t.topic)
              return (
                <div key={t.topic}>
                  <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                    <span className="flex min-w-0 items-center gap-2 text-slate-700 dark:text-slate-300"><span className={`h-2.5 w-2.5 shrink-0 rounded-full ${m.dot}`} /><span className="truncate">{t.topic}</span></span>
                    <span className="shrink-0 tabular-nums text-slate-500 dark:text-slate-400">{t.correct}/{t.total} • <b className={t.pct >= 70 ? 'text-emerald-600 dark:text-emerald-400' : t.pct >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}>{t.pct}%</b></span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className={`h-full rounded-full ${m.bar} transition-all duration-700`} style={{ width: `${Math.max(t.pct, 2)}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
          {weakest && result.topicStats.length > 1 && weakest.pct < 100 && (
            <p className="mt-5 flex gap-2 rounded-lg bg-red-50 dark:bg-red-950/40 p-3 text-sm text-red-800 dark:text-red-200">
              <Target size={16} className="mt-0.5 shrink-0" />
              <span>Materi paling lemah: <b>{weakest.topic}</b> ({weakest.pct}%). Fokuskan latihan berikutnya pada topik ini.</span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <button disabled={!wrongItems.length} onClick={() => onRetryWrong(wrongItems)} className={`${btn.warning} flex-1`}><Repeat size={16} /> Ulangi Soal yang Salah ({wrongItems.length})</button>
          <button onClick={onRetrySame} className={`${btn.primary} flex-1`}><RotateCcw size={16} /> Ujian Baru (Mode Sama)</button>
          <button onClick={onHome} className={`${btn.secondary} flex-1`}><House size={16} /> Kembali ke Beranda</button>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800">
          <div className="flex flex-col gap-3 border-b border-slate-100 dark:border-slate-800 p-4 sm:flex-row sm:p-5 sm:items-center sm:justify-between">
            <h2 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100"><ListChecks size={18} className="text-blue-600 dark:text-blue-400" /> Pembahasan Soal</h2>
            <div className="grid grid-cols-3 rounded-lg bg-slate-100 dark:bg-slate-800 p-1 text-xs sm:inline-flex sm:text-sm">
              {[
                ['all', `Semua (${result.items.length})`],
                ['wrong', `Salah (${wrongItems.length})`],
                ['doubt', `Ragu (${result.items.filter((x) => x.doubt).length})`],
              ].map(([k, label]) => (
                <button key={k} onClick={() => setFilter(k)} className={`rounded-md px-2 py-1.5 font-medium transition sm:px-3 ${filter === k ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}>{label}</button>
              ))}
            </div>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {shown.length === 0 && <p className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">Tidak ada soal pada filter ini. 🎉</p>}
            {shown.map((it) => (
              <article key={it.no} className="break-words p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs font-bold text-white">No. {it.no}</span>
                  {it.isCorrect ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-900/40 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300"><CircleCheck size={12} /> Benar</span>
                  ) : it.isBlank ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:text-slate-400">Tidak dijawab</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-md bg-red-100 dark:bg-red-900/40 px-2 py-0.5 text-xs font-semibold text-red-700 dark:text-red-300"><CircleX size={12} /> Salah</span>
                  )}
                  {it.doubt && <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-900/40 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300"><Flag size={12} /> Ragu</span>}
                  <TopicBadge topic={it.topic} className="ml-auto" />
                </div>
                <p className="whitespace-pre-line leading-relaxed text-slate-800 dark:text-slate-200">{it.question}</p>
                <ul className="mt-3 space-y-1.5">
                  {LETTERS.map((L) => {
                    const isKey = L === it.correctAnswer
                    const isUserWrong = L === it.userAnswer && !isKey
                    const cls = isKey ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200' : isUserWrong ? 'border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    return (
                      <li key={L} className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-sm ${cls}`}>
                        <b className="w-4 shrink-0">{L}.</b>
                        <span className="min-w-0 flex-1">{it.options[L]}</span>
                        {isKey && <span className="shrink-0 text-xs font-semibold text-emerald-700 dark:text-emerald-300">Kunci{it.userAnswer === L ? ' • Jawaban Anda' : ''}</span>}
                        {isUserWrong && <span className="shrink-0 text-xs font-semibold text-red-700 dark:text-red-300">Jawaban Anda</span>}
                      </li>
                    )
                  })}
                </ul>
                <div className="mt-3 rounded-lg border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-950/50 p-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p className="mb-1 font-semibold text-blue-900 dark:text-blue-200">Pembahasan</p>
                  <p className="whitespace-pre-line">{it.explanation}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

/* =========================================================================
 * APLIKASI UTAMA
 * ========================================================================= */

export default function App() {
  const [view, setView] = useState('home')
  const [bank, setBank] = useState([])
  const [dbStatus, setDbStatus] = useState('loading')
  const [dbError, setDbError] = useState('')
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState(null)
  const [name, setNameState] = useState(() => ls.get(LS_KEYS.prefs, {}).name || DEFAULT_NAME)
  const [history, setHistory] = useState(() => ls.get(LS_KEYS.history, []))
  const [session, setSession] = useState(() => ls.get(LS_KEYS.session, null))
  const [result, setResult] = useState(null)
  const [saveState, setSaveState] = useState('saved')
  const [importReport, setImportReport] = useState(null)
  const [resetStep, setResetStep] = useState(0)
  const [resetText, setResetText] = useState('')
  const lastConfigRef = useRef(null)

  const notify = useCallback((message, type = 'success', duration) => setToast({ message, type, duration, at: Date.now() }), [])

  const reloadBank = useCallback(async () => {
    try {
      const all = await idb.getAll()
      setBank(all || [])
      setDbError('')
    } catch (e) {
      setDbError(e?.message || String(e))
    } finally {
      setDbStatus('ready')
    }
  }, [])

  // Inisialisasi: buka DB, seed bila kosong, muat bank soal.
  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        await ensureSeeded()
      } catch (e) {
        if (alive) setDbError(e?.message || String(e))
      }
      if (alive) await reloadBank()
    })()
    return () => { alive = false }
  }, [reloadBank])

  // Sinkronkan jumlah soal secara real-time antar-tab.
  useEffect(() => {
    let ch
    try {
      ch = new BroadcastChannel('catptp')
      ch.onmessage = (e) => { if (e.data === 'bank-changed') reloadBank() }
    } catch { /* BroadcastChannel tidak tersedia */ }
    return () => { try { ch?.close() } catch { /* abaikan */ } }
  }, [reloadBank])
  const broadcast = () => { try { const c = new BroadcastChannel('catptp'); c.postMessage('bank-changed'); c.close() } catch { /* abaikan */ } }

  const setName = (v) => {
    setNameState(v)
    ls.set(LS_KEYS.prefs, { ...ls.get(LS_KEYS.prefs, {}), name: v })
  }

  /* ---------- Sesi ujian ---------- */

  const persistSession = useCallback((s) => {
    setSession(s)
    setSaveState(ls.set(LS_KEYS.session, s) ? 'saved' : 'error')
  }, [])

  const beginSession = (s) => {
    persistSession({ ...s, participant: name || DEFAULT_NAME })
    setView('exam')
    window.scrollTo(0, 0)
  }

  const startExam = (modeKey, pool) => {
    const cfg = MODES[modeKey]
    const picked = shuffle(pool).slice(0, cfg.count)
    if (!picked.length) { notify('Tidak ada soal untuk dimainkan.', 'error'); return }
    lastConfigRef.current = { modeKey, topics: [...new Set(pool.map((q) => q.topic))] }
    beginSession(createSession({
      mode: modeKey,
      title: `${cfg.label} SKB PTP Ahli Pertama`,
      questions: picked,
      secondsPerQuestion: (cfg.minutes * 60) / cfg.count,
    }))
  }

  const submitExam = useCallback((s, timeUp) => {
    const r = gradeSession({ ...s, participant: name || DEFAULT_NAME }, { timeUp })
    const { items, ...summary } = r
    void items
    const nextHistory = [summary, ...ls.get(LS_KEYS.history, [])].slice(0, 100)
    ls.set(LS_KEYS.history, nextHistory)
    setHistory(nextHistory)
    if (!ls.set(LS_KEYS.lastResult, r)) ls.remove(LS_KEYS.lastResult)
    ls.remove(LS_KEYS.session)
    setSession(null)
    setResult(r)
    setView('result')
    window.scrollTo(0, 0)
  }, [name])

  // Bila sesi tersimpan sudah lewat waktu saat aplikasi dibuka, langsung nilai.
  useEffect(() => {
    if (session && view === 'home' && session.endAt <= Date.now()) {
      submitExam(session, true)
      notify('Waktu ujian sebelumnya telah habis, jawaban dikumpulkan otomatis.', 'warning', 6000)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const retryWrong = (wrongItems) => {
    lastConfigRef.current = null
    beginSession(createSession({
      mode: 'retry',
      title: 'Latihan Ulang Soal yang Salah',
      questions: shuffle(wrongItems),
      secondsPerQuestion: 60,
    }))
  }

  const retrySame = () => {
    const cfg = lastConfigRef.current
    const modeKey = cfg?.modeKey || (result?.mode === 'topic' ? 'topic' : 'full')
    const pool = cfg ? bank.filter((q) => cfg.topics.includes(q.topic)) : bank
    startExam(modeKey, pool.length ? pool : bank)
  }

  /* ---------- Manajemen JSON ---------- */

  const handleImport = async (files) => {
    setBusy(true)
    const report = { files: [], added: 0, duplicates: 0, invalid: 0, errors: [] }
    try {
      const existing = new Set(bank.map((q) => q.key || questionKey(q.question)))
      const toAdd = []
      for (const file of files) {
        const fr = { name: file.name, added: 0, duplicates: 0, invalid: 0, error: '' }
        try {
          const text = await file.text()
          let data
          try {
            data = JSON.parse(text.replace(/^﻿/, '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, ''))
          } catch (e) {
            throw new Error(`JSON tidak valid: ${e.message}`)
          }
          const arr = Array.isArray(data) ? data : Array.isArray(data?.questions) ? data.questions : null
          if (!arr) throw new Error('Struktur harus berupa array soal, atau objek dengan properti "questions".')
          arr.forEach((raw, i) => {
            const { item, error } = validateQuestion(raw, i)
            if (error) {
              fr.invalid++
              if (report.errors.length < 30) report.errors.push(`${file.name} → ${error}`)
              return
            }
            if (existing.has(item.key)) { fr.duplicates++; return }
            existing.add(item.key)
            toAdd.push({ ...item, uid: uid(), createdAt: new Date().toISOString(), source: file.name })
            fr.added++
          })
        } catch (e) {
          fr.error = e?.message || String(e)
        }
        report.files.push(fr)
        report.added += fr.added
        report.duplicates += fr.duplicates
        report.invalid += fr.invalid
      }
      if (toAdd.length) {
        // Simpan bertahap agar transaksi tetap ringan pada ribuan soal.
        for (let i = 0; i < toAdd.length; i += 500) await idb.putMany(toAdd.slice(i, i + 500))
        await reloadBank()
        broadcast()
      }
      setImportReport(report)
    } catch (e) {
      notify(`Import gagal: ${e?.message || e}`, 'error', 7000)
    } finally {
      setBusy(false)
    }
  }

  const handleExport = async () => {
    setBusy(true)
    try {
      const all = await idb.getAll()
      if (!all.length) { notify('Bank soal kosong, tidak ada yang diekspor.', 'warning'); return }
      const order = (name) => { const i = TOPICS.findIndex((t) => t.name === name); return i === -1 ? 99 : i }
      const sorted = [...all].sort((a, b) => order(a.topic) - order(b.topic) || String(a.createdAt).localeCompare(String(b.createdAt)))
      const stamp = new Date().toISOString().slice(0, 10)
      downloadJSON(sorted.map(toExportShape), `backup-bank-soal-skb-ptp-${stamp}-${all.length}soal.json`)
      notify(`${all.length} soal berhasil diekspor.`)
    } catch (e) {
      notify(`Export gagal: ${e?.message || e}`, 'error', 7000)
    } finally {
      setBusy(false)
    }
  }

  const handleTemplate = () => {
    try {
      downloadJSON(TEMPLATE_JSON, 'template-bank-soal-skb-ptp.json')
    } catch (e) {
      notify(`Gagal mengunduh template: ${e?.message || e}`, 'error')
    }
  }

  const doReset = async () => {
    setBusy(true)
    try {
      const seed = await buildSeed()
      await idb.clear()
      await putInChunks(seed)
      localStorage.setItem(LS_SEED_VERSION, String(SEED_VERSION))
      await reloadBank()
      broadcast()
      notify(`Bank soal direset ke ${seed.length.toLocaleString('id-ID')} soal bawaan.`)
    } catch (e) {
      notify(`Reset gagal: ${e?.message || e}`, 'error', 7000)
    } finally {
      setBusy(false)
      setResetStep(0)
      setResetText('')
    }
  }

  const lastResult = view === 'home' ? ls.get(LS_KEYS.lastResult, null) : null

  /* ---------- Render ---------- */

  return (
    <>
      {view === 'exam' && session ? (
        <ExamPage session={session} name={name} setName={setName} onChange={persistSession} onSubmit={submitExam} saveState={saveState} />
      ) : view === 'result' && result ? (
        <ResultPage result={result} onHome={() => { setView('home'); window.scrollTo(0, 0) }} onRetryWrong={retryWrong} onRetrySame={retrySame} />
      ) : (
        <HomePage
          bank={bank}
          dbStatus={dbStatus}
          dbError={dbError}
          name={name}
          setName={setName}
          history={history}
          pendingSession={session && session.endAt > Date.now() ? session : null}
          onStart={startExam}
          onResume={() => setView('exam')}
          onDiscardSession={() => { ls.remove(LS_KEYS.session); setSession(null); notify('Sesi ujian dibuang.') }}
          onImport={handleImport}
          onExport={handleExport}
          onTemplate={handleTemplate}
          onReset={() => setResetStep(1)}
          onClearHistory={() => { if (window.confirm('Hapus seluruh riwayat latihan?')) { ls.remove(LS_KEYS.history); ls.remove(LS_KEYS.lastResult); setHistory([]) } }}
          hasLastResult={!!lastResult}
          onOpenLastResult={() => { if (lastResult) { setResult(lastResult); setView('result'); window.scrollTo(0, 0) } }}
          busy={busy}
        />
      )}

      {/* Laporan import */}
      <Modal
        open={!!importReport}
        onClose={() => setImportReport(null)}
        title="Hasil Import Bank Soal"
        tone={importReport?.added ? 'default' : 'warning'}
        icon={<FileUp size={20} />}
        wide
        footer={<button className={btn.primary} onClick={() => setImportReport(null)}>Tutup</button>}
      >
        {importReport && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-3"><p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{importReport.added}</p><p className="text-xs text-emerald-800 dark:text-emerald-200">Soal baru ditambahkan</p></div>
              <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 p-3"><p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{importReport.duplicates}</p><p className="text-xs text-amber-800 dark:text-amber-200">Duplikat dilewati</p></div>
              <div className="rounded-lg bg-red-50 dark:bg-red-950/40 p-3"><p className="text-2xl font-bold text-red-600 dark:text-red-400">{importReport.invalid}</p><p className="text-xs text-red-800 dark:text-red-200">Tidak valid</p></div>
            </div>
            <div className="space-y-1.5">
              {importReport.files.map((f) => (
                <div key={f.name} className="flex items-start gap-2 rounded-lg border border-slate-200 dark:border-slate-700 p-2.5">
                  <FileJson size={16} className={`mt-0.5 shrink-0 ${f.error ? 'text-red-500' : 'text-slate-400 dark:text-slate-500'}`} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-slate-800 dark:text-slate-200">{f.name}</p>
                    {f.error ? <p className="text-xs text-red-600 dark:text-red-400">{f.error}</p> : <p className="text-xs text-slate-500 dark:text-slate-400">+{f.added} baru • {f.duplicates} duplikat • {f.invalid} tidak valid</p>}
                  </div>
                </div>
              ))}
            </div>
            {importReport.errors.length > 0 && (
              <details className="rounded-lg bg-red-50 dark:bg-red-950/40 p-3 text-xs text-red-800 dark:text-red-200">
                <summary className="cursor-pointer font-semibold">Detail kesalahan validasi ({importReport.errors.length}{importReport.invalid > importReport.errors.length ? '+' : ''})</summary>
                <ul className="mt-2 list-disc space-y-1 pl-4">{importReport.errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
              </details>
            )}
            <p className="text-slate-600 dark:text-slate-400">Total bank soal sekarang: <b>{bank.length.toLocaleString('id-ID')}</b> soal.</p>
          </div>
        )}
      </Modal>

      {/* Reset: konfirmasi ganda */}
      <Modal
        open={resetStep === 1}
        onClose={() => setResetStep(0)}
        title="Reset bank soal?"
        tone="danger"
        icon={<Trash2 size={20} />}
        footer={
          <>
            <button className={btn.secondary} onClick={() => setResetStep(0)}>Batal</button>
            <button className={btn.danger} onClick={() => setResetStep(2)}>Ya, lanjutkan</button>
          </>
        }
      >
        <p>Seluruh <b>{bank.length.toLocaleString('id-ID')} soal</b> di IndexedDB akan dihapus dan diganti dengan soal bawaan (±2.080 soal latihan HOTS).</p>
        <p className="mt-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 p-3 text-amber-900 dark:text-amber-200">Disarankan melakukan <b>Export Backup Soal</b> terlebih dahulu.</p>
        <button className={`${btn.secondary} mt-3 w-full`} onClick={handleExport}><Download size={16} /> Export Backup Sekarang</button>
      </Modal>
      <Modal
        open={resetStep === 2}
        onClose={() => { setResetStep(0); setResetText('') }}
        title="Konfirmasi terakhir"
        tone="danger"
        icon={<TriangleAlert size={20} />}
        footer={
          <>
            <button className={btn.secondary} onClick={() => { setResetStep(0); setResetText('') }}>Batal</button>
            <button className={btn.danger} disabled={resetText.trim().toUpperCase() !== 'RESET' || busy} onClick={doReset}>
              {busy ? <LoaderCircle size={16} className="animate-spin" /> : <Trash2 size={16} />} Hapus & Reset
            </button>
          </>
        }
      >
        <p>Tindakan ini tidak dapat dibatalkan. Ketik <b className="font-mono">RESET</b> untuk mengonfirmasi.</p>
        <input autoFocus value={resetText} onChange={(e) => setResetText(e.target.value)} placeholder="RESET" className="mt-3 w-full rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-2 font-mono outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200" />
      </Modal>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
