import { QUESTIONS } from '../data/questions.js';

const VAL_TO_TRIT = { setuju: 0n, belum: 1n, tidak: 2n };
const TRIT_TO_VAL = ['setuju', 'belum', 'tidak'];
const MAX_ANS = 3n ** BigInt(QUESTIONS.length); // 12,157,665,459,056,928,801 (fits in 20 digits)
const ANS_DIGITS = 20;

function encodeAnswers20(answers) {
  let num = 0n;
  for (let i = 0; i < QUESTIONS.length; i += 1) {
    const trit = VAL_TO_TRIT[answers[QUESTIONS[i].id]];
    if (trit === undefined) {
      throw new Error(`Pertanyaan nomor ${QUESTIONS[i].id} belum dijawab.`);
    }
    num = num * 3n + trit;
  }
  return num.toString(10).padStart(ANS_DIGITS, '0');
}

function decodeAnswers20(digits20) {
  let num = BigInt(digits20);
  if (num < 0n || num >= MAX_ANS) {
    throw new Error('Isi key tidak valid. Periksa kembali angka dari pasanganmu.');
  }
  const answers = {};
  for (let i = QUESTIONS.length - 1; i >= 0; i -= 1) {
    const trit = Number(num % 3n);
    num /= 3n;
    answers[QUESTIONS[i].id] = TRIT_TO_VAL[trit];
  }
  return answers;
}

function bytesToDigits(bytes) {
  let num = 0n;
  for (let i = 0; i < bytes.length; i += 1) {
    num = (num << 8n) | BigInt(bytes[i]);
  }
  return num.toString(10);
}

function digitsToBytes(digits) {
  let num = BigInt(digits);
  if (num === 0n) return new Uint8Array(0);
  const out = [];
  while (num > 0n) {
    out.push(Number(num & 0xffn));
    num >>= 8n;
  }
  out.reverse();
  return new Uint8Array(out);
}

export function encodeSubmission({ name = '', answers = {}, essay = '' }) {
  const ansDigits = encodeAnswers20(answers);
  const cleanName = String(name || '').trim().slice(0, 40);
  const normalizedName = cleanName === 'Pihak 1' ? '' : cleanName;
  const cleanEssay = String(essay || '').trim().slice(0, 1200);

  // Shortest possible pure-numeric representation: exactly 20 digits when no custom name/essay
  if (!normalizedName && !cleanEssay) {
    return ansDigits;
  }

  const encoder = new TextEncoder();
  const nameBytes = encoder.encode(normalizedName);
  const essayBytes = encoder.encode(cleanEssay);

  // Non-zero sentinel byte (0x01) ensures BigInt keeps exact byte boundaries
  const extra = new Uint8Array(1 + 1 + nameBytes.length + essayBytes.length);
  extra[0] = 1;
  extra[1] = nameBytes.length;
  extra.set(nameBytes, 2);
  extra.set(essayBytes, 2 + nameBytes.length);

  return ansDigits + bytesToDigits(extra);
}

export function decodeSubmission(rawCode) {
  const cleaned = String(rawCode || '').trim().replace(/\s+/g, '');
  if (!cleaned) {
    throw new Error('Key belum diisi. Masukkan key angka dari pasanganmu dulu ya.');
  }
  if (!/^\d+$/.test(cleaned)) {
    throw new Error('Key tidak valid. Gunakan angka saja (0–9) dari pasanganmu.');
  }
  if (cleaned.length < ANS_DIGITS) {
    throw new Error('Key terlihat belum lengkap. Pastikan semua angkanya tersalin.');
  }

  const ansDigits = cleaned.slice(0, ANS_DIGITS);
  const answers = decodeAnswers20(ansDigits);
  const extraDigits = cleaned.slice(ANS_DIGITS);

  if (!extraDigits) {
    return { name: 'Pihak 1', answers, essay: '' };
  }

  let extra;
  try {
    extra = digitsToBytes(extraDigits);
  } catch {
    throw new Error('Key tidak valid atau terpotong. Coba salin ulang ya.');
  }

  if (extra.length < 2 || extra[0] !== 1) {
    throw new Error('Key tidak dikenali atau terpotong. Coba salin ulang ya.');
  }

  const nameLen = extra[1];
  if (2 + nameLen > extra.length) {
    throw new Error('Key terpotong atau rusak. Coba salin ulang ya.');
  }

  const decoder = new TextDecoder();
  const decodedName = decoder.decode(extra.subarray(2, 2 + nameLen)).trim();
  const decodedEssay = decoder.decode(extra.subarray(2 + nameLen)).trim();

  return {
    name: decodedName || 'Pihak 1',
    answers,
    essay: decodedEssay,
  };
}

export function getVerdict(score) {
  if (score >= 85) {
    return {
      title: 'Sangat Selaras',
      badge: 'Harmoni Tinggi',
      summary:
        'Cara pandang kalian sejalan di sebagian besar hal penting. Pertahankan keterbukaan ini dan jadikan beberapa perbedaan kecil sebagai ruang saling mengenal lebih dalam.',
    };
  }
  if (score >= 70) {
    return {
      title: 'Cukup Selaras',
      badge: 'Fondasi Kuat',
      summary:
        'Kalian sudah memiliki fondasi nilai yang kuat dan banyak kesepakatan. Beberapa topik yang berbeda atau masih abu-abu bisa jadi bahan obrolan seru sebelum melangkah lebih jauh.',
    };
  }
  if (score >= 55) {
    return {
      title: 'Bertumbuh Bersama',
      badge: 'Perlu Kompromi',
      summary:
        'Ada kesamaan yang menenangkan, sekaligus perbedaan sudut pandang yang perlu dibicarakan dengan kepala dingin. Perbedaan bukan tanda gagal — melainkan peta untuk menyamakan ekspektasi.',
    };
  }
  return {
    title: 'Banyak Ruang Diskusi',
    badge: 'Waktunya Ngobrol',
    summary:
      'Pandangan kalian saat ini cukup berbeda di banyak aspek penting. Luangkan waktu berdua untuk mendengar alasan di balik setiap jawaban tanpa saling menghakimi.',
  };
}

export function computeCompatibility(firstAnswers, secondAnswers) {
  let totalPoints = 0;
  let sameCount = 0;
  let discussCount = 0;
  let diffCount = 0;
  const categoryMap = {};

  const items = QUESTIONS.map((q) => {
    const a1 = firstAnswers[q.id];
    const a2 = secondAnswers[q.id];
    let status = 'diff';
    let points = 0;

    if (a1 === a2) {
      status = 'same';
      points = 1;
      sameCount += 1;
    } else if (a1 === 'belum' || a2 === 'belum') {
      status = 'discuss';
      points = 0.5;
      discussCount += 1;
    } else {
      status = 'diff';
      points = 0;
      diffCount += 1;
    }

    totalPoints += points;
    if (!categoryMap[q.category]) {
      categoryMap[q.category] = { category: q.category, points: 0, total: 0, same: 0, diff: 0, discuss: 0 };
    }
    categoryMap[q.category].points += points;
    categoryMap[q.category].total += 1;
    categoryMap[q.category][status] += 1;

    return { ...q, a1, a2, status, points };
  });

  const score = Math.round((totalPoints / QUESTIONS.length) * 100);
  const categories = Object.values(categoryMap)
    .map((c) => ({
      ...c,
      score: Math.round((c.points / c.total) * 100),
    }))
    .sort((a, b) => b.score - a.score);

  return {
    score,
    verdict: getVerdict(score),
    sameCount,
    discussCount,
    diffCount,
    categories,
    items,
  };
}
