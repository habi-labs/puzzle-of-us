export const ANSWER_OPTIONS = [
  { value: 'setuju', label: 'Setuju', short: 'Setuju', key: '1' },
  { value: 'belum', label: 'Belum Memastikan', short: 'Belum', key: '2' },
  { value: 'tidak', label: 'Tidak Setuju', short: 'Tidak Setuju', key: '3' },
];

export const ANSWER_LABEL = {
  setuju: 'Setuju',
  belum: 'Belum Memastikan',
  tidak: 'Tidak Setuju',
};

export const ESSAY_PROMPTS = [
  'Perbedaan antara kamu dan pasangan yang sampai sekarang masih sulit kalian sepakati.',
  'Sikap atau kebiasaan pasangan yang terkadang sulit kamu pahami.',
  'Hal yang sebenarnya ingin kamu dan pasangan lakukan bersama, tetapi belum terwujud.',
  'Atau apa pun tentang hubungan kalian yang ingin kamu ceritakan.',
];

// All 40 statements verbatim from the user's template, grouped by aspect for the report.
export const QUESTIONS = [
  {
    id: 1,
    category: 'Privasi & Kepercayaan',
    text: 'Pasangan harus saling tahu password HP dan media sosial masing-masing.',
  },
  {
    id: 2,
    category: 'Batasan Sosial',
    text: 'Nongkrong dengan teman lawan jenis boleh asal rame-rame.',
  },
  {
    id: 3,
    category: 'Peran & Rumah Tangga',
    text: 'Suami wajib membantu pekerjaan rumah meskipun sedang banyak pekerjaan di kantor.',
  },
  {
    id: 4,
    category: 'Karier & Komitmen',
    text: 'Saya bersedia menjalani pernikahan jarak jauh demi peluang karier yang lebih baik.',
  },
  {
    id: 5,
    category: 'Pola Asuh',
    text: 'Anak boleh menggunakan gadget sejak usia tiga tahun.',
  },
  {
    id: 6,
    category: 'Keluarga & Orang Tua',
    text: 'Saya tetap akan membantu orang tua secara finansial meskipun pasangan saya keberatan.',
  },
  {
    id: 7,
    category: 'Keluarga & Orang Tua',
    text: 'Saya bersedia tinggal bersama orang tua pasangan demi menghemat biaya.',
  },
  {
    id: 8,
    category: 'Keuangan',
    text: 'Gaji suami sepenuhnya untuk keluarga, sedangkan gaji istri sepenuhnya milik istri.',
  },
  {
    id: 9,
    category: 'Keuangan',
    text: 'Kalau suami tidak mengizinkan istri bekerja, suami wajib memberikan uang bulanan yang bebas digunakan istri tanpa perlu dipertanggungjawabkan.',
  },
  {
    id: 10,
    category: 'Keluarga & Orang Tua',
    text: 'Kalau orang tua saya tidak menyukai pasangan saya, saya tetap akan membela pasangan saya.',
  },
  {
    id: 11,
    category: 'Keuangan',
    text: 'Kalau pasangan saya kehilangan pekerjaan, saya bersedia menjadi satu-satunya pencari nafkah selama 1 tahun penuh.',
  },
  {
    id: 12,
    category: 'Privasi & Kepercayaan',
    text: 'Pasangan boleh membaca semua chat saya dengan orang lain tanpa harus meminta izin.',
  },
  {
    id: 13,
    category: 'Karier & Komitmen',
    text: 'Saya bersedia menunda punya anak demi mengejar target keuangan dan karier.',
  },
  {
    id: 14,
    category: 'Privasi & Kepercayaan',
    text: 'Kalau pasangan saya selingkuh lalu mengaku menyesal, saya masih bersedia memaafkannya.',
  },
  {
    id: 15,
    category: 'Keuangan',
    text: 'Saya tetap ingin punya uang pribadi yang tidak perlu saya jelaskan penggunaannya kepada pasangan.',
  },
  {
    id: 16,
    category: 'Peran & Rumah Tangga',
    text: 'Setiap weekend, suami boleh meluangkan waktu untuk menjalani hobinya.',
  },
  {
    id: 17,
    category: 'Pola Asuh',
    text: 'Kalau anak saya melakukan kesalahan besar, saya berhak memeriksa seluruh isi HP dan media sosialnya tanpa izin.',
  },
  {
    id: 18,
    category: 'Komunikasi & Keintiman',
    text: 'Saya akan keberatan kalau pasangan saya sering menolak berhubungan intim karena sedang tidak mood.',
  },
  {
    id: 19,
    category: 'Pola Asuh',
    text: 'Saya bersedia membiarkan anak saya memilih keyakinannya sendiri ketika sudah dewasa, meskipun berbeda dari keyakinan saya.',
  },
  {
    id: 20,
    category: 'Keuangan',
    text: 'Kalau pasangan saya diam-diam memberikan uang dalam jumlah besar kepada keluarganya, saya menganggap itu sebagai pengkhianatan terhadap rumah tangga.',
  },
  {
    id: 21,
    category: 'Komunikasi & Keintiman',
    text: 'Saya tidak keberatan jika pasangan saya curhat kepada orang lain tentang masalah rumah tangga kami.',
  },
  {
    id: 22,
    category: 'Pola Asuh',
    text: 'Anak boleh berpacaran sejak usia SMP dan harus terbuka kepada orang tua tentang hubungannya.',
  },
  {
    id: 23,
    category: 'Keluarga & Orang Tua',
    text: 'Saya bersedia membatalkan rencana liburan keluarga demi membantu saudara kandung saya yang sedang kesulitan keuangan.',
  },
  {
    id: 24,
    category: 'Batasan Sosial',
    text: 'Pasangan saya boleh bertemu mantan pacarnya, meskipun hanya untuk urusan pekerjaan.',
  },
  {
    id: 25,
    category: 'Karier & Komitmen',
    text: 'Kalau pasangan saya mendapat promosi jabatan yang membuatnya lebih sibuk dan jarang punya waktu untuk keluarga, saya akan mendukungnya tanpa meminta dia mengurangi kesibukannya.',
  },
  {
    id: 26,
    category: 'Karier & Komitmen',
    text: 'Kalau salah satu dari kami harus mengorbankan karier demi keluarga, saya merasa pihak yang berpenghasilan lebih kecil seharusnya mengalah.',
  },
  {
    id: 27,
    category: 'Keuangan',
    text: 'Saya lebih memilih kontrak rumah daripada mencicil rumah melalui KPR.',
  },
  {
    id: 28,
    category: 'Keluarga & Orang Tua',
    text: 'Kalau harus mudik, saya lebih memilih mengunjungi keluarga pasangan yang lokasinya lebih dekat dan lebih terjangkau.',
  },
  {
    id: 29,
    category: 'Privasi & Kepercayaan',
    text: 'Menonton film dewasa saat sudah memiliki pasangan termasuk perselingkuhan.',
  },
  {
    id: 30,
    category: 'Batasan Sosial',
    text: 'Pasangan wajib mengunggah minimal satu foto bersama di media sosial.',
  },
  {
    id: 31,
    category: 'Pola Asuh',
    text: 'Saya tidak akan meminta pasangan saya menggunakan alat kontrasepsi karena menurut saya, anak adalah rezeki.',
  },
  {
    id: 32,
    category: 'Karier & Komitmen',
    text: 'Saya berhak menggugat cerai jika pasangan saya tidak bisa memiliki anak.',
  },
  {
    id: 33,
    category: 'Batasan Sosial',
    text: 'Saya berhak meminta pasangan saya berhenti mengikuti atau memblokir akun media sosial siapa pun yang membuat saya merasa insecure, meskipun saya tidak bisa membuktikan bahwa orang tersebut mengancam hubungan kami.',
  },
  {
    id: 34,
    category: 'Batasan Sosial',
    text: 'Pasangan saya wajib berhenti mengikuti semua akun media sosial mantannya dan memblokir nomor WhatsApp mantannya.',
  },
  {
    id: 35,
    category: 'Keluarga & Orang Tua',
    text: 'Saat kami bertengkar, orang tua boleh dilibatkan sebagai penengah.',
  },
  {
    id: 36,
    category: 'Keuangan',
    text: 'Menggunakan paylater atau cicilan untuk membiayai liburan adalah hal yang wajar.',
  },
  {
    id: 37,
    category: 'Peran & Rumah Tangga',
    text: 'Selama satu tahun penuh setelah istri melahirkan, suami wajib ikut mengurus bayi pada malam hari meskipun keesokan harinya tetap harus bekerja.',
  },
  {
    id: 38,
    category: 'Keuangan',
    text: 'Semua aset rumah tangga, seperti rumah dan kendaraan, seharusnya atas nama suami.',
  },
  {
    id: 39,
    category: 'Privasi & Kepercayaan',
    text: 'Saling berkirim pesan dengan orang lawan jenis di luar urusan pekerjaan termasuk perselingkuhan.',
  },
  {
    id: 40,
    category: 'Komunikasi & Keintiman',
    text: 'Saat bertengkar, saya menganggap silent treatment masih bisa diterima selama tidak lebih dari 24 jam.',
  },
];
