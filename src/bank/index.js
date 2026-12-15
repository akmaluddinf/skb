// Bank soal latihan bawaan (~2.230 soal HOTS orisinal) untuk 7 materi pokok SKB PTP Ahli Pertama.
// Format sumber tiap butir: [pertanyaan, jawabanBenar, [4 pengecoh], pembahasan].
// Posisi kunci jawaban diacak secara deterministik dan seimbang (A–E merata per blok 5 soal).
import t1a from './t1a.js'
import t1b from './t1b.js'
import t1c from './t1c.js'
import t1d from './t1d.js'
import t1e from './t1e.js'
import t1f from './t1f.js'
import t1g from './t1g.js'
import t1h from './t1h.js'
import t1i from './t1i.js'
import t2a from './t2a.js'
import t2b from './t2b.js'
import t2c from './t2c.js'
import t2d from './t2d.js'
import t2e from './t2e.js'
import t2f from './t2f.js'
import t2g from './t2g.js'
import t3a from './t3a.js'
import t3b from './t3b.js'
import t3c from './t3c.js'
import t3d from './t3d.js'
import t3e from './t3e.js'
import t3f from './t3f.js'
import t3g from './t3g.js'
import t3h from './t3h.js'
import t4a from './t4a.js'
import t4b from './t4b.js'
import t4c from './t4c.js'
import t4d from './t4d.js'
import t4e from './t4e.js'
import t4f from './t4f.js'
import t4g from './t4g.js'
import t4h from './t4h.js'
import t5a from './t5a.js'
import t5b from './t5b.js'
import t5c from './t5c.js'
import t5d from './t5d.js'
import t5e from './t5e.js'
import t5f from './t5f.js'
import t5g from './t5g.js'
import t5h from './t5h.js'
import t6a from './t6a.js'
import t6b from './t6b.js'
import t6c from './t6c.js'
import t6d from './t6d.js'
import t6e from './t6e.js'
import t6f from './t6f.js'
import t6g from './t6g.js'
import t7a from './t7a.js'
import t7b from './t7b.js'
import t7c from './t7c.js'
import t7d from './t7d.js'
import t7e from './t7e.js'
import t7f from './t7f.js'
import t7g from './t7g.js'

const TOPIC_NAMES = [
  'Regulasi Jabatan Fungsional PTP',
  'Analisis Pengembangan Teknologi Pembelajaran',
  'Perancangan Sumber Belajar',
  'Pengembangan Sumber Belajar Berbasis Aneka Sumber',
  'Penerapan Model Pembelajaran Berbasis Teknologi',
  'Difusi Hasil Pengembangan Teknologi Pembelajaran',
  'Pengendalian dan Evaluasi Penerapan Model Pembelajaran Berbasis Teknologi',
]

const SOURCES = [
  [t1a, t1b, t1c, t1d, t1e, t1f, t1g, t1h, t1i],
  [t2a, t2b, t2c, t2d, t2e, t2f, t2g],
  [t3a, t3b, t3c, t3d, t3e, t3f, t3g, t3h],
  [t4a, t4b, t4c, t4d, t4e, t4f, t4g, t4h],
  [t5a, t5b, t5c, t5d, t5e, t5f, t5g, t5h],
  [t6a, t6b, t6c, t6d, t6e, t6f, t6g],
  [t7a, t7b, t7c, t7d, t7e, t7f, t7g],
]

const LETTERS = ['A', 'B', 'C', 'D', 'E']

function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle(arr, rnd) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Menghasilkan array soal mentah ({ uid, topic, question, options, correctAnswer, explanation }). */
export function buildBank() {
  const out = []
  SOURCES.forEach((files, t) => {
    const rnd = mulberry32(20260 + t * 7919)
    const rows = files.flat()
    let block = []
    rows.forEach(([question, correct, distractors, explanation], i) => {
      if (block.length === 0) block = shuffle([0, 1, 2, 3, 4], rnd)
      const pos = block.shift()
      const opts = shuffle(distractors, rnd)
      opts.splice(pos, 0, correct)
      out.push({
        uid: `bank-t${t + 1}-${i + 1}`,
        topic: TOPIC_NAMES[t],
        question,
        options: Object.fromEntries(LETTERS.map((L, k) => [L, opts[k]])),
        correctAnswer: LETTERS[pos],
        explanation,
      })
    })
  })
  return out
}
