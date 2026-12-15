import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import {
  Award, BookOpen, ChartColumn, Check, ChevronLeft, ChevronRight, CircleCheck, CircleX, Clock,
  CloudCheck, Database, KeyRound, Flag, GraduationCap, History, House, Info, Layers, LayoutGrid, ListChecks,
  LoaderCircle, LogOut, Pencil, Play, Repeat, RotateCcw, Save, ShieldCheck, SkipForward, Target, Timer,
  TriangleAlert, User,
} from 'lucide-react'
import { supabase, rpc, errMsg } from './lib/supabase.js'
import AuthPage, { ChangePasswordModal } from './AuthPage.jsx'
import {
  DEFAULT_NAME, LETTERS, MODES, POINTS_PER_CORRECT, TOPICS, Modal, ThemeToggle, Toast, TopicBadge, btn,
  formatDate, formatTime, ls, normalizeResult, topicMeta,
} from './shared.jsx'

const AdminPage = lazy(() => import('./AdminPage.jsx'))
const MateriPage = lazy(() => import('./MateriPage.jsx'))

/* =========================================================================
 * HALAMAN BERANDA
 * ========================================================================= */

function HomePage({ counts, countsStatus, loadError, profile, onRename, history, pendingSession, onStart, onResume, onDiscardSession, onClearHistory, onOpenAttempt, isAdmin, onLogout, busy, notify }) {
  const [mode, setMode] = useState('full')
  const [changingPw, setChangingPw] = useState(false)
  const [selected, setSelected] = useState(() => new Set(TOPICS.map((t) => t.name)))
  const [editingName, setEditingName] = useState(false)
  const [name, setName] = useState(profile.full_name || '')
  useEffect(() => { setName(profile.full_name || '') }, [profile.full_name])
  const saveName = () => {
    setEditingName(false)
    const v = name.trim()
    if (v && v !== profile.full_name) onRename(v)
    else setName(profile.full_name || '')
  }
  const extraTopics = Object.keys(counts).filter((t) => !TOPICS.some((x) => x.name === t))
  const allTopicNames = [...TOPICS.map((t) => t.name), ...extraTopics]

  const chosenTopics = allTopicNames.filter((t) => selected.has(t))
  const poolSize = chosenTopics.reduce((a, t) => a + (counts[t] || 0), 0)
  const bankTotal = Object.values(counts).reduce((a, b) => a + b, 0)
  const cfg = MODES[mode]
  const willUse = Math.min(cfg.count, poolSize)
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
                <form onSubmit={(e) => { e.preventDefault(); saveName() }} className="flex min-w-0 flex-1 items-center gap-1">
                  <input autoFocus value={name} onChange={(e) => setName(e.target.value)} onBlur={saveName} maxLength={80} className="w-full min-w-0 rounded sm:w-48 bg-white/90 dark:bg-slate-800 px-2 py-1 text-sm text-slate-900 dark:text-slate-100 outline-none" />
                  <button type="submit" className="rounded p-1 hover:bg-white/20" aria-label="Simpan nama"><Check size={16} /></button>
                </form>
              ) : (
                <>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium">{profile.full_name || DEFAULT_NAME}</span>
                  <button onClick={() => setEditingName(true)} className="rounded p-1 text-blue-200 hover:bg-white/20 hover:text-white" aria-label="Ubah nama peserta"><Pencil size={14} /></button>
                </>
              )}
            </div>
            <ThemeToggle className="h-10 w-10 rounded-xl" />
            {isAdmin && <a href="#/admin" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 transition hover:bg-white/25" title="Panel admin" aria-label="Panel admin"><ShieldCheck size={18} /></a>}
            <button onClick={() => setChangingPw(true)} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 transition hover:bg-white/25" title="Ganti kata sandi" aria-label="Ganti kata sandi"><KeyRound size={18} /></button>
            <button onClick={onLogout} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 transition hover:bg-white/25" title="Keluar" aria-label="Keluar"><LogOut size={18} /></button>
            </div>
          </div>
        </div>
      </header>

      <ChangePasswordModal open={changingPw} onClose={() => setChangingPw(false)} email={profile.email} onDone={() => { setChangingPw(false); notify?.('Kata sandi berhasil diganti.') }} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        {loadError && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-4 text-sm text-red-800 dark:text-red-200">
            <TriangleAlert size={18} className="mt-0.5 shrink-0" />
            <div><p className="font-semibold">Gagal memuat data</p><p>{loadError}</p></div>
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
            <a href="#/materi" className="group flex items-center gap-4 rounded-2xl bg-linear-to-r from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/30 p-4 shadow-sm ring-1 ring-amber-200 dark:ring-amber-900 transition hover:ring-amber-400 sm:p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white"><BookOpen size={24} /></span>
              <div className="min-w-0 flex-1">
                <h2 className="font-semibold text-slate-900 dark:text-slate-100">Ringkasan Materi Cepat</h2>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">Baca dulu sebelum latihan: ringkasan 7 topik ujian, plus cheat sheet inti desain instruksional, teori belajar, prinsip Mayer, dan regulasi PTP.</p>
              </div>
              <ChevronRight size={20} className="shrink-0 text-amber-600 dark:text-amber-400 transition group-hover:translate-x-0.5" />
            </a>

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
                        {m.id > 0 && (
                          <a href={`#/materi/topik-${m.id}`} className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 ring-1 ring-amber-200 dark:ring-amber-800 transition hover:bg-amber-50 dark:hover:bg-amber-950/40" aria-label={`Baca ringkasan materi ${t}`} title="Baca ringkasan materi topik ini">
                            <BookOpen size={14} /> <span className="hidden sm:inline">Materi</span>
                          </a>
                        )}
                        <span className="shrink-0 rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:text-slate-400">{counts[t] || 0}</span>
                      </label>
                    )
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 sm:flex-row sm:items-center">
                <div className="flex-1 text-sm text-slate-600 dark:text-slate-400">
                  {countsStatus === 'loading' ? (
                    <span className="inline-flex items-center gap-2"><LoaderCircle size={14} className="animate-spin" /> Memuat bank soal…</span>
                  ) : poolSize === 0 ? (
                    <span className="text-red-600 dark:text-red-400">Tidak ada soal pada topik yang dipilih.</span>
                  ) : (
                    <>
                      Akan dimainkan <b className="text-slate-900 dark:text-slate-100">{willUse} soal</b> acak selama <b className="text-slate-900 dark:text-slate-100">{willMinutes} menit</b>
                      {willUse < cfg.count && <span className="block text-xs text-amber-700 dark:text-amber-300">Bank soal pada topik terpilih baru {poolSize} soal (target {cfg.count}).</span>}
                    </>
                  )}
                </div>
                <button disabled={!poolSize || busy || !!loadError} onClick={() => onStart(mode, chosenTopics)} className={`${btn.primary} px-6 py-3`}>
                  {busy ? <LoaderCircle size={18} className="animate-spin" /> : <Play size={18} />} Mulai Ujian
                </button>
              </div>
            </div>

            {/* Riwayat */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100"><History size={18} className="text-blue-600 dark:text-blue-400" /> Riwayat Latihan</h2>
                <div className="flex gap-3">
                  {history.length > 0 && <button onClick={() => onOpenAttempt(history[0].id)} className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">Lihat hasil terakhir</button>}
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
                          <tr key={h.id} onClick={() => onOpenAttempt(h.id)} title="Lihat pembahasan" className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 border-b border-slate-100 dark:border-slate-800 last:border-0">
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
              <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100"><Database size={18} className="text-blue-600 dark:text-blue-400" /> Bank Soal</h2>
              <div className="flex items-end gap-2">
                {countsStatus === 'loading' ? (
                  <LoaderCircle className="animate-spin text-blue-600 dark:text-blue-400" size={32} />
                ) : (
                  <span className="text-4xl font-bold tabular-nums text-slate-900 dark:text-slate-100">{bankTotal.toLocaleString('id-ID')}</span>
                )}
                <span className="pb-1 text-sm text-slate-500 dark:text-slate-400">soal aktif</span>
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

            {isAdmin ? (
              <a href="#/admin" className="block rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 transition hover:ring-blue-400 sm:p-5">
                <h2 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100"><ShieldCheck size={18} className="text-blue-600 dark:text-blue-400" /> Panel Admin</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Kelola bank soal, import/export JSON, peserta, dan lihat statistik latihan.</p>
                {bankTotal === 0 && countsStatus === 'ready' && <p className="mt-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-900 dark:text-amber-200">Bank soal masih kosong. Buka Panel Admin → Soal → <b>Isi Soal Bawaan</b>.</p>}
              </a>
            ) : (
              <p className="flex gap-2 rounded-2xl bg-blue-50 dark:bg-blue-950/50 p-4 text-xs text-blue-900 dark:text-blue-200">
                <Info size={14} className="mt-0.5 shrink-0" />
                <span>Kunci jawaban dan pembahasan ditampilkan setelah ujian dikumpulkan. Riwayat tersimpan di akun Anda dan bisa dibuka dari perangkat mana pun.</span>
              </p>
            )}
          </aside>
        </div>

        <footer className="pb-6 pt-2 text-center text-xs text-slate-400 dark:text-slate-500">
          Masuk sebagai {profile.email}. Soal latihan disusun untuk persiapan SKB, bukan soal resmi ujian.
        </footer>
      </main>
    </div>
  )
}

/* =========================================================================
 * RUANG UJIAN
 * ========================================================================= */

function ExamPage({ session, name, onChange, onSubmit, saveState }) {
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
                <span className="truncate px-1 py-0.5 text-blue-100">{name || DEFAULT_NAME}</span>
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

function ResultPage({ result, onHome, onRetryWrong, onRetrySame, readOnly = false, homeLabel = 'Kembali ke Beranda' }) {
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
          {!readOnly && <button disabled={!wrongItems.length} onClick={() => onRetryWrong(wrongItems)} className={`${btn.warning} flex-1`}><Repeat size={16} /> Ulangi Soal yang Salah ({wrongItems.length})</button>}
          {!readOnly && <button onClick={onRetrySame} className={`${btn.primary} flex-1`}><RotateCcw size={16} /> Ujian Baru (Mode Sama)</button>}
          <button onClick={onHome} className={`${btn.secondary} flex-1`}><House size={16} /> {homeLabel}</button>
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

/* =========================================================================
 * APLIKASI LATIHAN (setelah login)
 * ========================================================================= */

const sessionKey = (userId) => `catptp.session.${userId}`

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function Splash({ text = 'Memuat…' }) {
  return (
    <div className="flex min-h-screen items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
      <LoaderCircle className="animate-spin text-blue-600" size={28} /> {text}
    </div>
  )
}

function PracticeApp({ profile, setProfile, notify }) {
  const userId = profile.id
  const isAdmin = profile.role === 'admin'
  const hash = useHashRoute()
  const [view, setView] = useState('home')
  const [counts, setCounts] = useState({})
  const [countsStatus, setCountsStatus] = useState('loading')
  const [loadError, setLoadError] = useState('')
  const [history, setHistory] = useState([])
  const [session, setSession] = useState(() => ls.get(sessionKey(userId), null))
  const [result, setResult] = useState(null)
  const [resultFrom, setResultFrom] = useState('home')
  const [saveState, setSaveState] = useState('saved')
  const [busy, setBusy] = useState(false)
  const [submitState, setSubmitState] = useState(null)
  const lastConfigRef = useRef(null)

  const loadCounts = useCallback(async () => {
    try {
      const data = await rpc('topic_counts')
      const c = {}
      ;(data || []).forEach((r) => { c[r.topic] = Number(r.n) })
      setCounts(c)
      setLoadError('')
    } catch (e) {
      setLoadError(errMsg(e))
    } finally {
      setCountsStatus('ready')
    }
  }, [])

  const loadHistory = useCallback(async () => {
    const { data, error } = await supabase
      .from('attempts')
      .select('id,finished_at,title,mode,total,correct,wrong,blank,score,max_score')
      .eq('user_id', userId)
      .order('finished_at', { ascending: false })
      .limit(50)
    if (error) { notify(`Gagal memuat riwayat: ${errMsg(error)}`, 'error'); return }
    setHistory(data.map((a) => ({
      id: a.id, date: a.finished_at, title: a.title, mode: a.mode, total: a.total,
      correct: a.correct, wrong: a.wrong, blank: a.blank, score: a.score, maxScore: a.max_score,
    })))
  }, [userId, notify])

  useEffect(() => { loadCounts(); loadHistory() }, [loadCounts, loadHistory])

  const persistSession = useCallback((s) => {
    setSession(s)
    setSaveState(ls.set(sessionKey(userId), s) ? 'saved' : 'error')
  }, [userId])

  const clearSession = useCallback(() => {
    ls.remove(sessionKey(userId))
    setSession(null)
  }, [userId])

  const showResult = useCallback((r, from = 'home') => {
    setResult(normalizeResult(r))
    setResultFrom(from)
    setView('result')
    window.scrollTo(0, 0)
  }, [])

  const begin = async (args) => {
    setBusy(true)
    try {
      const d = await rpc('start_exam', args)
      const now = Date.now()
      persistSession({
        id: d.sessionId, mode: d.mode, title: d.title, questions: d.questions,
        answers: {}, doubts: [], current: 0, startedAt: now, endAt: now + d.durationSec * 1000, durationSec: d.durationSec,
      })
      setView('exam')
      window.scrollTo(0, 0)
    } catch (e) {
      notify(`Gagal memulai ujian: ${errMsg(e)}`, 'error', 7000)
    } finally {
      setBusy(false)
    }
  }

  const startExam = (modeKey, topics) => {
    lastConfigRef.current = { modeKey, topics }
    begin({ p_mode: modeKey, p_topics: topics, p_count: MODES[modeKey].count })
  }

  const submitExam = useCallback(async (s, timeUp) => {
    setSubmitState({ status: 'sending', session: s, timeUp })
    try {
      const r = await rpc('submit_exam', { p_session: s.id, p_answers: s.answers, p_doubts: s.doubts, p_time_up: !!timeUp })
      clearSession()
      setSubmitState(null)
      showResult(r)
      loadHistory()
    } catch (e) {
      setSubmitState({ status: 'error', session: s, timeUp, message: errMsg(e) })
    }
  }, [clearSession, showResult, loadHistory])

  // Sesi tersimpan yang sudah lewat waktu saat aplikasi dibuka → kumpulkan otomatis.
  useEffect(() => {
    if (session && session.endAt <= Date.now()) {
      submitExam(session, true)
      notify('Waktu ujian sebelumnya telah habis, jawaban dikumpulkan otomatis.', 'warning', 6000)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const retryWrong = (wrongItems) => {
    lastConfigRef.current = null
    begin({ p_mode: 'retry', p_ids: wrongItems.map((x) => x.id) })
  }

  const retrySame = () => {
    const cfg = lastConfigRef.current
    const modeKey = cfg?.modeKey || (result?.mode === 'topic' ? 'topic' : 'full')
    const topics = cfg?.topics || Object.keys(counts).filter((t) => counts[t] > 0)
    startExam(modeKey, topics)
  }

  const openAttempt = async (id, from = 'home') => {
    setBusy(true)
    try {
      showResult(await rpc('get_attempt_review', { p_attempt: id }), from)
    } catch (e) {
      notify(`Gagal membuka pembahasan: ${errMsg(e)}`, 'error')
    } finally {
      setBusy(false)
    }
  }

  const clearHistory = async () => {
    if (!window.confirm('Hapus seluruh riwayat latihan Anda? Tindakan ini tidak dapat dibatalkan.')) return
    const { error } = await supabase.from('attempts').delete().eq('user_id', userId)
    if (error) { notify(errMsg(error), 'error'); return }
    setHistory([])
    notify('Riwayat latihan dihapus.')
  }

  const rename = async (fullName) => {
    try {
      await rpc('update_my_profile', { p_full_name: fullName })
      setProfile((p) => ({ ...p, full_name: fullName.slice(0, 80) }))
      notify('Nama diperbarui.')
    } catch (e) {
      notify(errMsg(e), 'error')
    }
  }

  const logout = async () => {
    if (session && !window.confirm('Ada ujian yang belum selesai. Progresnya tetap tersimpan di perangkat ini. Keluar sekarang?')) return
    await supabase.auth.signOut()
  }

  const goHomeFromResult = () => {
    setView('home')
    window.scrollTo(0, 0)
  }

  let page
  if (view === 'exam' && session) {
    page = <ExamPage session={session} name={profile.full_name} onChange={persistSession} onSubmit={submitExam} saveState={saveState} />
  } else if (view === 'result' && result) {
    page = (
      <ResultPage
        result={result}
        onHome={goHomeFromResult}
        onRetryWrong={retryWrong}
        onRetrySame={retrySame}
        readOnly={resultFrom === 'admin'}
        homeLabel={resultFrom === 'admin' ? 'Kembali ke Panel Admin' : 'Kembali ke Beranda'}
      />
    )
  } else if (hash.startsWith('#/materi')) {
    page = (
      <Suspense fallback={<Splash text="Memuat materi…" />}>
        <MateriPage
          target={hash.split('/')[2]}
          busy={busy}
          onBack={() => { window.location.hash = '' }}
          onPractice={(topics) => { window.location.hash = ''; startExam('topic', topics) }}
        />
      </Suspense>
    )
  } else if (hash.startsWith('#/admin')) {
    page = (
      <Suspense fallback={<Splash text="Memuat panel admin…" />}>
        <AdminPage profile={profile} notify={notify} onOpenReview={(id) => openAttempt(id, 'admin')} onBankChanged={loadCounts} />
      </Suspense>
    )
  } else {
    page = (
      <HomePage
        counts={counts}
        countsStatus={countsStatus}
        loadError={loadError}
        profile={profile}
        onRename={rename}
        history={history}
        pendingSession={session && session.endAt > Date.now() ? session : null}
        onStart={startExam}
        onResume={() => setView('exam')}
        onDiscardSession={() => { clearSession(); notify('Sesi ujian dibuang.') }}
        onClearHistory={clearHistory}
        onOpenAttempt={(id) => openAttempt(id)}
        isAdmin={isAdmin}
        onLogout={logout}
        busy={busy}
        notify={notify}
      />
    )
  }

  return (
    <>
      {page}

      <Modal open={submitState?.status === 'sending'} title="Mengirim jawaban…" icon={<LoaderCircle size={20} className="animate-spin" />}>
        <p>Jawaban Anda sedang dinilai. Mohon jangan menutup halaman ini.</p>
      </Modal>

      <Modal
        open={submitState?.status === 'error'}
        title="Jawaban belum terkirim"
        tone="danger"
        icon={<TriangleAlert size={20} />}
        footer={
          <>
            <button className={btn.secondary} onClick={() => { setSubmitState(null); setView('home') }}>Kembali ke Beranda</button>
            <button className={btn.primary} onClick={() => submitExam(submitState.session, submitState.timeUp)}><RotateCcw size={16} /> Coba Kirim Lagi</button>
          </>
        }
      >
        <p>{submitState?.message}</p>
        <p className="mt-3 rounded-lg bg-blue-50 dark:bg-blue-950/50 p-3 text-blue-900 dark:text-blue-200">Jawaban Anda tetap tersimpan di perangkat ini. Periksa koneksi internet lalu coba kirim lagi.</p>
        {/sesi ujian tidak ditemukan|sudah dikumpulkan/i.test(submitState?.message || '') && (
          <button className={`${btn.secondary} mt-3 w-full`} onClick={() => { clearSession(); setSubmitState(null); setView('home') }}>Buang sesi ini</button>
        )}
      </Modal>
    </>
  )
}

/* =========================================================================
 * APLIKASI UTAMA: autentikasi
 * ========================================================================= */

export default function App() {
  const [auth, setAuth] = useState({ status: 'loading', user: null })
  const [profile, setProfile] = useState(null)
  const [profileError, setProfileError] = useState('')
  const [recovery, setRecovery] = useState(false)
  const [authNotice, setAuthNotice] = useState(null)
  const [toast, setToast] = useState(null)
  const notify = useCallback((message, type = 'success', duration) => setToast({ message, type, duration, at: Date.now() }), [])

  // Bersihkan data versi lama (bank soal lokal) sekali saja.
  useEffect(() => {
    try {
      ;['catptp.history', 'catptp.lastResult', 'catptp.session', 'catptp.seedVersion'].forEach((k) => localStorage.removeItem(k))
      if (typeof indexedDB !== 'undefined') indexedDB.deleteDatabase('cat-skb-ptp')
    } catch { /* abaikan */ }
  }, [])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setAuth({ status: 'ready', user: data.session?.user ?? null }))
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      if (event === 'PASSWORD_RECOVERY') setRecovery(true)
      setAuth({ status: 'ready', user: s?.user ?? null })
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  const userId = auth.user?.id
  const loadProfile = useCallback(async () => {
    if (!userId) { setProfile(null); return }
    setProfileError('')
    const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle()
    if (error) { setProfileError(errMsg(error)); return }
    if (!data) { setProfileError('Profil akun tidak ditemukan. Pastikan skema database (supabase/schema.sql) sudah dijalankan.'); return }
    if (!data.is_active) {
      setAuthNotice({ tone: 'error', text: 'Akun Anda dinonaktifkan oleh admin. Hubungi admin untuk mengaktifkan kembali.' })
      await supabase.auth.signOut()
      return
    }
    setProfile(data)
  }, [userId])

  useEffect(() => {
    // Ditunda agar tidak memanggil Supabase di dalam callback onAuthStateChange.
    const t = setTimeout(loadProfile, 0)
    return () => clearTimeout(t)
  }, [loadProfile])

  let content
  if (auth.status === 'loading') {
    content = <Splash />
  } else if (recovery && auth.user) {
    content = <AuthPage recovery onRecovered={() => { setRecovery(false); notify('Kata sandi berhasil diperbarui.') }} />
  } else if (!auth.user) {
    content = <AuthPage key={authNotice?.text || 'auth'} initialNotice={authNotice} />
  } else if (profileError) {
    content = (
      <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
        <TriangleAlert className="text-amber-500" size={40} />
        <p className="text-slate-700 dark:text-slate-300">{profileError}</p>
        <div className="flex gap-2">
          <button className={btn.secondary} onClick={() => supabase.auth.signOut()}><LogOut size={16} /> Keluar</button>
          <button className={btn.primary} onClick={loadProfile}><RotateCcw size={16} /> Coba Lagi</button>
        </div>
      </div>
    )
  } else if (!profile || profile.id !== userId) {
    content = <Splash text="Memuat profil…" />
  } else {
    content = <PracticeApp key={profile.id} profile={profile} setProfile={setProfile} notify={notify} />
  }

  return (
    <>
      {content}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
