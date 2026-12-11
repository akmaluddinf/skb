import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft, ChartColumn, ChevronLeft, ChevronRight, Copy, Database, Download, Eye, EyeOff, FileDown, FileJson, FileUp,
  History, KeyRound, LayoutDashboard, ListChecks, LoaderCircle, Pencil, Plus, RefreshCw, ShieldCheck, ShieldOff,
  Shuffle, Trash2, TriangleAlert, Upload, UserCheck, UserX, Users,
} from 'lucide-react'
import { supabase, rpc, errMsg } from './lib/supabase.js'
import {
  LETTERS, TOPICS, TEMPLATE_JSON, Label, Modal, SearchInput, ThemeToggle, TopicBadge, btn, inputCls, downloadJSON, formatDate,
  topicOrder, toExportShape, validateQuestion,
} from './shared.jsx'

const PAGE_SIZE = 20
const keyOf = (row) => (Array.isArray(row.answer_keys) ? row.answer_keys[0] : row.answer_keys) || {}
const card = 'rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 sm:p-5'
const selectCls = `${inputCls} pr-8`

/** Kata sandi sementara acak (tanpa karakter yang mirip seperti 0/O, 1/l/I). */
function randomPassword(len = 10) {
  const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const buf = new Uint32Array(len)
  crypto.getRandomValues(buf)
  return Array.from(buf, (n) => chars[n % chars.length]).join('')
}

/** Mengirim soal ke server per batch. */
async function importInBatches(items, onProgress, size = 250) {
  let added = 0
  let duplicates = 0
  for (let i = 0; i < items.length; i += size) {
    const r = await rpc('admin_import_questions', { p_items: items.slice(i, i + size) })
    added += r.added
    duplicates += r.duplicates
    onProgress?.(Math.min(items.length, i + size), items.length)
  }
  return { added, duplicates }
}

const toServerItem = (item, source) => ({
  topic: item.topic, question: item.question, options: item.options, correctAnswer: item.correctAnswer,
  explanation: item.explanation, key: item.key, source,
})

/* =========================================================================
 * DASBOR
 * ========================================================================= */

function Stat({ label, value, sub, tone = 'text-slate-900 dark:text-slate-100' }) {
  return (
    <div className={card}>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
      <p className={`mt-1 text-2xl font-bold tabular-nums sm:text-3xl ${tone}`}>{value}</p>
      {sub && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{sub}</p>}
    </div>
  )
}

function Dashboard({ notify }) {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    try { setStats(await rpc('admin_stats')) } catch (e) { notify(errMsg(e), 'error') } finally { setLoading(false) }
  }, [notify])
  useEffect(() => { load() }, [load])

  if (!stats) return <div className="flex justify-center py-16"><LoaderCircle className="animate-spin text-blue-600" size={28} /></div>
  const topics = [...stats.topics].sort((a, b) => topicOrder(a.topic) - topicOrder(b.topic))
  const n = (v) => Number(v || 0).toLocaleString('id-ID')

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Ringkasan</h2>
        <button onClick={load} disabled={loading} className={btn.secondary}><RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> <span className="hidden sm:inline">Muat ulang</span></button>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Peserta" value={n(stats.users)} sub={`${n(stats.activeUsers)} aktif`} />
        <Stat label="Ujian selesai" value={n(stats.attempts)} sub={`${n(stats.attempts7d)} dalam 7 hari`} />
        <Stat label="Rata-rata benar" value={stats.avgPct == null ? '–' : `${stats.avgPct}%`} tone={stats.avgPct >= 70 ? 'text-emerald-600 dark:text-emerald-400' : stats.avgPct >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'} />
        <Stat label="Soal aktif" value={n(stats.activeQuestions)} sub={`dari ${n(stats.questions)} soal`} />
      </div>
      <div className={card}>
        <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100"><ChartColumn size={18} className="text-blue-600 dark:text-blue-400" /> Penguasaan peserta per topik</h3>
        {topics.length === 0 ? (
          <p className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-4 text-center text-sm text-slate-500 dark:text-slate-400">Bank soal masih kosong. Buka tab <b>Soal</b> untuk mengisi bank soal bawaan.</p>
        ) : (
          <div className="space-y-4">
            {topics.map((t) => {
              const pct = t.answered ? Math.round((t.correct / t.answered) * 100) : null
              return (
                <div key={t.topic}>
                  <div className="mb-1.5 flex items-start justify-between gap-3 text-sm">
                    <span className="min-w-0 text-slate-700 dark:text-slate-300">{t.topic}</span>
                    <span className="shrink-0 text-right tabular-nums text-slate-500 dark:text-slate-400">
                      {n(t.questions)} soal • {pct == null ? 'belum ada jawaban' : <b className={pct >= 70 ? 'text-emerald-600 dark:text-emerald-400' : pct >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}>{pct}% benar</b>}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-blue-500" style={{ width: `${pct ?? 0}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

/* =========================================================================
 * KELOLA SOAL
 * ========================================================================= */

const emptyForm = () => ({ id: null, topic: TOPICS[0].name, question: '', options: { A: '', B: '', C: '', D: '', E: '' }, correct: 'A', explanation: '', active: true })

function QuestionForm({ form, setForm }) {
  const set = (patch) => setForm((f) => ({ ...f, ...patch }))
  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium">Topik</label>
        <select value={form.topic} onChange={(e) => set({ topic: e.target.value })} className={selectCls}>
          {TOPICS.map((t) => <option key={t.id} value={t.name}>{t.id}. {t.name}</option>)}
          {!TOPICS.some((t) => t.name === form.topic) && <option value={form.topic}>{form.topic}</option>}
        </select>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium">Pertanyaan</label>
        <textarea value={form.question} onChange={(e) => set({ question: e.target.value })} rows={4} className={inputCls} placeholder="Teks soal / studi kasus" />
      </div>
      <div>
        <p className="mb-1.5 text-sm font-medium">Pilihan jawaban <span className="font-normal text-slate-500 dark:text-slate-400">(pilih bulatan untuk kunci)</span></p>
        <div className="space-y-2">
          {LETTERS.map((L) => (
            <div key={L} className="flex items-center gap-2">
              <label className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 text-sm font-bold ${form.correct === L ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400'}`} title={`Jadikan ${L} kunci jawaban`}>
                <input type="radio" name="correct" className="sr-only" checked={form.correct === L} onChange={() => set({ correct: L })} />
                {L}
              </label>
              <input value={form.options[L]} onChange={(e) => set({ options: { ...form.options, [L]: e.target.value } })} className={inputCls} placeholder={`Opsi ${L}`} />
            </div>
          ))}
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium">Pembahasan</label>
        <textarea value={form.explanation} onChange={(e) => set({ explanation: e.target.value })} rows={4} className={inputCls} placeholder="Mengapa jawaban benar dan pengecoh lain kurang tepat" />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={form.active} onChange={(e) => set({ active: e.target.checked })} className="h-4 w-4 accent-blue-600" />
        Soal aktif (dapat muncul di ujian)
      </label>
    </div>
  )
}

function QuestionsTab({ notify, onBankChanged }) {
  const [rows, setRows] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [debounced, setDebounced] = useState('')
  const [topic, setTopic] = useState('')
  const [status, setStatus] = useState('')
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)
  const [busy, setBusy] = useState('')
  const [progress, setProgress] = useState(null)
  const [report, setReport] = useState(null)
  const [confirmDel, setConfirmDel] = useState(null)
  const fileRef = useRef(null)

  useEffect(() => { const t = setTimeout(() => setDebounced(search.trim()), 400); return () => clearTimeout(t) }, [search])
  useEffect(() => { setPage(0) }, [debounced, topic, status])

  const load = useCallback(async () => {
    setLoading(true)
    try {
      let q = supabase.from('questions')
        .select('id,topic,question,options,is_active,source,answer_keys(correct_answer,explanation)', { count: 'exact' })
        .order('id', { ascending: false })
        .range(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE - 1)
      if (topic) q = q.eq('topic', topic)
      if (status) q = q.eq('is_active', status === 'active')
      if (debounced) q = /^\d+$/.test(debounced) ? q.eq('id', Number(debounced)) : q.ilike('question', `%${debounced}%`)
      const { data, error, count } = await q
      if (error) throw error
      setRows(data || [])
      setTotal(count || 0)
    } catch (e) {
      notify(errMsg(e), 'error')
    } finally {
      setLoading(false)
    }
  }, [page, topic, status, debounced, notify])
  useEffect(() => { load() }, [load])

  const changed = () => { load(); onBankChanged?.() }

  const openEdit = (row) => {
    const k = keyOf(row)
    setForm({ id: row.id, topic: row.topic, question: row.question, options: { ...row.options }, correct: k.correct_answer || 'A', explanation: k.explanation || '', active: row.is_active })
  }

  const save = async () => {
    const { item, error } = validateQuestion({ topic: form.topic, question: form.question, options: form.options, correctAnswer: form.correct, explanation: form.explanation }, 0)
    if (error) { notify(error.replace(/^Soal #1: /, ''), 'error', 6000); return }
    setSaving(true)
    try {
      await rpc('admin_save_question', {
        p_id: form.id, p_topic: item.topic, p_question: item.question, p_options: item.options, p_correct: item.correctAnswer,
        p_explanation: form.explanation.trim(), p_key: item.key, p_active: form.active,
      })
      notify(form.id ? 'Soal diperbarui.' : 'Soal baru ditambahkan.')
      setForm(null)
      changed()
    } catch (e) {
      notify(errMsg(e), 'error', 6000)
    } finally {
      setSaving(false)
    }
  }

  const toggleActive = async (row) => {
    const { error } = await supabase.from('questions').update({ is_active: !row.is_active }).eq('id', row.id)
    if (error) { notify(errMsg(error), 'error'); return }
    notify(row.is_active ? `Soal #${row.id} dinonaktifkan.` : `Soal #${row.id} diaktifkan.`)
    changed()
  }

  const remove = async () => {
    const row = confirmDel
    setConfirmDel(null)
    const { error } = await supabase.from('questions').delete().eq('id', row.id)
    if (error) { notify(errMsg(error), 'error'); return }
    notify(`Soal #${row.id} dihapus.`)
    changed()
  }

  const importFiles = async (files) => {
    setBusy('import')
    const rep = { files: [], added: 0, duplicates: 0, invalid: 0, errors: [] }
    try {
      for (const file of files) {
        const fr = { name: file.name, added: 0, duplicates: 0, invalid: 0, error: '' }
        try {
          let data
          try {
            data = JSON.parse((await file.text()).replace(/^﻿/, '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, ''))
          } catch (e) {
            throw new Error(`JSON tidak valid: ${e.message}`)
          }
          const arr = Array.isArray(data) ? data : Array.isArray(data?.questions) ? data.questions : null
          if (!arr) throw new Error('Struktur harus berupa array soal, atau objek dengan properti "questions".')
          const seen = new Set()
          const items = []
          arr.forEach((raw, i) => {
            const { item, error } = validateQuestion(raw, i)
            if (error) { fr.invalid++; if (rep.errors.length < 30) rep.errors.push(`${file.name} → ${error}`); return }
            if (seen.has(item.key)) { fr.duplicates++; return }
            seen.add(item.key)
            items.push(toServerItem(item, file.name.slice(0, 120)))
          })
          setProgress({ label: `Mengimpor ${file.name}`, done: 0, total: items.length })
          const r = await importInBatches(items, (done, all) => setProgress({ label: `Mengimpor ${file.name}`, done, total: all }))
          fr.added = r.added
          fr.duplicates += r.duplicates
        } catch (e) {
          fr.error = errMsg(e)
        }
        rep.files.push(fr)
        rep.added += fr.added
        rep.duplicates += fr.duplicates
        rep.invalid += fr.invalid
      }
      setReport(rep)
      if (rep.added) changed()
    } finally {
      setBusy('')
      setProgress(null)
    }
  }

  const seedDefault = async () => {
    setBusy('seed')
    try {
      setProgress({ label: 'Menyiapkan bank soal bawaan', done: 0, total: 0 })
      const [{ SEED_QUESTIONS }, { buildBank }] = await Promise.all([import('./seedData.js'), import('./bank/index.js')])
      const seen = new Set()
      const items = []
      ;[...SEED_QUESTIONS, ...buildBank()].forEach((raw, i) => {
        const { item } = validateQuestion(raw, i)
        if (!item || seen.has(item.key)) return
        seen.add(item.key)
        items.push(toServerItem(item, 'bawaan'))
      })
      const r = { added: 0, updated: 0, unchanged: 0, skipped: 0 }
      for (let i = 0; i < items.length; i += 250) {
        const part = await rpc('admin_sync_bank', { p_items: items.slice(i, i + 250) })
        for (const k of Object.keys(r)) r[k] += part[k] || 0
        setProgress({ label: 'Menyinkronkan bank soal bawaan', done: Math.min(items.length, i + 250), total: items.length })
      }
      const n = (v) => v.toLocaleString('id-ID')
      notify(`Bank soal bawaan: ${n(r.added)} ditambahkan, ${n(r.updated)} diperbarui, ${n(r.unchanged)} sudah sesuai`
        + (r.skipped ? `, ${n(r.skipped)} dilewati karena pernah diubah admin` : '') + '.', 'success', 9000)
      changed()
    } catch (e) {
      notify(`Gagal mengisi bank soal: ${errMsg(e)}`, 'error', 8000)
    } finally {
      setBusy('')
      setProgress(null)
    }
  }

  const exportAll = async () => {
    setBusy('export')
    try {
      const all = []
      for (let from = 0; ; from += 1000) {
        const { data, error } = await supabase.from('questions')
          .select('id,topic,question,options,created_at,answer_keys(correct_answer,explanation)')
          .order('id').range(from, from + 999)
        if (error) throw error
        all.push(...data)
        setProgress({ label: 'Mengunduh soal', done: all.length, total: 0 })
        if (data.length < 1000) break
      }
      if (!all.length) { notify('Bank soal kosong.', 'warning'); return }
      const sorted = all
        .map((r) => ({ topic: r.topic, question: r.question, options: r.options, correctAnswer: keyOf(r).correct_answer, explanation: keyOf(r).explanation, id: r.id }))
        .sort((a, b) => topicOrder(a.topic) - topicOrder(b.topic) || a.id - b.id)
      downloadJSON(sorted.map(toExportShape), `backup-bank-soal-skb-ptp-${new Date().toISOString().slice(0, 10)}-${all.length}soal.json`)
      notify(`${all.length.toLocaleString('id-ID')} soal diekspor.`)
    } catch (e) {
      notify(`Export gagal: ${errMsg(e)}`, 'error', 7000)
    } finally {
      setBusy('')
      setProgress(null)
    }
  }

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  return (
    <div className="space-y-4">
      <input ref={fileRef} type="file" accept=".json,application/json" multiple className="hidden" onChange={(e) => { const f = [...(e.target.files || [])]; e.target.value = ''; if (f.length) importFiles(f) }} />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Bank Soal <span className="text-sm font-normal text-slate-500 dark:text-slate-400">({total.toLocaleString('id-ID')} soal)</span></h2>
        <button onClick={() => setForm(emptyForm())} className={btn.primary}><Plus size={16} /> Tambah Soal</button>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button disabled={!!busy} onClick={() => fileRef.current?.click()} className={btn.secondary}>{busy === 'import' ? <LoaderCircle size={16} className="animate-spin" /> : <Upload size={16} />} Import JSON</button>
        <button disabled={!!busy} onClick={exportAll} className={btn.secondary}>{busy === 'export' ? <LoaderCircle size={16} className="animate-spin" /> : <Download size={16} />} Export JSON</button>
        <button onClick={() => downloadJSON(TEMPLATE_JSON, 'template-bank-soal-skb-ptp.json')} className={btn.secondary}><FileDown size={16} /> Template</button>
        <button disabled={!!busy} onClick={seedDefault} className={btn.secondary} title="Menambahkan soal latihan bawaan yang belum ada dan memperbarui opsi soal bawaan lama (soal yang pernah diubah admin tidak disentuh)">{busy === 'seed' ? <LoaderCircle size={16} className="animate-spin" /> : <Database size={16} />} Isi Soal Bawaan</button>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_auto]">
        <SearchInput value={search} onChange={setSearch} placeholder="Cari teks soal atau nomor ID…" />
        <select value={topic} onChange={(e) => setTopic(e.target.value)} className={`${selectCls} sm:w-56`}>
          <option value="">Semua topik</option>
          {TOPICS.map((t) => <option key={t.id} value={t.name}>{t.id}. {t.name}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${selectCls} sm:w-36`}>
          <option value="">Semua status</option>
          <option value="active">Aktif</option>
          <option value="inactive">Nonaktif</option>
        </select>
      </div>

      <div className="space-y-2">
        {loading && rows.length === 0 ? (
          <div className="flex justify-center py-12"><LoaderCircle className="animate-spin text-blue-600" size={28} /></div>
        ) : rows.length === 0 ? (
          <div className={`${card} text-center text-sm text-slate-500 dark:text-slate-400`}>
            {total === 0 && !debounced && !topic && !status
              ? <>Bank soal masih kosong. Klik <b>Isi Soal Bawaan</b> untuk menambahkan ±2.170 soal latihan, atau <b>Import JSON</b>.</>
              : 'Tidak ada soal yang cocok dengan filter.'}
          </div>
        ) : rows.map((row) => {
          const k = keyOf(row)
          return (
            <article key={row.id} className={`${card} ${row.is_active ? '' : 'opacity-60'} ${loading ? 'animate-pulse' : ''}`}>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs font-bold text-white">#{row.id}</span>
                <TopicBadge topic={row.topic} />
                {!row.is_active && <span className="rounded-md bg-slate-200 dark:bg-slate-700 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">Nonaktif</span>}
                <span className="ml-auto rounded-md bg-emerald-100 dark:bg-emerald-900/40 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">Kunci {k.correct_answer || '?'}</span>
              </div>
              <p className="line-clamp-3 whitespace-pre-line break-words text-sm leading-relaxed text-slate-800 dark:text-slate-200">{row.question}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => openEdit(row)} className={`${btn.secondary} px-3 py-1.5`}><Pencil size={14} /> Ubah</button>
                <button onClick={() => toggleActive(row)} className={`${btn.secondary} px-3 py-1.5`}>{row.is_active ? <><EyeOff size={14} /> Nonaktifkan</> : <><Eye size={14} /> Aktifkan</>}</button>
                <button onClick={() => setConfirmDel(row)} className={`${btn.secondary} border-red-200 dark:border-red-900 px-3 py-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40`}><Trash2 size={14} /> Hapus</button>
              </div>
            </article>
          )
        })}
      </div>

      {total > PAGE_SIZE && (
        <div className="flex items-center justify-between gap-2 text-sm">
          <button disabled={page === 0 || loading} onClick={() => setPage((p) => p - 1)} className={btn.secondary}><ChevronLeft size={16} /> <span className="hidden sm:inline">Sebelumnya</span></button>
          <span className="text-slate-500 dark:text-slate-400">Hal. {page + 1} / {pages}</span>
          <button disabled={page + 1 >= pages || loading} onClick={() => setPage((p) => p + 1)} className={btn.secondary}><span className="hidden sm:inline">Berikutnya</span> <ChevronRight size={16} /></button>
        </div>
      )}

      <Modal
        open={!!form}
        onClose={() => !saving && setForm(null)}
        title={form?.id ? `Ubah Soal #${form.id}` : 'Tambah Soal'}
        icon={form?.id ? <Pencil size={20} /> : <Plus size={20} />}
        wide
        footer={
          <>
            <button className={btn.secondary} disabled={saving} onClick={() => setForm(null)}>Batal</button>
            <button className={btn.primary} disabled={saving} onClick={save}>{saving && <LoaderCircle size={16} className="animate-spin" />} Simpan</button>
          </>
        }
      >
        {form && <QuestionForm form={form} setForm={setForm} />}
      </Modal>

      <Modal
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        title={`Hapus soal #${confirmDel?.id}?`}
        tone="danger"
        icon={<Trash2 size={20} />}
        footer={
          <>
            <button className={btn.secondary} onClick={() => setConfirmDel(null)}>Batal</button>
            <button className={btn.danger} onClick={remove}><Trash2 size={16} /> Hapus Permanen</button>
          </>
        }
      >
        <p className="line-clamp-4">{confirmDel?.question}</p>
        <p className="mt-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 p-3 text-amber-900 dark:text-amber-200">Soal yang dihapus tidak akan muncul di pembahasan riwayat ujian lama. Jika hanya ingin menyembunyikannya, pilih <b>Nonaktifkan</b>.</p>
      </Modal>

      <Modal open={!!progress} title={progress?.label || ''} icon={<LoaderCircle size={20} className="animate-spin" />}>
        {progress && (
          <div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: progress.total ? `${(progress.done / progress.total) * 100}%` : '15%' }} />
            </div>
            <p className="mt-2 text-center tabular-nums">{progress.done.toLocaleString('id-ID')}{progress.total ? ` / ${progress.total.toLocaleString('id-ID')}` : ''}</p>
          </div>
        )}
      </Modal>

      <Modal
        open={!!report}
        onClose={() => setReport(null)}
        title="Hasil Import Bank Soal"
        tone={report?.added ? 'default' : 'warning'}
        icon={<FileUp size={20} />}
        wide
        footer={<button className={btn.primary} onClick={() => setReport(null)}>Tutup</button>}
      >
        {report && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-3"><p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{report.added}</p><p className="text-xs text-emerald-800 dark:text-emerald-200">Soal baru</p></div>
              <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 p-3"><p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{report.duplicates}</p><p className="text-xs text-amber-800 dark:text-amber-200">Duplikat dilewati</p></div>
              <div className="rounded-lg bg-red-50 dark:bg-red-950/40 p-3"><p className="text-2xl font-bold text-red-600 dark:text-red-400">{report.invalid}</p><p className="text-xs text-red-800 dark:text-red-200">Tidak valid</p></div>
            </div>
            <div className="space-y-1.5">
              {report.files.map((f) => (
                <div key={f.name} className="flex items-start gap-2 rounded-lg border border-slate-200 dark:border-slate-700 p-2.5">
                  <FileJson size={16} className={`mt-0.5 shrink-0 ${f.error ? 'text-red-500' : 'text-slate-400'}`} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{f.name}</p>
                    {f.error ? <p className="text-xs text-red-600 dark:text-red-400">{f.error}</p> : <p className="text-xs text-slate-500 dark:text-slate-400">+{f.added} baru • {f.duplicates} duplikat • {f.invalid} tidak valid</p>}
                  </div>
                </div>
              ))}
            </div>
            {report.errors.length > 0 && (
              <details className="rounded-lg bg-red-50 dark:bg-red-950/40 p-3 text-xs text-red-800 dark:text-red-200">
                <summary className="cursor-pointer font-semibold">Detail kesalahan validasi ({report.errors.length})</summary>
                <ul className="mt-2 list-disc space-y-1 pl-4">{report.errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
              </details>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}

/* =========================================================================
 * KELOLA PESERTA
 * ========================================================================= */

function UsersTab({ profile, notify, onOpenReview }) {
  const [users, setUsers] = useState(null)
  const [search, setSearch] = useState('')
  const [pending, setPending] = useState('')
  const [attemptsOf, setAttemptsOf] = useState(null)
  const [attempts, setAttempts] = useState(null)
  const [resetFor, setResetFor] = useState(null)
  const [newPw, setNewPw] = useState('')
  const [resetDone, setResetDone] = useState(false)
  const [resetBusy, setResetBusy] = useState(false)

  const openReset = (u) => { setResetFor(u); setNewPw(randomPassword()); setResetDone(false) }
  const closeReset = () => { if (!resetBusy) { setResetFor(null); setNewPw(''); setResetDone(false) } }
  const submitReset = async (e) => {
    e.preventDefault()
    if (newPw.length < 6) { notify('Kata sandi minimal 6 karakter.', 'error'); return }
    setResetBusy(true)
    try {
      await rpc('admin_set_password', { p_user: resetFor.id, p_password: newPw })
      setResetDone(true)
    } catch (err) {
      notify(errMsg(err), 'error')
    } finally {
      setResetBusy(false)
    }
  }
  const copyPw = async () => {
    try { await navigator.clipboard.writeText(newPw); notify('Kata sandi disalin.') } catch { notify('Gagal menyalin. Salin secara manual.', 'error') }
  }

  const load = useCallback(async () => {
    try { setUsers(await rpc('admin_users')) } catch (e) { notify(errMsg(e), 'error') }
  }, [notify])
  useEffect(() => { load() }, [load])

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase()
    return (users || []).filter((u) => !s || `${u.full_name} ${u.email}`.toLowerCase().includes(s))
  }, [users, search])

  const setUser = async (u, patch, msg) => {
    setPending(u.id)
    try {
      await rpc('admin_set_user', { p_user: u.id, p_role: patch.role ?? null, p_active: patch.active ?? null })
      notify(msg)
      await load()
    } catch (e) {
      notify(errMsg(e), 'error')
    } finally {
      setPending('')
    }
  }

  const openAttempts = async (u) => {
    setAttemptsOf(u)
    setAttempts(null)
    const { data, error } = await supabase.from('attempts').select('id,finished_at,title,total,correct,score,max_score').eq('user_id', u.id).order('finished_at', { ascending: false }).limit(100)
    if (error) { notify(errMsg(error), 'error'); setAttemptsOf(null); return }
    setAttempts(data)
  }

  if (!users) return <div className="flex justify-center py-16"><LoaderCircle className="animate-spin text-blue-600" size={28} /></div>

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Peserta <span className="text-sm font-normal text-slate-500 dark:text-slate-400">({users.length})</span></h2>
        <button onClick={load} className={btn.secondary}><RefreshCw size={16} /> <span className="hidden sm:inline">Muat ulang</span></button>
      </div>
      <SearchInput value={search} onChange={setSearch} placeholder="Cari nama atau email…" />
      <div className="space-y-2">
        {filtered.map((u) => {
          const self = u.id === profile.id
          return (
            <article key={u.id} className={`${card} ${u.is_active ? '' : 'opacity-70'}`}>
              <div className="flex flex-wrap items-start gap-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-slate-900 dark:text-slate-100">{u.full_name || '(tanpa nama)'} {self && <span className="text-xs font-normal text-slate-500">(Anda)</span>}</p>
                  <p className="truncate text-sm text-slate-500 dark:text-slate-400">{u.email}</p>
                </div>
                <div className="flex gap-1.5">
                  {u.role === 'admin' && <span className="rounded-md bg-blue-100 dark:bg-blue-900/50 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:text-blue-300">Admin</span>}
                  <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${u.is_active ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300' : 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300'}`}>{u.is_active ? 'Aktif' : 'Nonaktif'}</span>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2"><p className="text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">{Number(u.attempts)}</p><p className="text-slate-500 dark:text-slate-400">ujian</p></div>
                <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2"><p className="text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">{u.avg_pct == null ? '–' : `${u.avg_pct}%`}</p><p className="text-slate-500 dark:text-slate-400">rata-rata</p></div>
                <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2"><p className="text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">{u.best_score ?? '–'}</p><p className="text-slate-500 dark:text-slate-400">skor terbaik</p></div>
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Daftar {formatDate(u.created_at)}{u.last_attempt ? ` • terakhir ujian ${formatDate(u.last_attempt)}` : ''}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button disabled={!Number(u.attempts)} onClick={() => openAttempts(u)} className={`${btn.secondary} px-3 py-1.5`}><History size={14} /> Riwayat</button>
                {!self && (
                  <>
                    <button disabled={pending === u.id} onClick={() => openReset(u)} className={`${btn.secondary} px-3 py-1.5`}><KeyRound size={14} /> Reset sandi</button>
                    <button disabled={pending === u.id} onClick={() => setUser(u, { role: u.role === 'admin' ? 'user' : 'admin' }, u.role === 'admin' ? 'Hak admin dicabut.' : 'Pengguna dijadikan admin.')} className={`${btn.secondary} px-3 py-1.5`}>
                      {u.role === 'admin' ? <><ShieldOff size={14} /> Cabut admin</> : <><ShieldCheck size={14} /> Jadikan admin</>}
                    </button>
                    <button disabled={pending === u.id} onClick={() => setUser(u, { active: !u.is_active }, u.is_active ? 'Akun dinonaktifkan.' : 'Akun diaktifkan kembali.')} className={`${btn.secondary} px-3 py-1.5 ${u.is_active ? 'border-red-200 dark:border-red-900 text-red-600 dark:text-red-400' : ''}`}>
                      {u.is_active ? <><UserX size={14} /> Nonaktifkan</> : <><UserCheck size={14} /> Aktifkan</>}
                    </button>
                  </>
                )}
              </div>
            </article>
          )
        })}
        {filtered.length === 0 && <p className={`${card} text-center text-sm text-slate-500`}>Tidak ada peserta yang cocok.</p>}
      </div>

      <Modal
        open={!!resetFor}
        onClose={closeReset}
        title={resetDone ? 'Kata sandi berhasil diganti' : 'Reset kata sandi'}
        icon={<KeyRound size={20} />}
        tone={resetDone ? 'default' : 'warning'}
        footer={resetDone ? (
          <button onClick={closeReset} className={btn.primary}>Selesai</button>
        ) : (
          <>
            <button type="button" disabled={resetBusy} onClick={closeReset} className={btn.secondary}>Batal</button>
            <button type="submit" form="reset-pw-form" disabled={resetBusy || newPw.length < 6} className={btn.primary}>{resetBusy ? <LoaderCircle size={16} className="animate-spin" /> : <KeyRound size={16} />} Simpan kata sandi</button>
          </>
        )}
      >
        {resetFor && (resetDone ? (
          <div className="space-y-3">
            <p>Berikan kata sandi baru ini kepada <b>{resetFor.full_name || resetFor.email}</b> ({resetFor.email}):</p>
            <div className="flex items-center gap-2">
              <code className="min-w-0 flex-1 select-all break-all rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-2.5 font-mono text-base font-semibold text-slate-900 dark:text-slate-100">{newPw}</code>
              <button onClick={copyPw} className={btn.secondary}><Copy size={16} /> Salin</button>
            </div>
            <p className="rounded-lg bg-blue-50 dark:bg-blue-950/50 p-3 text-blue-900 dark:text-blue-200">Sesi login peserta ini di semua perangkat telah diakhiri. Sarankan ia segera menggantinya lewat menu <b>Ganti kata sandi</b> setelah masuk.</p>
          </div>
        ) : (
          <form id="reset-pw-form" onSubmit={submitReset} className="space-y-3">
            <p>Atur kata sandi baru untuk <b>{resetFor.full_name || resetFor.email}</b> ({resetFor.email}). Kata sandi lama tidak akan berlaku lagi.</p>
            <div>
              <Label htmlFor="reset-pw">Kata sandi baru</Label>
              <div className="flex gap-2">
                <input id="reset-pw" type="text" value={newPw} onChange={(e) => setNewPw(e.target.value)} minLength={6} maxLength={72} autoComplete="off" spellCheck={false} className={`${inputCls} font-mono`} />
                <button type="button" onClick={() => setNewPw(randomPassword())} className={btn.secondary} title="Buat kata sandi acak"><Shuffle size={16} /> <span className="hidden sm:inline">Acak</span></button>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Minimal 6 karakter. Bisa diketik sendiri atau dibuat acak.</p>
            </div>
          </form>
        ))}
      </Modal>

      <Modal open={!!attemptsOf} onClose={() => setAttemptsOf(null)} title={`Riwayat ${attemptsOf?.full_name || ''}`} icon={<History size={20} />} wide>
        {!attempts ? (
          <div className="flex justify-center py-8"><LoaderCircle className="animate-spin text-blue-600" size={24} /></div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {attempts.map((a) => {
              const pct = a.total ? Math.round((a.correct / a.total) * 100) : 0
              return (
                <button key={a.id} onClick={() => { setAttemptsOf(null); onOpenReview(a.id) }} className="flex w-full items-center gap-3 py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-slate-800 dark:text-slate-200">{a.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{formatDate(a.finished_at)}</p>
                  </div>
                  <span className="shrink-0 tabular-nums font-semibold">{a.score}<span className="font-normal text-slate-400">/{a.max_score}</span></span>
                  <span className={`w-12 shrink-0 text-right font-semibold ${pct >= 70 ? 'text-emerald-600 dark:text-emerald-400' : pct >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>{pct}%</span>
                </button>
              )
            })}
          </div>
        )}
      </Modal>
    </div>
  )
}

/* =========================================================================
 * HALAMAN ADMIN
 * ========================================================================= */

const TABS = [
  ['dashboard', 'Dasbor', LayoutDashboard],
  ['questions', 'Soal', ListChecks],
  ['users', 'Peserta', Users],
]

export default function AdminPage({ profile, notify, onOpenReview, onBankChanged }) {
  const [tab, setTab] = useState(() => sessionStorage.getItem('catptp.adminTab') || 'dashboard')
  useEffect(() => { sessionStorage.setItem('catptp.adminTab', tab) }, [tab])

  if (profile.role !== 'admin') {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <TriangleAlert className="mx-auto text-amber-500" size={36} />
        <p className="mt-3 font-semibold">Halaman ini khusus admin.</p>
        <a href="#/" className={`${btn.primary} mt-4`}><ArrowLeft size={16} /> Kembali ke Beranda</a>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 bg-blue-800 dark:bg-slate-900 text-white shadow-md">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <a href="#/" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 ring-1 ring-white/25 hover:bg-white/25" aria-label="Kembali ke beranda" title="Kembali ke beranda"><ArrowLeft size={18} /></a>
          <div className="min-w-0 flex-1">
            <p className="text-xs uppercase tracking-wider text-blue-200">Panel Admin</p>
            <h1 className="truncate font-bold leading-tight">Simulasi CAT SKB PTP</h1>
          </div>
          <ThemeToggle />
        </div>
        <nav className="mx-auto flex max-w-5xl gap-1 px-3 pb-2">
          {TABS.map(([k, label, Icon]) => (
            <button key={k} onClick={() => setTab(k)} className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition sm:flex-none ${tab === k ? 'bg-white text-blue-800 dark:bg-slate-700 dark:text-white' : 'text-blue-100 hover:bg-white/10'}`}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-5">
        {tab === 'dashboard' && <Dashboard notify={notify} />}
        {tab === 'questions' && <QuestionsTab notify={notify} onBankChanged={onBankChanged} />}
        {tab === 'users' && <UsersTab profile={profile} notify={notify} onOpenReview={onOpenReview} />}
      </main>
    </div>
  )
}

