import { Fragment, useEffect, useState } from 'react'
import { ArrowLeft, ArrowUp, BookOpen, Lightbulb, Play, Printer, StickyNote, TriangleAlert } from 'lucide-react'
import { MATERI } from './materi.js'
import { MATERI_TOPIK } from './materiTopik.js'
import { ThemeToggle, TOPICS, btn } from './shared.jsx'

const ACCENTS = [
  'bg-amber-500',
  'bg-sky-500',
  'bg-emerald-500',
  'bg-rose-500',
]

const TABS = [
  { key: 'topik', label: 'Per topik', hash: '#/materi', sections: MATERI_TOPIK },
  { key: 'inti', label: 'Cheat sheet inti', hash: '#/materi/inti', sections: MATERI },
]
/** Tab yang memuat bagian `target` (id bagian atau kunci tab); bawaan: per topik. */
const tabOf = (target) => TABS.find((t) => t.key === target || t.sections.some((s) => s.id === target)) || TABS[0]
const accentOf = (tab, i) => (tab.key === 'topik' ? TOPICS[i].bar : ACCENTS[i % ACCENTS.length])

/** Teks dengan dukungan **tebal**. */
function Rich({ text }) {
  if (!text) return null
  const parts = String(text).split(/\*\*(.+?)\*\*/g)
  return parts.map((p, i) => (i % 2 ? <strong key={i} className="font-semibold text-slate-900 dark:text-slate-100">{p}</strong> : <Fragment key={i}>{p}</Fragment>))
}

const BOX = {
  tip: { icon: Lightbulb, cls: 'border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100', iconCls: 'text-emerald-600 dark:text-emerald-400' },
  trap: { icon: TriangleAlert, cls: 'border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100', iconCls: 'text-amber-600 dark:text-amber-400' },
  note: { icon: StickyNote, cls: 'border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 text-blue-950 dark:text-blue-100', iconCls: 'text-blue-600 dark:text-blue-400' },
}

function BlockTitle({ children }) {
  return <p className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200">{children}</p>
}

function Block({ b, accent }) {
  switch (b.type) {
    case 'h':
      return <h3 className="pt-2 text-base font-bold text-slate-900 dark:text-slate-100">{b.text}</h3>
    case 'p':
      return <p className="leading-relaxed"><Rich text={b.text} /></p>
    case 'list':
      return (
        <div>
          {b.title && <BlockTitle>{b.title}</BlockTitle>}
          <ul className="space-y-1.5">
            {b.items.map((it, i) => (
              <li key={i} className="flex gap-2.5 leading-relaxed">
                <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent}`} />
                <span className="min-w-0"><Rich text={it} /></span>
              </li>
            ))}
          </ul>
        </div>
      )
    case 'steps':
      return (
        <div>
          {b.title && <BlockTitle>{b.title}</BlockTitle>}
          <ol className="space-y-2">
            {b.items.map((it, i) => (
              <li key={i} className="flex gap-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <span className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-lg px-1.5 text-sm font-bold text-white ${accent}`}>{it.k}</span>
                <div className="min-w-0 leading-relaxed">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{it.t}</p>
                  {it.d && <p className="mt-0.5 text-slate-600 dark:text-slate-300"><Rich text={it.d} /></p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )
    case 'table':
      return (
        <div>
          {b.title && <BlockTitle>{b.title}</BlockTitle>}
          {/* Layar lebar: tabel */}
          <div className="hidden overflow-hidden rounded-xl ring-1 ring-slate-200 dark:ring-slate-700 sm:block print:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <tr>{b.head.map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {b.rows.map((r, i) => (
                  <tr key={i} className="align-top">
                    {r.map((c, j) => <td key={j} className={`px-3 py-2 leading-relaxed ${j === 0 && c.length < 45 ? 'whitespace-nowrap' : ''}`}><Rich text={c} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Layar HP: kartu per baris */}
          <div className="space-y-2 sm:hidden print:hidden">
            {b.rows.map((r, i) => (
              <div key={i} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="font-semibold text-slate-900 dark:text-slate-100"><Rich text={r[0]} /></p>
                {r.slice(1).map((c, j) => (
                  <p key={j} className="mt-1 leading-relaxed">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{b.head[j + 1]}: </span>
                    <Rich text={c} />
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      )
    case 'box': {
      const s = BOX[b.tone] || BOX.note
      const Icon = s.icon
      return (
        <div className={`flex gap-3 rounded-xl border p-3 ${s.cls}`}>
          <Icon size={18} className={`mt-0.5 shrink-0 ${s.iconCls}`} />
          <div className="min-w-0 leading-relaxed">
            {b.title && <p className="font-semibold">{b.title}</p>}
            <p><Rich text={b.text} /></p>
          </div>
        </div>
      )
    }
    default:
      return null
  }
}

export default function MateriPage({ target, onBack, onPractice, busy }) {
  const tab = tabOf(target)
  const [showTop, setShowTop] = useState(false)
  const [activeId, setActiveId] = useState(tab.sections[0].id)
  const active = tab.sections.find((s) => s.id === activeId) || tab.sections[0]
  const jump = (id) => document.getElementById(`materi-${id}`)?.scrollIntoView({ block: 'start' })

  useEffect(() => {
    if (target && document.getElementById(`materi-${target}`)) jump(target)
    else window.scrollTo(0, 0)
  }, [target])

  useEffect(() => {
    // Sorot bagian yang sedang dibaca: bagian terakhir yang judulnya sudah melewati bilah navigasi.
    const onScroll = () => {
      setShowTop(window.scrollY > 600)
      const passed = tab.sections.filter((s) => (document.getElementById(`materi-${s.id}`)?.getBoundingClientRect().top ?? Infinity) <= 200)
      setActiveId((passed.at(-1) || tab.sections[0]).id)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [tab])

  return (
    <div className="min-h-screen">
      <header className="bg-linear-to-r from-blue-800 dark:from-blue-950 via-blue-700 dark:via-blue-900 to-indigo-700 dark:to-indigo-950 text-white print:bg-none print:text-black">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-4 sm:py-6">
          <button onClick={onBack} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25 transition hover:bg-white/25 print:hidden" aria-label="Kembali ke beranda" title="Kembali ke beranda"><ArrowLeft size={18} /></button>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium uppercase tracking-wider text-blue-200 print:text-slate-500">Cheat sheet SKB PTP Ahli Pertama</p>
            <h1 className="text-lg font-bold leading-tight sm:text-2xl">Ringkasan Materi Cepat</h1>
          </div>
          <button onClick={() => window.print()} className="hidden h-10 shrink-0 items-center gap-2 rounded-xl bg-white/15 px-3 text-sm font-semibold ring-1 ring-white/25 transition hover:bg-white/25 sm:inline-flex print:hidden" title="Cetak / simpan sebagai PDF"><Printer size={16} /> Cetak</button>
          <ThemeToggle className="h-10 w-10 rounded-xl print:hidden" />
        </div>
      </header>

      {/* Navigasi tab & bagian */}
      <nav className="sticky top-0 z-20 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur print:hidden">
        <div className="mx-auto max-w-4xl px-4 pt-2.5">
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
            {TABS.map((t) => (
              <a key={t.key} href={t.hash} aria-current={t.key === tab.key ? 'page' : undefined} className={`rounded-lg px-3 py-1.5 text-center text-sm font-semibold transition ${t.key === tab.key ? 'bg-white dark:bg-slate-950 text-blue-700 dark:text-blue-300 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'}`}>
                {t.label} ({t.sections.length})
              </a>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-4xl px-4 py-2">
          <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${tab.sections.length}, minmax(0, 1fr))` }}>
            {tab.sections.map((s, i) => {
              const on = s.id === active.id
              return (
                <button key={s.id} onClick={() => jump(s.id)} title={s.title} aria-label={`${s.no}. ${s.title}`} aria-current={on ? 'true' : undefined} className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-xs font-semibold transition ${on ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-100 ring-1 ring-blue-400 dark:ring-blue-500' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${accentOf(tab, i)}`}>{s.no}</span>
                  <span className="hidden max-w-full truncate sm:block">{s.nav || s.title}</span>
                </button>
              )
            })}
          </div>
          <p className="mt-1 truncate text-center text-xs font-semibold text-slate-700 dark:text-slate-200 sm:hidden">{active.no}. {active.title}</p>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-6">
        <p className="flex gap-2 rounded-2xl bg-blue-50 dark:bg-blue-950/50 p-4 text-sm leading-relaxed text-blue-900 dark:text-blue-200 print:hidden">
          <BookOpen size={18} className="mt-0.5 shrink-0" />
          <span>{tab.key === 'topik' ? <>Ringkasan untuk <b>7 topik ujian</b>. </> : <>Pendalaman materi yang paling sering keluar. </>}Baca satu bagian, lalu uji pemahaman dengan tombol <b>Latihan soal</b> di akhir bagian (20 soal, 20 menit).</span>
        </p>

        {tab.sections.map((s, i) => {
          const accent = accentOf(tab, i)
          const see = (s.see || []).map((id) => MATERI.find((m) => m.id === id)).filter(Boolean)
          return (
            <section key={s.id} id={`materi-${s.id}`} className="scroll-mt-36 rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 sm:p-6 print:break-inside-auto print:shadow-none">
              <div className="flex items-start gap-3">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white ${accent}`}>{s.no}</span>
                <div className="min-w-0">
                  <h2 className="text-lg font-bold leading-tight text-slate-900 dark:text-slate-100 sm:text-xl">{s.title}</h2>
                  <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{s.short}</p>
                </div>
              </div>
              <p className="mt-4 leading-relaxed text-slate-700 dark:text-slate-300"><Rich text={s.intro} /></p>
              {see.length > 0 && (
                <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-400 print:hidden">
                  Baca juga:
                  {see.map((m) => <a key={m.id} href={`#/materi/${m.id}`} className="rounded-full bg-blue-50 dark:bg-blue-950/50 px-3 py-1 font-medium text-blue-700 dark:text-blue-300 transition hover:bg-blue-100 dark:hover:bg-blue-900/50">{m.title}</a>)}
                </p>
              )}
              <div className="mt-4 space-y-4 text-sm text-slate-700 dark:text-slate-300">
                {s.blocks.map((b, j) => <Block key={j} b={b} accent={accent} />)}
              </div>
              <div className="mt-6 flex flex-col gap-2 border-t border-slate-100 dark:border-slate-800 pt-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
                <p className="text-xs text-slate-500 dark:text-slate-400">Soal diambil dari topik: {s.topics.join(' • ')}</p>
                <button disabled={busy} onClick={() => onPractice(s.topics)} className={`${btn.primary} shrink-0`}><Play size={16} /> Latihan soal</button>
              </div>
            </section>
          )
        })}

        <p className="pb-6 text-center text-xs text-slate-400 dark:text-slate-500">Ringkasan ini untuk membantu persiapan. Untuk regulasi, teks resmi peraturan tetap menjadi rujukan utama.</p>
      </main>

      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700 print:hidden" aria-label="Kembali ke atas"><ArrowUp size={20} /></button>
      )}
    </div>
  )
}
