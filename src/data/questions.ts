import { QuestionItem, QuestionSlideGroup } from '../types/exam';

const STATEMENTS_1234_OPTIONS = [
  { label: 'A', text: '(1), (2), dan (3) SAJA yang benar' },
  { label: 'B', text: '(1), dan (3) SAJA yang benar' },
  { label: 'C', text: '(2) dan (4) SAJA yang benar' },
  { label: 'D', text: 'HANYA (4) yang benar' },
  { label: 'E', text: 'SEMUA pilihan benar' },
];

const PQ_OPTIONS = [
  { label: 'A', text: 'P > Q' },
  { label: 'B', text: 'P < Q' },
  { label: 'C', text: 'P = Q' },
  {
    label: 'D',
    text: 'Informasi yang diberikan belum cukup menjawab pertanyaan ini.',
  },
];

const DATA_SUFFICIENCY_OPTIONS = [
  {
    label: 'A',
    text: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
  },
  {
    label: 'B',
    text: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
  },
  {
    label: 'C',
    text: 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup.',
  },
  {
    label: 'D',
    text: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
  },
  {
    label: 'E',
    text: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
  },
];

export const SLIDE_GROUPS: QuestionSlideGroup[] = [
  // ======================== SLIDE 1 — SOAL 1 ========================
  {
    id: 'slide-1',
    slideNumber: 1,
    questionNumbers: [1],
    isSharedStimulus: false,
    title: 'Soal 1',
    topic: 'Aritmetika & Akar',
    stimulusTypeLabel: 'Persamaan Teks',
    stimulusVisual: 'none',
    ttsStimulusText: 'Soal nomor 1, materi aritmetika dan bentuk akar.',
    questions: [
      {
        id: 1,
        groupId: 'slide-1',
        type: 'multiple-choice',
        topic: 'Aritmetika & Akar',
        difficultyLabel: 'Mudah',
        irt: { a: 1.0, b: -1.1, c: 0.2 },
        prompt:
          'Jika √(m + 4) ÷ 12 = 3/4, maka nilai m − 5 sama dengan ...',
        options: [
          { label: 'A', text: '68' },
          { label: 'B', text: '72' },
          { label: 'C', text: '76' },
          { label: 'D', text: '77' },
          { label: 'E', text: '81' },
        ],
        correctAnswer: 'B',
        ttsQuestionText:
          'Jika akar dari m ditambah 4, dibagi 12 sama dengan 3 per 4, maka nilai m dikurang 5 sama dengan titik-titik. Pilihan A: 68. Pilihan B: 72. Pilihan C: 76. Pilihan D: 77. Pilihan E: 81.',
        explanation: {
          correctAnswerDisplay: 'B. 72',
          basicConcept:
            'Operasi aljabar dasar pada persamaan bentuk akar dan pecahan senilai.',
          stimulusKeyInfo: [
            'Persamaan awal: √(m + 4) ÷ 12 = 3/4.',
            'Yang ditanyakan bukan nilai m, melainkan nilai m − 5.',
          ],
          formalSteps: [
            'Kalikan kedua ruas dengan 12: √(m + 4) = 12 × (3/4) = 9.',
            'Kuadratkan kedua ruas untuk menghilangkan tanda akar: m + 4 = 9² = 81.',
            'Kurangkan kedua ruas dengan 4: m = 81 − 4 = 77.',
            'Hitung nilai yang ditanyakan: m − 5 = 77 − 5 = 72.',
          ],
          quickTrickTitle: 'Trik Samakan Penyebut Seketika',
          quickTrickSteps: [
            'Ubah 3/4 menjadi penyebut 12 → 9/12.',
            'Langsung terbaca √(m + 4) = 9 → m + 4 = 81.',
            'Gabungkan langkah akhir: m − 5 = (m + 4) − 9 = 81 − 9 = 72.',
          ],
          trapAnalysis: [
            'Opsi D (77) menjebak siswa yang langsung berhenti setelah menemukan nilai m tanpa dikurang 5.',
            'Opsi E (81) adalah nilai m + 4.',
            'Opsi C (76) muncul jika salah menghitung 81 − 5 tanpa mengurangi 4 terlebih dahulu.',
          ],
          ttsSummary:
            'Jawaban benar adalah B, 72. Samakan penyebut 3 per 4 menjadi 9 per 12, sehingga akar dari m tambah 4 sama dengan 9. Kuadratkan kedua ruas untuk mendapatkan m tambah 4 sama dengan 81, maka m sama dengan 77. Sehingga m dikurang 5 sama dengan 72. Cara cepat gacornya: m kurang 5 sama dengan m tambah 4 dikurang 9, langsung 81 kurang 9 sama dengan 72.',
        },
      },
    ],
  },

  // ======================== SLIDE 2 — SOAL 2 ========================
  {
    id: 'slide-2',
    slideNumber: 2,
    questionNumbers: [2],
    isSharedStimulus: false,
    title: 'Soal 2',
    topic: 'Fungsi Kuadrat',
    stimulusTypeLabel: 'Persamaan Teks',
    stimulusVisual: 'none',
    ttsStimulusText: 'Soal nomor 2, materi grafik fungsi kuadrat.',
    questions: [
      {
        id: 2,
        groupId: 'slide-2',
        type: 'multiple-choice',
        topic: 'Fungsi Kuadrat',
        difficultyLabel: 'Mudah',
        irt: { a: 1.1, b: -0.8, c: 0.2 },
        prompt:
          'Titik Q(−2, 15) terletak pada grafik fungsi f(x) = px² − 2x − 1. Nilai 2p − 1 sama dengan ...',
        options: [
          { label: 'A', text: '1' },
          { label: 'B', text: '3' },
          { label: 'C', text: '5' },
          { label: 'D', text: '7' },
          { label: 'E', text: '9' },
        ],
        correctAnswer: 'C',
        ttsQuestionText:
          'Titik Q negatif 2 koma 15 terletak pada grafik fungsi f x sama dengan p x kuadrat dikurang 2 x dikurang 1. Nilai 2 p dikurang 1 sama dengan titik-titik. Pilihan A: 1. Pilihan B: 3. Pilihan C: 5. Pilihan D: 7. Pilihan E: 9.',
        explanation: {
          correctAnswerDisplay: 'C. 5',
          basicConcept:
            'Syarat sebuah titik (x₀, y₀) terletak pada grafik fungsi y = f(x) adalah f(x₀) = y₀.',
          stimulusKeyInfo: [
            'Titik pada grafik: Q(−2, 15) berarti x = −2 dan f(−2) = 15.',
            'Rumus fungsi: f(x) = px² − 2x − 1.',
            'Target akhir: nilai 2p − 1.',
          ],
          formalSteps: [
            'Substitusi x = −2 dan f(−2) = 15 ke persamaan: 15 = p(−2)² − 2(−2) − 1.',
            'Hitung tiap suku dengan teliti: 15 = 4p + 4 − 1.',
            'Sederhanakan: 15 = 4p + 3 ⇒ 4p = 12 ⇒ p = 3.',
            'Substitusi p = 3 ke target: 2p − 1 = 2(3) − 1 = 5.',
          ],
          quickTrickTitle: 'Trik Pecah 4p Langsung Jadi 2p',
          quickTrickSteps: [
            'Begitu dapat 4p + 3 = 15, kita dapat 4p = 12.',
            'Langsung bagi 2: 2p = 6, lalu kurangi 1 → 2p − 1 = 5.',
          ],
          trapAnalysis: [
            'Opsi B (3) adalah nilai p — jebakan bagi yang terburu-buru.',
            'Opsi D (7) muncul jika keliru menghitung 2p + 1.',
            'Opsi E (9) adalah jebakan klasik salah tanda: −2(−2) ditulis −4 sehingga 4p − 5 = 15 dan p = 5.',
          ],
          ttsSummary:
            'Jawaban benar adalah C, 5. Substitusi x sama dengan negatif 2 ke f x menghasilkan 4 p ditambah 4 dikurang 1 sama dengan 15. Jadi 4 p sama dengan 12, maka p sama dengan 3. Nilai 2 p dikurang 1 adalah 2 kali 3 kurang 1 sama dengan 5.',
        },
      },
    ],
  },

  // ======================== SLIDE 3 — SOAL 3 ========================
  {
    id: 'slide-3',
    slideNumber: 3,
    questionNumbers: [3],
    isSharedStimulus: false,
    title: 'Soal 3',
    topic: 'Statistika & Bilangan',
    stimulusTypeLabel: 'Teks Data',
    stimulusVisual: 'none',
    ttsStimulusText: 'Soal nomor 3, materi pengurutan data dan operasi bilangan.',
    questions: [
      {
        id: 3,
        groupId: 'slide-3',
        type: 'multiple-choice',
        topic: 'Statistika & Bilangan',
        difficultyLabel: 'Mudah',
        irt: { a: 1.1, b: -0.5, c: 0.2 },
        prompt:
          'Sembilan bilangan bulat, yaitu 6, 2, 9, 4, 2, 7, 11, 5, dan 8 diurutkan dari yang terbesar hingga terkecil. Jika p, q, dan r berturut-turut merepresentasikan bilangan pada posisi ke-2, ke-4, dan ke-7 setelah diurutkan, maka nilai (p × q) − r² sama dengan ...',
        options: [
          { label: 'A', text: '38' },
          { label: 'B', text: '47' },
          { label: 'C', text: '56' },
          { label: 'D', text: '59' },
          { label: 'E', text: '61' },
        ],
        correctAnswer: 'B',
        ttsQuestionText:
          'Sembilan bilangan bulat, yaitu 6, 2, 9, 4, 2, 7, 11, 5, dan 8 diurutkan dari yang terbesar hingga terkecil. Jika p, q, dan r berturut-turut menyatakan bilangan pada posisi ke-2, ke-4, dan ke-7 setelah diurutkan, maka nilai p kali q dikurang r kuadrat sama dengan titik-titik. Pilihan A: 38. B: 47. C: 56. D: 59. E: 61.',
        explanation: {
          correctAnswerDisplay: 'B. 47',
          basicConcept:
            'Pengurutan data (menurun/descending) dan prioritas operasi hitung (pangkat, perkalian, lalu pengurangan).',
          stimulusKeyInfo: [
            'Data mentah: 6, 2, 9, 4, 2, 7, 11, 5, 8 (ada 9 bilangan).',
            'Arah pengurutan: TERBESAR hingga TERKECIL (waspada!).',
            'Posisi: p = ke-2, q = ke-4, r = ke-7.',
          ],
          formalSteps: [
            'Urutkan dari terbesar ke terkecil: 11, 9, 8, 7, 6, 5, 4, 2, 2.',
            'Pastikan jumlah data tetap 9 dan tidak ada angka yang terlewat.',
            'Tentukan nilai posisi: p (ke-2) = 9, q (ke-4) = 7, r (ke-7) = 4.',
            'Hitung (p × q) − r² = (9 × 7) − 4² = 63 − 16 = 47.',
          ],
          quickTrickTitle: 'Trik Coret Terbesar & Hitung dari Belakang',
          quickTrickSteps: [
            'Untuk mencari r (ke-7 dari 9), cukup ambil posisi ke-3 dari TERKECIL: (2, 2, 4) ⇒ r = 4.',
            'Untuk p (ke-2) dan q (ke-4), cukup ambil 4 angka terbesar: 11, 9, 8, 7 ⇒ p = 9, q = 7.',
            'Langsung hitung 63 − 16 = 47 tanpa perlu menyalin semua 9 angka.',
          ],
          trapAnalysis: [
            'Opsi D (59) jebakan lupa mengkuadratkan r (63 − 4).',
            'Opsi C (56) jika keliru memilih q = 8 (posisi ke-3).',
            'Opsi A (38) jika keliru memilih r = 5 (posisi ke-6).',
            'Opsi E (61) jika keliru memilih p = 11 (posisi ke-1).',
          ],
          ttsSummary:
            'Jawaban benar adalah B, 47. Setelah diurutkan dari terbesar ke terkecil menjadi 11, 9, 8, 7, 6, 5, 4, 2, 2. Maka p sama dengan 9, q sama dengan 7, dan r sama dengan 4. Jadi 9 dikali 7 dikurang 4 kuadrat sama dengan 63 dikurang 16, hasilnya 47.',
        },
      },
    ],
  },

  // ======================== SLIDE 4 — SOAL 4 (GAMBAR GEOMETRI) ========================
  {
    id: 'slide-4',
    slideNumber: 4,
    questionNumbers: [4],
    isSharedStimulus: false,
    title: 'Soal 4',
    topic: 'Geometri & Pencacahan',
    stimulusTypeLabel: 'Gambar Geometri Koordinat',
    stimulusText:
      'Perhatikan bangun datar yang dibentuk oleh garis-garis pada bidang koordinat berikut. Setiap titik sudut dan titik potong disajikan tepat pada koordinat bilangan bulat.',
    stimulusVisual: 'triangle-grid-q4',
    ttsStimulusText:
      'Perhatikan gambar bangun datar pada bidang koordinat dari titik 0 koma 0 sampai 4 koma 4, dengan garis diagonal utama dari 0 koma 0 ke 4 koma 4, garis diagonal sejajar dari 2 koma 0 ke 4 koma 2, serta garis-garis mendatar dan tegak yang terhubung pada grid segitiga tersebut.',
    questions: [
      {
        id: 4,
        groupId: 'slide-4',
        type: 'multiple-choice',
        topic: 'Geometri & Pencacahan',
        difficultyLabel: 'Sulit',
        irt: { a: 1.3, b: 0.8, c: 0.2 },
        prompt: 'Banyaknya segitiga pada bangun datar di atas adalah ...',
        options: [
          { label: 'A', text: '10' },
          { label: 'B', text: '12' },
          { label: 'C', text: '13' },
          { label: 'D', text: '15' },
          { label: 'E', text: '16' },
        ],
        correctAnswer: 'E',
        ttsQuestionText:
          'Banyaknya segitiga pada bangun datar tersebut adalah titik-titik. Pilihan A: 10. B: 12. C: 13. D: 15. E: 16.',
        explanation: {
          correctAnswerDisplay: 'E. 16',
          basicConcept:
            'Pencacahan bangun datar (kombinatorika geometri) dengan mengelompokkan segitiga berdasarkan garis sisi miringnya dan arah sudut siku-sikunya.',
          stimulusKeyInfo: [
            'Hanya ada 3 arah garis: mendatar (y = b), tegak (x = a), dan dua garis diagonal sejajar bergradien 1.',
            'Diagonal 1: garis y = x dari (0,0) ke (4,4) memuat 5 titik koordinat: (0,0), (1,1), (2,2), (3,3), (4,4).',
            'Diagonal 2: garis y = x − 2 dari (2,0) ke (4,2) memuat 3 titik koordinat: (2,0), (3,1), (4,2).',
          ],
          formalSteps: [
            'Setiap segitiga wajib memakai 1 sisi miring dari salah satu diagonal, 1 sisi mendatar, dan 1 sisi tegak (membentuk segitiga siku-siku).',
            'Kasus 1 — Diagonal utama y = x: pilih 2 titik dari 5 titik. Di sebelah kanan-bawah seluruh garis mendatar & tegak terhubung penuh sehingga ada C(5, 2) = 10 segitiga: Δ(0,0)(1,0)(1,1), Δ(0,0)(2,0)(2,2), Δ(0,0)(3,0)(3,3), Δ(0,0)(4,0)(4,4), Δ(1,1)(2,1)(2,2), Δ(1,1)(3,1)(3,3), Δ(1,1)(4,1)(4,4), Δ(2,2)(3,2)(3,3), Δ(2,2)(4,2)(4,4), dan Δ(3,3)(4,3)(4,4).',
            'Kasus 2a — Diagonal y = x − 2 (sisi kanan-bawah): ada C(3, 2) = 3 segitiga, yaitu Δ(2,0)(3,0)(3,1), Δ(2,0)(4,0)(4,2), dan Δ(3,1)(4,1)(4,2).',
            'Kasus 2b — Diagonal y = x − 2 (sisi kiri-atas): karena garis grid x = 2, x = 3, y = 1, dan y = 2 juga melewati bagian atas-kiri diagonal kedua, terbentuk 3 segitiga siku-siku lagi: Δ(2,0)(2,1)(3,1), Δ(2,0)(2,2)(4,2), dan Δ(3,1)(3,2)(4,2).',
            'Total seluruh segitiga = 10 + 3 + 3 = 16 segitiga.',
          ],
          quickTrickTitle: 'Trik Kombinasi Diagonal + Cek Dua Sisi!',
          quickTrickSteps: [
            'Diagonal panjang y = x (hanya sisi kanan-bawah): C(5, 2) = 10 segitiga.',
            'Diagonal pendek y = x − 2 (diapit penuh kanan-bawah DAN kiri-atas!): 2 × C(3, 2) = 2 × 3 = 6 segitiga.',
            'Jumlahkan: 10 + 6 = 16 segitiga!',
          ],
          trapAnalysis: [
            'Opsi A (10) melewatkan seluruh segitiga dari diagonal kedua.',
            'Opsi C (13) adalah jebakan paling mematikan: menghitung diagonal kedua hanya di sisi kanan-bawah (3 segitiga) dan lupa 3 segitiga kembarannya di sisi kiri-atas!',
            'Opsi D (15) biasanya muncul karena lupa segitiga besar Δ(2,0)(2,2)(4,2) atau Δ(2,0)(4,0)(4,2).',
          ],
          ttsSummary:
            'Jawaban benar adalah E, 16. Pada diagonal utama y sama dengan x terdapat 5 titik yang hanya tertutup di sisi kanan bawah, menghasilkan kombinasi 5 ambil 2 sama dengan 10 segitiga. Pada diagonal kedua y sama dengan x kurang 2 terdapat 3 titik, tetapi diapit penuh di kedua sisi kanan bawah maupun kiri atas, sehingga menghasilkan 2 dikali kombinasi 3 ambil 2 yaitu 6 segitiga. Total seluruhnya 10 ditambah 6 sama dengan 16 segitiga.',
        },
      },
    ],
  },

  // ======================== SLIDE 5 — SOAL 5 (PIECEWISE) ========================
  {
    id: 'slide-5',
    slideNumber: 5,
    questionNumbers: [5],
    isSharedStimulus: false,
    title: 'Soal 5',
    topic: 'Operasi Bilangan & Fungsi Khusus',
    stimulusTypeLabel: 'Definisi Fungsi Bercabang',
    stimulusVisual: 'piecewise-q5',
    ttsStimulusText:
      'Untuk setiap bilangan bulat k didefinisikan fungsi kurung khusus k sebagai berikut. Cabang pertama: k kuadrat per 4 dikurang 3, jika k genap dan k lebih dari atau sama dengan 2. Cabang kedua: 5 dikurang k kuadrat per 2, jika k genap dan k kurang dari 2. Cabang ketiga: k kuadrat dikurang 1, seluruhnya per 4, jika k ganjil.',
    questions: [
      {
        id: 5,
        groupId: 'slide-5',
        type: 'multiple-choice',
        topic: 'Operasi Bilangan & Fungsi Khusus',
        difficultyLabel: 'Sedang',
        irt: { a: 1.2, b: 0.2, c: 0.2 },
        mathBlock: 'piecewise-q5',
        prompt: 'Nilai ⟨5 − ⟨−4⟩⟩ sama dengan ...',
        options: [
          { label: 'A', text: '−3' },
          { label: 'B', text: '−2' },
          { label: 'C', text: '5' },
          { label: 'D', text: '8' },
          { label: 'E', text: '13' },
        ],
        correctAnswer: 'E',
        ttsQuestionText:
          'Nilai kurung khusus dari 5 dikurang kurung khusus negatif 4 sama dengan titik-titik. Pilihan A: negatif 3. B: negatif 2. C: 5. D: 8. E: 13.',
        explanation: {
          correctAnswerDisplay: 'E. 13',
          basicConcept:
            'Evaluasi fungsi sepotong-sepotong (piecewise) secara bersarang dari dalam ke luar sesuai syarat domain bilangan bulat.',
          stimulusKeyInfo: [
            'k genap dan k ≥ 2 → k²/4 − 3.',
            'k genap dan k < 2 → 5 − k²/2.',
            'k ganjil → (k² − 1)/4.',
          ],
          formalSteps: [
            'Hitung bagian terdalam ⟨−4⟩: karena −4 adalah bilangan genap dan −4 < 2, gunakan cabang kedua.',
            '⟨−4⟩ = 5 − (−4)²/2 = 5 − 16/2 = 5 − 8 = −3.',
            'Substitusi ke ekspresi luar: 5 − ⟨−4⟩ = 5 − (−3) = 8.',
            'Hitung ⟨8⟩: karena 8 adalah bilangan genap dan 8 ≥ 2, gunakan cabang pertama.',
            '⟨8⟩ = 8²/4 − 3 = 64/4 − 3 = 16 − 3 = 13.',
          ],
          quickTrickTitle: 'Trik Kuadratkan Bilangan Genap Positifkan Dulu',
          quickTrickSteps: [
            'Karena semua cabang memakai k², tanda negatif di dalam kuadrat selalu jadi positif: (−4)² = 16.',
            '−4 (genap < 2) ⇒ 5 − 8 = −3.',
            '5 − (−3) = 8 (genap ≥ 2) ⇒ (8/2)² − 3 = 16 − 3 = 13.',
          ],
          trapAnalysis: [
            'Opsi A (−3) adalah hasil ⟨−4⟩ saja.',
            'Opsi B (−2) muncul jika salah menghitung 5 − (−3) menjadi 5 − 3 = 2, lalu ⟨2⟩ = 4/4 − 3 = −2.',
            'Opsi D (8) adalah hasil di dalam kurung terluar sebelum dievaluasi lagi dengan fungsi ⟨k⟩.',
          ],
          ttsSummary:
            'Jawaban benar adalah E, 13. Langkah pertama cari kurung khusus negatif 4. Karena negatif 4 genap dan kurang dari 2, pakai cabang kedua: 5 dikurang 16 per 2 sama dengan 5 dikurang 8 yaitu negatif 3. Langkah kedua hitung 5 dikurang negatif 3 sama dengan 8. Karena 8 genap dan lebih dari atau sama dengan 2, pakai cabang pertama: 64 per 4 dikurang 3 sama dengan 16 dikurang 3 yaitu 13.',
        },
      },
    ],
  },

  // ======================== SLIDE 6 — KELOMPOK SOAL 6, 7, 8 ========================
  {
    id: 'slide-6',
    slideNumber: 6,
    questionNumbers: [6, 7, 8],
    isSharedStimulus: true,
    title: 'Kelompok Soal 6–8',
    topic: 'Fungsi Kuadrat & Persamaan Garis',
    stimulusTypeLabel: 'Stimulus Teks Bersama (3 Soal)',
    stimulusText:
      'Grafik fungsi f(x) = x² − 15 dan garis px − 3y + 27 = 0 berpotongan di dua titik berbeda, yaitu M(a, b) dan N(−4, c). Garis l adalah garis lurus yang melalui kedua titik potong tersebut.',
    stimulusVisual: 'none',
    ttsStimulusText:
      'Stimulus bersama untuk soal 6, 7, dan 8. Grafik fungsi f x sama dengan x kuadrat dikurang 15 dan garis p x dikurang 3 y ditambah 27 sama dengan 0 berpotongan di dua titik berbeda, yaitu M a koma b dan N negatif 4 koma c. Garis l adalah garis lurus yang melalui kedua titik potong tersebut.',
    questions: [
      {
        id: 6,
        groupId: 'slide-6',
        type: 'multiple-choice',
        topic: 'Fungsi Kuadrat & Persamaan Garis',
        difficultyLabel: 'Sedang',
        irt: { a: 1.1, b: -0.3, c: 0.2 },
        prompt: 'Nilai p sama dengan ...',
        options: [
          { label: 'A', text: '−6' },
          { label: 'B', text: '−3' },
          { label: 'C', text: '2' },
          { label: 'D', text: '6' },
          { label: 'E', text: '9' },
        ],
        correctAnswer: 'D',
        ttsQuestionText:
          'Soal 6. Nilai p sama dengan titik-titik. Pilihan A: negatif 6. B: negatif 3. C: 2. D: 6. E: 9.',
        explanation: {
          correctAnswerDisplay: 'D. 6',
          basicConcept:
            'Titik potong dua grafik memenuhi kedua persamaan grafik tersebut secara bersamaan.',
          stimulusKeyInfo: [
            'Titik N(−4, c) berada pada parabola f(x) = x² − 15.',
            'Titik N(−4, c) juga berada pada garis px − 3y + 27 = 0.',
          ],
          formalSteps: [
            'Cari ordinat c dengan substitusi x = −4 ke parabola: c = f(−4) = (−4)² − 15 = 16 − 15 = 1.',
            'Jadi titik potong N adalah (−4, 1).',
            'Substitusi N(−4, 1) ke garis px − 3y + 27 = 0: p(−4) − 3(1) + 27 = 0.',
            'Sederhanakan: −4p + 24 = 0 ⇒ 4p = 24 ⇒ p = 6.',
          ],
          quickTrickTitle: 'Trik Cari Y dari Kurva, Tembak Langsung ke Garis',
          quickTrickSteps: [
            'x = −4 ⇒ y = 16 − 15 = 1.',
            'Lihat garis: p(−4) + (−3 + 27) = 0 ⇒ 4p = 24 ⇒ p = 6.',
            'Cek titik potong lain untuk memastikan ada dua titik: x² − 15 = 2x + 9 ⇒ (x − 6)(x + 4) = 0 ⇒ M(6, 21) valid!',
          ],
          trapAnalysis: [
            'Opsi A (−6) muncul jika salah memindahkan ruas pada −4p + 24 = 0.',
            'Opsi E (9) muncul jika langsung membagi konstanta 27 dengan 3 tanpa memperhitungkan −3(1).',
          ],
          ttsSummary:
            'Jawaban benar soal 6 adalah D, 6. Cari nilai c dengan memasukkan x negatif 4 ke fungsi kuadrat, diperoleh c sama dengan 16 kurang 15 sama dengan 1. Masukkan titik negatif 4 koma 1 ke persamaan garis: negatif 4 p kurang 3 tambah 27 sama dengan 0, sehingga 4 p sama dengan 24 dan p sama dengan 6.',
        },
      },
      {
        id: 7,
        groupId: 'slide-6',
        type: 'multiple-choice',
        topic: 'Fungsi Kuadrat & Persamaan Garis',
        difficultyLabel: 'Sedang',
        irt: { a: 1.2, b: -0.1, c: 0.2 },
        prompt: 'Gradien garis l sama dengan ...',
        options: [
          { label: 'A', text: '−2' },
          { label: 'B', text: '−½' },
          { label: 'C', text: '½' },
          { label: 'D', text: '2' },
          { label: 'E', text: '6' },
        ],
        correctAnswer: 'D',
        ttsQuestionText:
          'Soal 7. Gradien garis l sama dengan titik-titik. Pilihan A: negatif 2. B: negatif setengah. C: setengah. D: 2. E: 6.',
        explanation: {
          correctAnswerDisplay: 'D. 2',
          basicConcept:
            'Gradien garis Ax + By + C = 0 adalah m = −A/B (dengan mengubah ke bentuk y = mx + c).',
          stimulusKeyInfo: [
            'Dari soal 6 diperoleh p = 6.',
            'Garis l melalui kedua titik potong, sehingga garis l identik dengan garis 6x − 3y + 27 = 0.',
          ],
          formalSteps: [
            'Substitusi p = 6 ke persamaan garis: 6x − 3y + 27 = 0.',
            'Pindahkan −3y ke ruas kanan: 3y = 6x + 27.',
            'Bagi kedua ruas dengan 3: y = 2x + 9.',
            'Koefisien x adalah gradien garis l, yaitu m = 2.',
          ],
          quickTrickTitle: 'Trik Dua Titik atau Rumus −A/B',
          quickTrickSteps: [
            'Garis 6x − 3y + 27 = 0 memiliki A = 6 dan B = −3.',
            'Langsung hitung m = −A/B = −6/(−3) = 2.',
          ],
          trapAnalysis: [
            'Opsi A (−2) akibat lupa tanda negatif pada rumus m = −A/B.',
            'Opsi E (6) akibat langsung mengambil koefisien x tanpa membagi dengan koefisien y.',
            'Opsi B dan C akibat membalik pembilang dan penyebut (−B/A).',
          ],
          ttsSummary:
            'Jawaban benar soal 7 adalah D, 2. Karena p sama dengan 6, persamaan garis l adalah 6 x dikurang 3 y ditambah 27 sama dengan 0. Ubah menjadi y sama dengan 2 x ditambah 9. Jadi gradien garis l adalah 2.',
        },
      },
      {
        id: 8,
        groupId: 'slide-6',
        type: 'multiple-choice',
        topic: 'Fungsi Kuadrat & Persamaan Garis',
        difficultyLabel: 'Sedang',
        irt: { a: 1.25, b: 0.4, c: 0.2 },
        prompt:
          'Persamaan garis yang tegak lurus pada garis l dan melalui titik (2, 3) adalah ...',
        options: [
          { label: 'A', text: 'x + 2y − 8 = 0' },
          { label: 'B', text: 'x − 2y + 4 = 0' },
          { label: 'C', text: '2x − y − 1 = 0' },
          { label: 'D', text: '2x + y − 7 = 0' },
          { label: 'E', text: 'x + 2y − 4 = 0' },
        ],
        correctAnswer: 'A',
        ttsQuestionText:
          'Soal 8. Persamaan garis yang tegak lurus pada garis l dan melalui titik 2 koma 3 adalah. Pilihan A: x tambah 2 y kurang 8 sama dengan 0. B: x kurang 2 y tambah 4 sama dengan 0. C: 2 x kurang y kurang 1 sama dengan 0. D: 2 x tambah y kurang 7 sama dengan 0. E: x tambah 2 y kurang 4 sama dengan 0.',
        explanation: {
          correctAnswerDisplay: 'A. x + 2y − 8 = 0',
          basicConcept:
            'Dua garis saling tegak lurus jika hasil kali gradiennya −1 (m₁ × m₂ = −1).',
          stimulusKeyInfo: [
            'Dari soal 7: gradien garis l adalah m₁ = 2.',
            'Garis baru tegak lurus pada garis l dan melalui (x₁, y₁) = (2, 3).',
          ],
          formalSteps: [
            'Tentukan gradien garis tegak lurus: m₂ = −1/m₁ = −1/2.',
            'Gunakan rumus titik-gradien: y − y₁ = m₂(x − x₁).',
            'Substitusi: y − 3 = −(1/2)(x − 2).',
            'Kalikan kedua ruas dengan 2: 2y − 6 = −x + 2.',
            'Pindahkan semua suku ke ruas kiri: x + 2y − 8 = 0.',
          ],
          quickTrickTitle: 'Trik Tukar Koefisien & Uji Titik (2, 3)',
          quickTrickSteps: [
            'Garis l berbentuk 2x − y + 9 = 0. Untuk garis tegak lurus, tukar koefisien dan ubah satu tanda: x + 2y = C.',
            'Masukkan titik (2, 3) untuk mencari C: 2 + 2(3) = 8.',
            'Langsung didapat x + 2y = 8 atau x + 2y − 8 = 0!',
          ],
          trapAnalysis: [
            'Opsi C (2x − y − 1 = 0) adalah garis yang sejajar, bukan tegak lurus.',
            'Opsi B memiliki gradien +½ (lupa tanda minus).',
            'Opsi E muncul akibat salah tanda saat mengalikan −(x − 2).',
          ],
          ttsSummary:
            'Jawaban benar soal 8 adalah A, x tambah 2 y dikurang 8 sama dengan 0. Karena gradien garis l adalah 2, gradien garis yang tegak lurus dengannya adalah negatif setengah. Cara cepat gacornya: dari bentuk 2 x kurang y, tukar koefisien dan ganti satu tanda menjadi x tambah 2 y sama dengan C. Substitusi titik 2 koma 3, didapat C sama dengan 2 tambah 6 yaitu 8. Maka persamaannya x tambah 2 y kurang 8 sama dengan 0.',
        },
      },
    ],
  },

  // ======================== SLIDE 7 — KELOMPOK SOAL 9, 10, 11 (GAMBAR SEGITIGA) ========================
  {
    id: 'slide-7',
    slideNumber: 7,
    questionNumbers: [9, 10, 11],
    isSharedStimulus: true,
    title: 'Kelompok Soal 9–11',
    topic: 'Geometri Koordinat & Bangun Ruang',
    stimulusTypeLabel: 'Stimulus Teks + Gambar Koordinat (3 Soal)',
    stimulusText:
      'Suatu prisma segitiga tegak dengan volume 120 cm³ memiliki alas berupa daerah segitiga KLM. Koordinat titik-titik sudut segitiga KLM (dalam satuan cm) disajikan pada gambar berikut.',
    stimulusVisual: 'prism-triangle-q9-11',
    ttsStimulusText:
      'Stimulus bersama untuk soal 9, 10, dan 11. Suatu prisma segitiga tegak dengan volume 120 sentimeter kubik memiliki alas berupa daerah segitiga KLM. Pada gambar koordinat disajikan titik K di 6 koma 12, titik L di 2 koma 3, dan titik M di 10 koma 3.',
    questions: [
      {
        id: 9,
        groupId: 'slide-7',
        type: 'multiple-choice',
        topic: 'Geometri Koordinat & Bangun Ruang',
        difficultyLabel: 'Sedang',
        irt: { a: 1.1, b: -0.4, c: 0.2 },
        prompt: 'Jarak antara titik K dan sisi LM (dalam cm) sama dengan ...',
        options: [
          { label: 'A', text: '8' },
          { label: 'B', text: '9' },
          { label: 'C', text: '12' },
          { label: 'D', text: '√97' },
          { label: 'E', text: '√65' },
        ],
        correctAnswer: 'B',
        ttsQuestionText:
          'Soal 9. Jarak antara titik K dan sisi LM dalam sentimeter sama dengan titik-titik. Pilihan A: 8. B: 9. C: 12. D: akar 97. E: akar 65.',
        explanation: {
          correctAnswerDisplay: 'B. 9',
          basicConcept:
            'Jarak sebuah titik ke garis adalah panjang ruas garis tegak lurus dari titik tersebut ke garis.',
          stimulusKeyInfo: [
            'Koordinat K(6, 12), L(2, 3), dan M(10, 3).',
            'Titik L dan M memiliki ordinat sama (y = 3), sehingga sisi LM mendatar pada garis y = 3.',
          ],
          formalSteps: [
            'Karena sisi LM terletak pada garis horizontal y = 3, proyeksi tegak lurus titik K(6, 12) ke garis LM adalah titik T(6, 3).',
            'Jarak titik K ke sisi LM adalah panjang ruas garis KT.',
            'KT = |y_K − y_L| = |12 − 3| = 9 cm.',
          ],
          quickTrickTitle: 'Trik Cek Ordinat Sejajar Sumbu-X',
          quickTrickSteps: [
            'Sama-sama y = 3 pada L dan M → sisi LM rata mendatar.',
            'Jarak vertikal dari puncak K langsung selisih y: 12 − 3 = 9 cm.',
          ],
          trapAnalysis: [
            'Opsi A (8) adalah panjang alas LM (10 − 2).',
            'Opsi C (12) jebakan memakai ordinat K langsung tanpa dikurangi y = 3.',
            'Opsi D (√97) adalah panjang sisi miring KL = √(4² + 9²), bukan jarak tegak lurus.',
          ],
          ttsSummary:
            'Jawaban benar soal 9 adalah B, 9. Karena titik L dan M sama-sama berada di y sama dengan 3, maka sisi LM mendatar. Jarak tegak lurus dari titik K di 6 koma 12 ke garis y sama dengan 3 adalah selisih ordinatnya, yaitu 12 dikurang 3 sama dengan 9 sentimeter.',
        },
      },
      {
        id: 10,
        groupId: 'slide-7',
        type: 'multiple-choice',
        topic: 'Geometri Koordinat & Bangun Ruang',
        difficultyLabel: 'Sedang',
        irt: { a: 1.15, b: -0.2, c: 0.2 },
        prompt: 'Luas daerah segitiga KLM (dalam cm²) sama dengan ...',
        options: [
          { label: 'A', text: '18' },
          { label: 'B', text: '36' },
          { label: 'C', text: '48' },
          { label: 'D', text: '4√97' },
          { label: 'E', text: '72' },
        ],
        correctAnswer: 'B',
        ttsQuestionText:
          'Soal 10. Luas daerah segitiga KLM dalam sentimeter persegi sama dengan titik-titik. Pilihan A: 18. B: 36. C: 48. D: 4 akar 97. E: 72.',
        explanation: {
          correctAnswerDisplay: 'B. 36',
          basicConcept: 'Luas segitiga = ½ × alas × tinggi.',
          stimulusKeyInfo: [
            'Alas = panjang sisi LM = |10 − 2| = 8 cm.',
            'Tinggi segitiga = jarak K ke LM = 9 cm (dari soal 9).',
          ],
          formalSteps: [
            'Hitung panjang alas LM: x_M − x_L = 10 − 2 = 8 cm.',
            'Gunakan tinggi segitiga t = 9 cm dari soal sebelumnya.',
            'Luas ΔKLM = ½ × 8 × 9 = 4 × 9 = 36 cm².',
          ],
          quickTrickTitle: 'Trik Bagi Dua Alas Lebih Dulu',
          quickTrickSteps: [
            '½ × 8 = 4, lalu 4 × 9 = 36 cm².',
          ],
          trapAnalysis: [
            'Opsi E (72) jebakan klasik lupa faktor ½.',
            'Opsi C (48) muncul jika menggunakan tinggi 12 alih-alih 9.',
            'Opsi D (4√97) muncul jika mengalikan ½ alas dengan sisi miring KL.',
          ],
          ttsSummary:
            'Jawaban benar soal 10 adalah B, 36. Panjang alas LM adalah 10 kurang 2 sama dengan 8. Tinggi segitiga adalah 9. Maka luas segitiga KLM sama dengan setengah dikali 8 dikali 9, hasilnya 36 sentimeter persegi.',
        },
      },
      {
        id: 11,
        groupId: 'slide-7',
        type: 'multiple-choice',
        topic: 'Geometri Koordinat & Bangun Ruang',
        difficultyLabel: 'Sedang',
        irt: { a: 1.2, b: 0.1, c: 0.2 },
        prompt: 'Tinggi prisma tersebut (dalam cm) sama dengan ...',
        options: [
          { label: 'A', text: '5/3' },
          { label: 'B', text: '5/2' },
          { label: 'C', text: '10/3' },
          { label: 'D', text: '15/4' },
          { label: 'E', text: '4' },
        ],
        correctAnswer: 'C',
        ttsQuestionText:
          'Soal 11. Tinggi prisma tersebut dalam sentimeter sama dengan titik-titik. Pilihan A: 5 per 3. B: 5 per 2. C: 10 per 3. D: 15 per 4. E: 4.',
        explanation: {
          correctAnswerDisplay: 'C. 10/3',
          basicConcept: 'Volume prisma = Luas alas × tinggi prisma.',
          stimulusKeyInfo: [
            'Volume prisma V = 120 cm³.',
            'Luas alas segitiga KLM = 36 cm² (dari soal 10).',
          ],
          formalSteps: [
            'Substitusi ke rumus volume prisma: 120 = 36 × t.',
            'Bagi kedua ruas dengan 36: t = 120 / 36.',
            'Sederhanakan dengan membagi pembilang dan penyebut dengan FPB(120, 36) = 12: t = 10/3 cm.',
          ],
          quickTrickTitle: 'Trik Coret Faktor 12',
          quickTrickSteps: [
            '120 = 12 × 10 dan 36 = 12 × 3.',
            'Coret 12 langsung tersisa 10/3 cm!',
          ],
          trapAnalysis: [
            'Opsi A (5/3) muncul jika memakai luas alas 72 (lupa ½).',
            'Opsi B (5/2) muncul jika memakai luas alas 48 (salah tinggi segitiga).',
          ],
          ttsSummary:
            'Jawaban benar soal 11 adalah C, 10 per 3. Volume prisma sama dengan luas alas dikali tinggi. Jadi tinggi sama dengan 120 dibagi 36. Sederhanakan dengan membagi keduanya oleh 12, diperoleh 10 per 3 sentimeter.',
        },
      },
    ],
  },

  // ======================== SLIDE 8 — SOAL 12 (PERNYATAAN 1-4) ========================
  {
    id: 'slide-8',
    slideNumber: 8,
    questionNumbers: [12],
    isSharedStimulus: false,
    title: 'Soal 12',
    topic: 'Teori Bilangan & Faktor',
    stimulusTypeLabel: 'Pilihan Ganda Pernyataan (1)–(4)',
    stimulusVisual: 'none',
    ttsStimulusText: 'Soal nomor 12, materi faktor persekutuan bilangan bulat.',
    questions: [
      {
        id: 12,
        groupId: 'slide-8',
        type: 'statements-1234',
        topic: 'Teori Bilangan & Faktor',
        difficultyLabel: 'Sedang',
        irt: { a: 1.2, b: 0.5, c: 0.2 },
        prompt:
          'Di antara bilangan berikut, yang merupakan faktor persekutuan dari (14² + 84) dan (20² + 20) adalah ...',
        statements: ['15', '20', '21', '35'],
        options: STATEMENTS_1234_OPTIONS,
        correctAnswer: 'C',
        ttsQuestionText:
          'Di antara bilangan berikut, yang merupakan faktor persekutuan dari 14 kuadrat ditambah 84, dan 20 kuadrat ditambah 20 adalah. Pernyataan 1: 15. Pernyataan 2: 20. Pernyataan 3: 21. Pernyataan 4: 35. Pilihan A: 1, 2, dan 3 saja yang benar. B: 1 dan 3 saja yang benar. C: 2 dan 4 saja yang benar. D: hanya 4 yang benar. E: semua pilihan benar.',
        explanation: {
          correctAnswerDisplay: 'C. (2) dan (4) SAJA yang benar',
          basicConcept:
            'Sebuah bilangan merupakan faktor persekutuan dari A dan B jika dan hanya jika bilangan tersebut membagi habis FPB(A, B).',
          stimulusKeyInfo: [
            'Bilangan pertama: 14² + 84.',
            'Bilangan kedua: 20² + 20.',
          ],
          formalSteps: [
            'Hitung bilangan pertama: 14² + 84 = 196 + 84 = 280. Faktorisasi prima: 280 = 2³ × 5 × 7.',
            'Hitung bilangan kedua: 20² + 20 = 400 + 20 = 420. Faktorisasi prima: 420 = 2² × 3 × 5 × 7.',
            'Tentukan FPB(280, 420) = 2² × 5 × 7 = 140.',
            'Uji tiap pernyataan terhadap 140: (1) 15 = 3 × 5 tidak membagi 140 (SALAH); (2) 20 membagi 140 karena 140 = 20 × 7 (BENAR); (3) 21 = 3 × 7 tidak membagi 140 (SALAH); (4) 35 membagi 140 karena 140 = 35 × 4 (BENAR).',
          ],
          quickTrickTitle: 'Trik Faktorisasi Tanpa Menghitung Kuadrat & Uji Faktor 3',
          quickTrickSteps: [
            'Tarik faktor sama langsung: 14² + 84 = 14(14 + 6) = 14 × 20 = 280.',
            'Tarik faktor sama: 20² + 20 = 20(20 + 1) = 20 × 21 = 420.',
            'Cek cepat: 280 tidak habis dibagi 3 (jumlah digit 2+8+0 = 10), padahal 15 dan 21 keduanya kelipatan 3 → pernyataan (1) dan (3) LANGSUNG GUGUR!',
            'Tersisa (2) dan (4) → opsi C.',
          ],
          trapAnalysis: [
            'Banyak siswa tertipu oleh 21 karena 420 = 20 × 21, lupa bahwa 21 tidak membagi 280.',
            'Begitu juga 15 membagi 420 (420 = 15 × 28), tetapi tidak membagi 280.',
          ],
          ttsSummary:
            'Jawaban benar adalah C, pernyataan 2 dan 4 saja yang benar. Bilangan pertama adalah 14 kali 20 sama dengan 280, dan bilangan kedua 20 kali 21 sama dengan 420. FPB dari keduanya adalah 140. Cara cepat gacornya: pernyataan 1 yaitu 15 dan pernyataan 3 yaitu 21 sama-sama kelipatan 3, sedangkan 280 tidak habis dibagi 3. Jadi tersisa pernyataan 2 yaitu 20 dan pernyataan 4 yaitu 35.',
        },
      },
    ],
  },

  // ======================== SLIDE 9 — SOAL 13 (PERNYATAAN 1-4) ========================
  {
    id: 'slide-9',
    slideNumber: 9,
    questionNumbers: [13],
    isSharedStimulus: false,
    title: 'Soal 13',
    topic: 'Pertidaksamaan & Eksponen',
    stimulusTypeLabel: 'Pilihan Ganda Pernyataan (1)–(4)',
    stimulusVisual: 'none',
    ttsStimulusText: 'Soal nomor 13, materi pertidaksamaan dan fungsi eksponen.',
    questions: [
      {
        id: 13,
        groupId: 'slide-9',
        type: 'statements-1234',
        topic: 'Pertidaksamaan & Eksponen',
        difficultyLabel: 'Sedang',
        irt: { a: 1.25, b: 0.6, c: 0.2 },
        prompt:
          'Fungsi h memenuhi 3x + 5 < h(x) < 3^(x+1) untuk setiap x > 1. Di antara nilai berikut, nilai h(2) yang TIDAK MUNGKIN adalah ...',
        statements: ['11', '27', '31', '19'],
        options: STATEMENTS_1234_OPTIONS,
        correctAnswer: 'A',
        ttsQuestionText:
          'Fungsi h memenuhi 3 x ditambah 5 kurang dari h x kurang dari 3 pangkat x tambah 1 untuk setiap x lebih dari 1. Di antara nilai berikut, nilai h dari 2 yang tidak mungkin adalah. Pernyataan 1: 11. Pernyataan 2: 27. Pernyataan 3: 31. Pernyataan 4: 19.',
        explanation: {
          correctAnswerDisplay: 'A. (1), (2), dan (3) SAJA yang benar',
          basicConcept:
            'Interval terbuka (a < y < b): nilai batas tepi a dan b TIDAK termasuk di dalam himpunan penyelesaian.',
          stimulusKeyInfo: [
            'Pertidaksamaan berlaku untuk x > 1, sehingga x = 2 memenuhi syarat domain.',
            'Tanda pertidaksamaan adalah "<" (strict/tegas), bukan "≤".',
            'Pertanyaan meminta nilai yang TIDAK MUNGKIN.',
          ],
          formalSteps: [
            'Substitusi x = 2 ke batas bawah: 3(2) + 5 = 6 + 5 = 11.',
            'Substitusi x = 2 ke batas atas: 3^(2+1) = 3³ = 27.',
            'Diperoleh interval nilai yang mungkin: 11 < h(2) < 27.',
            'Uji tiap nilai: (1) 11 tidak berada di interval terbuka → TIDAK MUNGKIN (BENAR); (2) 27 tidak berada di interval terbuka → TIDAK MUNGKIN (BENAR); (3) 31 > 27 → TIDAK MUNGKIN (BENAR); (4) 11 < 19 < 27 → MUNGKIN (SALAH).',
          ],
          quickTrickTitle: 'Trik Cek Interval Terbuka (Batas = Musuh)',
          quickTrickSteps: [
            'Hitung dua batas saja: 11 dan 27.',
            'Karena tandanya "<" murni, siapa pun yang ≤ 11 atau ≥ 27 langsung masuk daftar TIDAK MUNGKIN.',
            'Hanya angka 19 yang aman di tengah → (1), (2), dan (3) yang tidak mungkin (opsi A).',
          ],
          trapAnalysis: [
            'Jebakan terbesar adalah menganggap angka batas 11 dan 27 masih mungkin dicapai.',
            'Jebakan kedua adalah kurang teliti membaca kata "TIDAK MUNGKIN", lalu malah memilih angka 19 (opsi D).',
          ],
          ttsSummary:
            'Jawaban benar adalah A, pernyataan 1, 2, dan 3 saja yang benar. Saat x sama dengan 2, batas bawah adalah 3 kali 2 tambah 5 sama dengan 11, dan batas atas adalah 3 pangkat 3 sama dengan 27. Karena tandanya kurang dari murni, maka nilai 11, 27, dan 31 semuanya tidak mungkin. Hanya 19 yang mungkin.',
        },
      },
    ],
  },

  // ======================== SLIDE 10 — SOAL 14 (PERNYATAAN 1-4) ========================
  {
    id: 'slide-10',
    slideNumber: 10,
    questionNumbers: [14],
    isSharedStimulus: false,
    title: 'Soal 14',
    topic: 'Trigonometri',
    stimulusTypeLabel: 'Pilihan Ganda Pernyataan (1)–(4)',
    stimulusVisual: 'none',
    ttsStimulusText: 'Soal nomor 14, materi perbandingan trigonometri sudut lancip.',
    questions: [
      {
        id: 14,
        groupId: 'slide-10',
        type: 'statements-1234',
        topic: 'Trigonometri',
        difficultyLabel: 'Sulit',
        irt: { a: 1.3, b: 0.7, c: 0.2 },
        prompt:
          'Jika 0° < θ < 90° dan sin(θ) = 4/7, di antara pernyataan berikut yang benar adalah ...',
        statements: [
          '1 / cos(θ) = 7 / √33',
          'tan(θ) = √33 / 4',
          'sin(θ) < cos(θ)',
          'cos(90° − θ) = √33 / 7',
        ],
        options: STATEMENTS_1234_OPTIONS,
        correctAnswer: 'B',
        ttsQuestionText:
          'Jika theta di antara 0 derajat dan 90 derajat, dan sin theta sama dengan 4 per 7, di antara pernyataan berikut yang benar adalah. Pernyataan 1: 1 per cos theta sama dengan 7 per akar 33. Pernyataan 2: tan theta sama dengan akar 33 per 4. Pernyataan 3: sin theta kurang dari cos theta. Pernyataan 4: cos 90 derajat dikurang theta sama dengan akar 33 per 7.',
        explanation: {
          correctAnswerDisplay: 'B. (1), dan (3) SAJA yang benar',
          basicConcept:
            'Perbandingan trigonometri pada kuadran I (semua nilai positif), teorema Pythagoras, dan relasi kofungsi cos(90° − θ) = sin(θ).',
          stimulusKeyInfo: [
            'θ berada di kuadran I (0° < θ < 90°).',
            'sin(θ) = depan/miring = 4/7.',
          ],
          formalSteps: [
            'Cari sisi samping dengan Pythagoras: samping = √(7² − 4²) = √(49 − 16) = √33.',
            'Hitung nilai dasar: cos(θ) = √33/7 dan tan(θ) = 4/√33.',
            'Uji (1): 1/cos(θ) = 7/√33 → BENAR.',
            'Uji (2): tan(θ) = 4/√33, bukan √33/4 (itu cot θ) → SALAH.',
            'Uji (3): bandingkan sin(θ) = 4/7 = √16/7 dan cos(θ) = √33/7. Karena √16 < √33, maka sin(θ) < cos(θ) → BENAR.',
            'Uji (4): cos(90° − θ) = sin(θ) = 4/7, bukan √33/7 → SALAH.',
          ],
          quickTrickTitle: 'Trik Kuadratkan Pembilang & Kofungsi Cepat',
          quickTrickSteps: [
            'Samping = √(49 − 16) = √33. Bandingkan 4² = 16 dengan 33 → karena 16 < 33, otomatis sin(θ) < cos(θ) (3 BENAR!).',
            'Cek opsi UTBK: pernyataan (4) langsung gugur karena cos(90°−θ) pasti kembali ke sin(θ) = 4/7.',
            'Pernyataan (2) terbalik (depan/samping = 4/√33). Jadi tersisa (1) dan (3) → opsi B.',
          ],
          trapAnalysis: [
            'Opsi pernyataan (2) menukar posisi tan(θ) dengan cot(θ).',
            'Opsi pernyataan (4) menukar identitas cos(90° − θ) = sin(θ) dengan nilai cos(θ).',
          ],
          ttsSummary:
            'Jawaban benar adalah B, pernyataan 1 dan 3 saja yang benar. Dengan sin theta sama dengan 4 per 7, sisi sampingnya adalah akar 49 kurang 16 yaitu akar 33. Jadi cos theta sama dengan akar 33 per 7, sehingga kebalikannya 1 per cos theta benar 7 per akar 33. Karena 4 sama dengan akar 16 lebih kecil dari akar 33, maka sin theta kurang dari cos theta juga benar. Pernyataan 2 terbalik dan pernyataan 4 seharusnya bernilai 4 per 7.',
        },
      },
    ],
  },

  // ======================== SLIDE 11 — SOAL 15 (TABEL P vs Q) ========================
  {
    id: 'slide-11',
    slideNumber: 11,
    questionNumbers: [15],
    isSharedStimulus: false,
    title: 'Soal 15',
    topic: 'Geometri & Perbandingan Kuantitas',
    stimulusTypeLabel: 'Teks + Tabel Perbandingan P dan Q',
    stimulusVisual: 'pq-table',
    ttsStimulusText:
      'Soal nomor 15, perbandingan kuantitas P dan Q dalam tabel.',
    questions: [
      {
        id: 15,
        groupId: 'slide-11',
        type: 'pq-comparison',
        topic: 'Geometri & Perbandingan Kuantitas',
        difficultyLabel: 'HOTS',
        irt: { a: 1.4, b: 1.3, c: 0.25 },
        prompt:
          'Segi empat PQRS merupakan persegi panjang dengan PQ = 12 dan QR = 5. Daerah persegi panjang PQRS memiliki keliling K₁. Titik T terletak pada sisi QR sedemikian sehingga keliling daerah segitiga PQT adalah K₂.\nBerdasarkan informasi yang diberikan, manakah hubungan kuantitas P dan Q berikut yang benar?',
        pqTable: {
          pContent: 'K₁ / K₂',
          qContent: '10 / 9',
        },
        options: PQ_OPTIONS,
        correctAnswer: 'A',
        ttsQuestionText:
          'Segi empat PQRS merupakan persegi panjang dengan PQ sama dengan 12 dan QR sama dengan 5. Keliling persegi panjang PQRS adalah K 1. Titik T terletak pada sisi QR sehingga keliling segitiga PQT adalah K 2. Manakah hubungan antara P sama dengan K 1 per K 2 dan Q sama dengan 10 per 9? Pilihan A: P lebih dari Q. B: P kurang dari Q. C: P sama dengan Q. D: informasi belum cukup.',
        explanation: {
          correctAnswerDisplay: 'A. P > Q',
          basicConcept:
            'Analisis nilai ekstrem (maksimum/minimum) keliling segitiga saat satu titik sudut bergerak sepanjang sisi persegi panjang.',
          stimulusKeyInfo: [
            'Persegi panjang PQRS dengan PQ = 12 dan QR = 5.',
            'Titik T berada pada sisi QR sehingga 0 < QT ≤ 5 (paling jauh tepat di titik R).',
            'P = K₁ / K₂ dan Q = 10/9.',
          ],
          formalSteps: [
            'Hitung keliling persegi panjang: K₁ = 2 × (12 + 5) = 34.',
            'Misalkan QT = t dengan 0 < t ≤ 5. Karena ∠PQT = 90°, maka PT = √(12² + t²) = √(144 + t²).',
            'Keliling ΔPQT adalah K₂(t) = 12 + t + √(144 + t²), yang selalu membesar saat t membesar.',
            'Nilai maksimum K₂ dicapai saat T berada di titik terjauh (T = R, t = 5): K₂ max = 12 + 5 + √(144 + 25) = 17 + 13 = 30.',
            'Karena K₂ ada di penyebut, P = K₁/K₂ mencapai nilai MINIMUM saat K₂ maksimum: P min = 34/30 = 17/15.',
            'Bandingkan P min = 17/15 dengan Q = 10/9 dengan menyamakan penyebut 45: 17/15 = 51/45 > 50/45 = 10/9.',
            'Untuk setiap posisi titik T pada sisi QR, berlaku P ≥ 17/15 > 10/9 = Q, sehingga pasti P > Q.',
          ],
          quickTrickTitle: 'Trik Cari Titik Terburuk (Ujung R) + Kali Silang',
          quickTrickSteps: [
            'Agar pecahan K₁/K₂ sekecil mungkin, taruh titik T paling jauh di sudut R → tripel Pythagoras (5, 12, 13)!',
            'K₁ = 2(17) = 34 dan K₂ max = 5 + 12 + 13 = 30 ⇒ P min = 34/30 = 17/15.',
            'Kali silang 17/15 vs 10/9: 17 × 9 = 153 vs 15 × 10 = 150. Karena 153 > 150, langsung kunci P > Q!',
          ],
          trapAnalysis: [
            'Banyak siswa memilih D ("belum cukup") karena mengira posisi titik T tidak diketahui secara pasti. Padahal batas minimum P pun sudah lebih besar dari Q!',
            'Jebakan kedua adalah salah membandingkan pecahan dekat 17/15 (≈ 1,133) dengan 10/9 (≈ 1,111) tanpa kali silang.',
          ],
          ttsSummary:
            'Jawaban benar adalah A, P lebih dari Q. Keliling persegi panjang K 1 adalah 34. Keliling segitiga PQT terbesar terjadi saat titik T berada di titik R, membentuk segitiga siku-siku 5, 12, 13 dengan keliling maksimum 30. Jadi nilai terkecil P adalah 34 per 30 atau 17 per 15. Kali silang dengan Q sama dengan 10 per 9: 17 kali 9 sama dengan 153, sedangkan 15 kali 10 sama dengan 150. Karena batas terkecil P masih lebih besar dari Q, maka pasti P lebih dari Q.',
        },
      },
    ],
  },

  // ======================== SLIDE 12 — SOAL 16 (MATRIKS KHUSUS + TABEL P vs Q) ========================
  {
    id: 'slide-12',
    slideNumber: 12,
    questionNumbers: [16],
    isSharedStimulus: false,
    title: 'Soal 16',
    topic: 'Aljabar & Perbandingan Kuantitas',
    stimulusTypeLabel: 'Notasi Matriks Khusus + Tabel P dan Q',
    stimulusVisual: 'matrix-pq-q16',
    ttsStimulusText:
      'Soal nomor 16, operasi notasi matriks khusus 3 kali 2 dan perbandingan kuantitas P dan Q.',
    questions: [
      {
        id: 16,
        groupId: 'slide-12',
        type: 'pq-comparison',
        topic: 'Aljabar & Perbandingan Kuantitas',
        difficultyLabel: 'HOTS',
        irt: { a: 1.35, b: 1.1, c: 0.25 },
        mathBlock: 'matrix-pq-q16',
        prompt:
          'Diketahui m merupakan suatu bilangan ganjil positif.\nBerdasarkan informasi yang diberikan, manakah hubungan kuantitas P dan Q berikut yang benar?',
        pqTable: {
          pContent: '⟨4, 3; 2, 5; m, m⟩',
          qContent: '12',
        },
        options: PQ_OPTIONS,
        correctAnswer: 'D',
        ttsQuestionText:
          'Untuk setiap bilangan bulat a, b, c, d, p, q didefinisikan notasi khusus sama dengan a kurang c tambah p, dikali b tambah d kurang q. Diketahui m adalah bilangan ganjil positif. Bandingkan kuantitas P untuk baris 4 dan 3, baris 2 dan 5, baris m dan m, dengan Q sama dengan 12.',
        explanation: {
          correctAnswerDisplay:
            'D. Informasi yang diberikan belum cukup menjawab pertanyaan ini.',
          basicConcept:
            'Uji nilai pada fungsi kuadrat berdomain bilangan ganjil positif untuk memeriksa apakah hubungan pertidaksamaan selalu tunggal.',
          stimulusKeyInfo: [
            'Rumus: (a − c + p) × (b + d − q).',
            'Substitusi: a = 4, b = 3, c = 2, d = 5, p = m, q = m.',
            'Syarat domain: m ∈ {1, 3, 5, 7, 9, ...}.',
          ],
          formalSteps: [
            'Hitung P dalam variabel m: P = (4 − 2 + m) × (3 + 5 − m) = (2 + m)(8 − m).',
            'Perhatikan bahwa P adalah fungsi kuadrat terbuka ke bawah dengan akar di m = −2 dan m = 8.',
            'Uji m = 1 (ganjil positif): P = (2 + 1)(8 − 1) = 3 × 7 = 21 > 12 (P > Q).',
            'Uji m = 3 (ganjil positif): P = (2 + 3)(8 − 3) = 5 × 5 = 25 > 12 (P > Q).',
            'Uji m = 5 (ganjil positif): P = (2 + 5)(8 − 5) = 7 × 3 = 21 > 12 (P > Q).',
            'Uji m = 7 (ganjil positif): P = (2 + 7)(8 − 7) = 9 × 1 = 9 < 12 (P < Q).',
            'Karena P bisa lebih besar dari Q (misalnya saat m = 1) dan bisa lebih kecil dari Q (misalnya saat m = 7), informasi belum cukup untuk menentukan satu hubungan pasti.',
          ],
          quickTrickTitle: 'Trik Uji Angka Kecil & Angka Besar',
          quickTrickSteps: [
            'Sederhanakan jadi (2 + m)(8 − m).',
            'Uji angka kecil: m = 1 → 3 × 7 = 21 > 12.',
            'Jangan berhenti! Uji angka yang membuat faktor (8 − m) jadi kecil atau negatif: m = 7 → 9 × 1 = 9 < 12!',
            'Langsung ketemu dua arah berbeda → opsi D.',
          ],
          trapAnalysis: [
            'Opsi A (P > Q) adalah jebakan mematikan bagi siswa yang hanya menguji m = 1, 3, dan 5 lalu berhenti terlalu cepat.',
            'Karena bentuknya kuadrat dengan koefisien −m², untuk m yang cukup besar nilainya pasti turun hingga negatif.',
          ],
          ttsSummary:
            'Jawaban benar adalah D, informasi belum cukup. Setelah disubstitusi, P sama dengan 2 tambah m dikali 8 kurang m. Saat m sama dengan 1, nilainya 3 kali 7 sama dengan 21, lebih dari 12. Tetapi jangan berhenti di situ! Saat m sama dengan 7, nilainya 9 kali 1 sama dengan 9, kurang dari 12. Karena hasilnya bisa lebih besar maupun lebih kecil dari Q, maka hubungan P dan Q tidak dapat ditentukan secara tunggal.',
        },
      },
    ],
  },

  // ======================== SLIDE 13 — SOAL 17 (SPLTV + TABEL P vs Q) ========================
  {
    id: 'slide-13',
    slideNumber: 13,
    questionNumbers: [17],
    isSharedStimulus: false,
    title: 'Soal 17',
    topic: 'SPLTV & Perbandingan Kuantitas',
    stimulusTypeLabel: 'SPLTV + Tabel Perbandingan P dan Q',
    stimulusVisual: 'spltv-pq-q17',
    ttsStimulusText:
      'Soal nomor 17, sistem persamaan linear tiga variabel dan perbandingan kuantitas P dan Q.',
    questions: [
      {
        id: 17,
        groupId: 'slide-13',
        type: 'pq-comparison',
        topic: 'SPLTV & Perbandingan Kuantitas',
        difficultyLabel: 'Sulit',
        irt: { a: 1.3, b: 0.9, c: 0.25 },
        mathBlock: 'spltv-pq-q17',
        prompt:
          'Mempunyai solusi x = p, y = q, dan z = r.\nBerdasarkan informasi yang diberikan, manakah hubungan kuantitas P dan Q berikut yang benar?',
        pqTable: {
          pContent: 'p − 6q + 3r',
          qContent: '5',
        },
        options: PQ_OPTIONS,
        correctAnswer: 'C',
        ttsQuestionText:
          'Sistem persamaan linear tiga variabel x kurang 3 y tambah 2 z sama dengan 14, 3 y kurang z sama dengan 9, dan x tambah 6 y kurang 5 z sama dengan 29 mempunyai solusi p, q, dan r. Bandingkan kuantitas P sama dengan p dikurang 6 q ditambah 3 r dengan Q sama dengan 5.',
        explanation: {
          correctAnswerDisplay: 'C. P = Q',
          basicConcept:
            'Kombinasi linear persamaan pada SPLTV serta metode eliminasi-substitusi.',
          stimulusKeyInfo: [
            '(1) x − 3y + 2z = 14',
            '(2) 3y − z = 9',
            '(3) x + 6y − 5z = 29',
          ],
          formalSteps: [
            'Eliminasi x dari (3) − (1): (x + 6y − 5z) − (x − 3y + 2z) = 29 − 14 ⇒ 9y − 7z = 15 (persamaan 4).',
            'Kalikan persamaan (2) dengan 3: 9y − 3z = 27 (persamaan 5).',
            'Eliminasi y dari (5) − (4): 4z = 12 ⇒ z = 3 (r = 3).',
            'Substitusi z = 3 ke (2): 3y − 3 = 9 ⇒ 3y = 12 ⇒ y = 4 (q = 4).',
            'Substitusi y = 4, z = 3 ke (1): x − 12 + 6 = 14 ⇒ x = 20 (p = 20).',
            'Hitung P = p − 6q + 3r = 20 − 6(4) + 3(3) = 20 − 24 + 9 = 5.',
            'Karena P = 5 dan Q = 5, maka P = Q.',
          ],
          quickTrickTitle: 'Trik Gacor 3 Detik: Kurangkan Persamaan (1) − (2)',
          quickTrickSteps: [
            'Lihat bentuk yang diminta: p − 6q + 3r.',
            'Kurangkan langsung (1) dengan (2): (x − 3y + 2z) − (3y − z) = x − 6y + 3z!',
            'Ruas kanan langsung: 14 − 9 = 5! Tidak perlu mencari x, y, dan z satu per satu.',
          ],
          trapAnalysis: [
            'Menghitung x, y, z satu per satu memakan waktu lama dan rawan salah hitung tanda minus di tengah eliminasi.',
            'Selalu cek apakah target soal merupakan kombinasi langsung (jumlah/selisih) dua persamaan yang diketahui.',
          ],
          ttsSummary:
            'Jawaban benar adalah C, P sama dengan Q. Cara cepat gacornya tidak perlu mencari x, y, dan z satu per satu. Cukup kurangkan persamaan pertama dengan persamaan kedua: x kurang 3 y tambah 2 z dikurang 3 y kurang z langsung menghasilkan x kurang 6 y tambah 3 z. Ruas kanannya 14 dikurang 9 sama dengan 5. Karena P sama dengan 5 dan Q sama dengan 5, maka P sama dengan Q.',
        },
      },
    ],
  },

  // ======================== SLIDE 14 — SOAL 18 (ISIAN SINGKAT) ========================
  {
    id: 'slide-14',
    slideNumber: 14,
    questionNumbers: [18],
    isSharedStimulus: false,
    title: 'Soal 18',
    topic: 'Statistika (Mean & Median)',
    stimulusTypeLabel: 'Isian Singkat (Bilangan Cacah)',
    stimulusVisual: 'none',
    ttsStimulusText: 'Soal nomor 18, soal isian singkat statistika rata-rata dan median.',
    questions: [
      {
        id: 18,
        groupId: 'slide-14',
        type: 'short-answer',
        topic: 'Statistika (Mean & Median)',
        difficultyLabel: 'Sedang',
        irt: { a: 1.2, b: 0.6, c: 0.0 },
        prompt:
          'Enam bilangan bulat positif, yaitu 4, 9, 5, 8, 3, dan k memiliki rata-rata 6⅚. Jika median dari enam bilangan tersebut ditambah rata-ratanya sama dengan N/3, maka nilai N sama dengan ...',
        shortAnswerHint: 'Isi dengan bilangan cacah saja (contoh: 12)',
        correctAnswer: '40',
        ttsQuestionText:
          'Enam bilangan bulat positif, yaitu 4, 9, 5, 8, 3, dan k memiliki rata-rata 6 lima per 6. Jika median dari enam bilangan tersebut ditambah rata-ratanya sama dengan N per 3, maka nilai N sama dengan titik-titik. Isi dengan bilangan cacah.',
        explanation: {
          correctAnswerDisplay: '40',
          basicConcept:
            'Rata-rata (mean) = jumlah data / banyak data, dan median untuk jumlah data genap (n = 6) adalah rata-rata data ke-3 dan ke-4 setelah diurutkan.',
          stimulusKeyInfo: [
            'Ada 6 bilangan: 4, 9, 5, 8, 3, dan k.',
            'Rata-rata = 6⅚ = 41/6.',
            'Persamaan target: Median + Rata-rata = N/3.',
          ],
          formalSteps: [
            'Cari jumlah seluruh 6 bilangan: 6 × (41/6) = 41.',
            'Jumlah 5 bilangan yang diketahui: 4 + 9 + 5 + 8 + 3 = 29.',
            'Tentukan nilai k: k = 41 − 29 = 12 (positif bulat, memenuhi syarat).',
            'Urutkan keenam bilangan dari terkecil ke terbesar: 3, 4, 5, 8, 9, 12.',
            'Hitung median (rata-rata data ke-3 dan ke-4): (5 + 8)/2 = 13/2.',
            'Jumlahkan median dan rata-rata: 13/2 + 41/6 = 39/6 + 41/6 = 80/6 = 40/3.',
            'Dari N/3 = 40/3, diperoleh N = 40.',
          ],
          quickTrickTitle: 'Trik Kalikan 3 Langsung di Akhir',
          quickTrickSteps: [
            'Total = 6 × 6 + 5 = 41 ⇒ k = 41 − 29 = 12.',
            'Data urut: 3, 4, [5, 8], 9, 12 ⇒ Median = 6,5.',
            'Target N = 3 × (Median + Mean) = 3 × 6,5 + 3 × (41/6) = 19,5 + 20,5 = 40!',
          ],
          trapAnalysis: [
            'Jangan lupa mengurutkan data setelah k ditemukan sebelum mengambil median.',
            'Jika salah menyederhanakan 80/6 lupa dibagi 2, bisa terjebak menulis 80 alih-alih 40.',
          ],
          ttsSummary:
            'Jawaban benar adalah 40. Jumlah keenam bilangan adalah 6 dikali 41 per 6 sama dengan 41. Karena jumlah lima bilangan yang ada adalah 29, maka k sama dengan 12. Urutkan data menjadi 3, 4, 5, 8, 9, 12. Mediannya adalah 5 tambah 8 dibagi 2 sama dengan 13 per 2. Tambahkan dengan rata-rata 41 per 6: 39 per 6 ditambah 41 per 6 sama dengan 80 per 6 atau 40 per 3. Jadi nilai N sama dengan 40.',
        },
      },
    ],
  },

  // ======================== SLIDE 15 — SOAL 19 (KECUKUPAN DATA) ========================
  {
    id: 'slide-15',
    slideNumber: 15,
    questionNumbers: [19],
    isSharedStimulus: false,
    title: 'Soal 19',
    topic: 'Barisan & Deret Aritmetika',
    stimulusTypeLabel: 'Kecukupan Data Pernyataan (1) & (2)',
    stimulusVisual: 'none',
    ttsStimulusText: 'Soal nomor 19, kecukupan data barisan aritmetika.',
    questions: [
      {
        id: 19,
        groupId: 'slide-15',
        type: 'data-sufficiency',
        topic: 'Barisan & Deret Aritmetika',
        difficultyLabel: 'HOTS',
        irt: { a: 1.45, b: 1.4, c: 0.2 },
        prompt:
          'Barisan aritmetika u₁, u₂, u₃, ... memiliki beda −4.\nApakah u₁ + u₂ + u₃ + ⋯ + u₁₄₅ > 145?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.',
        statements: ['u₁₅ < 0', 'u₁₅ > −8'],
        options: DATA_SUFFICIENCY_OPTIONS,
        correctAnswer: 'A',
        ttsQuestionText:
          'Barisan aritmetika u 1, u 2, u 3 dan seterusnya memiliki beda negatif 4. Apakah jumlah u 1 sampai u 145 lebih dari 145? Pernyataan 1: u 15 kurang dari 0. Pernyataan 2: u 15 lebih dari negatif 8.',
        explanation: {
          correctAnswerDisplay:
            'A. Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
          basicConcept:
            'Jumlah n suku ganjil barisan aritmetika sama dengan n dikali suku tengahnya. Di Kecukupan Data, jawaban "PASTI TIDAK" tetap berarti CUKUP.',
          stimulusKeyInfo: [
            'Barisan aritmetika dengan beda b = −4 (barisan selalu menurun).',
            'Banyak suku n = 145 (ganjil).',
            'Suku tengah dari u₁..u₁₄₅ adalah u_(146/2) = u₇₃.',
          ],
          formalSteps: [
            'Gunakan sifat suku tengah: u₁ + u₂ + ⋯ + u₁₄₅ = 145 × u₇₃.',
            'Sederhanakan pertanyaan dengan membagi kedua ruas oleh 145: Apakah u₇₃ > 1?',
            'Hubungkan u₇₃ dengan u₁₅ menggunakan beda b = −4: u₇₃ = u₁₅ + (73 − 15)(−4) = u₁₅ − 232.',
            'Uji Pernyataan (1): u₁₅ < 0 ⇒ u₇₃ = u₁₅ − 232 < −232. Pasti u₇₃ tidak lebih dari 1 (jawaban: PASTI TIDAK) → (1) SAJA CUKUP.',
            'Uji Pernyataan (2): u₁₅ > −8 ⇒ u₇₃ = u₁₅ − 232 > −240. Jika u₁₅ = 0 → u₇₃ = −232 (TIDAK); jika u₁₅ = 300 → u₇₃ = 68 > 1 (YA). Jawaban tidak konsisten → (2) SAJA TIDAK CUKUP.',
          ],
          quickTrickTitle: 'Trik Suku Tengah + Beda Negatif',
          quickTrickSteps: [
            'Jumlah 145 suku > 145 sama artinya dengan suku tengah u₇₃ > 1.',
            'Karena beda negatif (−4), barisan terus turun! Jika u₁₅ sudah negatif (< 0), semua suku setelahnya (termasuk u₇₃) makin negatif → PASTI TIDAK → (1) CUKUP!',
            'Sedangkan u₁₅ > −8 tidak punya batas atas (bisa 0, bisa sejuta) → (2) TIDAK CUKUP. Jawab A!',
          ],
          trapAnalysis: [
            'Jebakan terbesar Kecukupan Data: banyak siswa mengira pernyataan (1) tidak cukup karena jawabannya "TIDAK" (u₇₃ < 1). Justru selama jawabannya pasti (selalu Ya atau selalu Tidak), pernyataan itu CUKUP!',
          ],
          ttsSummary:
            'Jawaban benar adalah A, pernyataan 1 saja cukup, tetapi pernyataan 2 saja tidak cukup. Jumlah 145 suku aritmetika sama dengan 145 kali suku tengahnya yaitu u 73. Jadi pertanyaan setara dengan apakah u 73 lebih dari 1. Karena bedanya negatif 4, barisan selalu turun. Dari pernyataan 1, u 15 kurang dari 0 sehingga u 73 pasti jauh di bawah 0, jawabannya pasti tidak, artinya cukup. Dari pernyataan 2, u 15 lebih dari negatif 8 tidak punya batas atas, sehingga jawabannya bisa ya dan bisa tidak, artinya tidak cukup.',
        },
      },
    ],
  },

  // ======================== SLIDE 16 — SOAL 20 (KECUKUPAN DATA) ========================
  {
    id: 'slide-16',
    slideNumber: 16,
    questionNumbers: [20],
    isSharedStimulus: false,
    title: 'Soal 20',
    topic: 'Fungsi Kuadrat & Diskriminan',
    stimulusTypeLabel: 'Kecukupan Data Pernyataan (1) & (2)',
    stimulusVisual: 'none',
    ttsStimulusText: 'Soal nomor 20, kecukupan data perpotongan fungsi kuadrat dan fungsi linear.',
    questions: [
      {
        id: 20,
        groupId: 'slide-16',
        type: 'data-sufficiency',
        topic: 'Fungsi Kuadrat & Diskriminan',
        difficultyLabel: 'HOTS',
        irt: { a: 1.4, b: 1.25, c: 0.2 },
        prompt:
          'Fungsi f dan g dengan variabel real didefinisikan sebagai berikut:\nf(x) = (x − 2)² + p  dan  g(x) = 4x + q\nuntuk bilangan bulat p dan q tertentu.\nApakah terdapat bilangan real c sehingga f(c) = g(c)?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.',
        statements: ['p ≥ 2 dan q ≤ −6', 'p < 4 dan q > −8'],
        options: DATA_SUFFICIENCY_OPTIONS,
        correctAnswer: 'B',
        ttsQuestionText:
          'Fungsi f x sama dengan x kurang 2 kuadrat tambah p, dan g x sama dengan 4 x tambah q, untuk bilangan bulat p dan q tertentu. Apakah terdapat bilangan real c sehingga f c sama dengan g c? Pernyataan 1: p lebih dari atau sama dengan 2 dan q kurang dari atau sama dengan negatif 6. Pernyataan 2: p kurang dari 4 dan q lebih dari negatif 8.',
        explanation: {
          correctAnswerDisplay:
            'B. Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
          basicConcept:
            'Dua grafik f(x) dan g(x) berpotongan di minimal satu titik real jika dan hanya jika diskriminan persamaan f(x) − g(x) = 0 memenuhi D ≥ 0.',
          stimulusKeyInfo: [
            'f(x) = (x − 2)² + p = x² − 4x + 4 + p.',
            'g(x) = 4x + q.',
            'Ditanya: apakah ada c ∈ ℝ dengan f(c) = g(c)?',
          ],
          formalSteps: [
            'Samakan kedua fungsi: x² − 4x + 4 + p = 4x + q ⇒ x² − 8x + (4 + p − q) = 0.',
            'Syarat ada akar real c adalah diskriminan D ≥ 0:',
            'D = (−8)² − 4(1)(4 + p − q) ≥ 0 ⇒ 64 − 16 − 4(p − q) ≥ 0 ⇒ 48 ≥ 4(p − q) ⇒ p − q ≤ 12.',
            'Uji Pernyataan (1): p ≥ 2 dan q ≤ −6 ⇒ −q ≥ 6, maka p − q ≥ 8. Jika p = 2, q = −6 maka p − q = 8 ≤ 12 (YA). Jika p = 10, q = −6 maka p − q = 16 > 12 (TIDAK). Tidak konsisten → (1) SAJA TIDAK CUKUP.',
            'Uji Pernyataan (2): p < 4 dan q > −8 ⇒ −q < 8, maka jumlahkan keduanya: p − q < 4 + 8 = 12. Karena selalu p − q < 12, pasti memenuhi p − q ≤ 12 (PASTI YA) → (2) SAJA CUKUP.',
          ],
          quickTrickTitle: 'Trik Gabung Pertidaksamaan p − q ≤ 12',
          quickTrickSteps: [
            'Ubah f(x) = g(x) ke bentuk kuadrat: x² − 8x + (4 + p − q) = 0.',
            'Syarat D ≥ 0 langsung jadi p − q ≤ 12.',
            'Lihat pernyataan (2): batas maksimal p = 4 dan batas minimal q = −8 → selisihnya 4 − (−8) = 12! Karena tandanya ketat (< dan >), pasti p − q < 12 → CUKUP!',
            'Lihat pernyataan (1): p bisa sebesar mungkin dan q sekecil mungkin → selisih p − q bisa tembus 100 > 12 → TIDAK CUKUP. Jawab B!',
          ],
          trapAnalysis: [
            'Hati-hati menyimpulkan p − q dari pertidaksamaan: arah q harus dibalik terlebih dahulu (−q) sebelum dijumlahkan dengan p!',
            'Perhatikan bahwa posisi syarat cukup sengaja ada di pernyataan (2), jadi jangan buru-buru memilih A.',
          ],
          ttsSummary:
            'Jawaban benar adalah B, pernyataan 2 saja cukup, tetapi pernyataan 1 saja tidak cukup. Dengan menyamakan f x dan g x, diperoleh persamaan kuadrat x kuadrat kurang 8 x ditambah 4 tambah p kurang q sama dengan 0. Syarat ada solusi real adalah diskriminan lebih dari atau sama dengan 0, yang disederhanakan menjadi p kurang q kurang dari atau sama dengan 12. Pada pernyataan 2, p kurang dari 4 dan q lebih dari negatif 8 selalu menghasilkan p kurang q kurang dari 12, jadi pasti ada solusi real. Pada pernyataan 1, p bisa sangat besar sehingga p kurang q bisa melebihi 12 maupun di bawah 12, jadi tidak cukup.',
        },
      },
    ],
  },
];

/** Flat ordered list of all 20 questions (Q1..Q20) */
export const ALL_QUESTIONS: QuestionItem[] = SLIDE_GROUPS.flatMap(
  (g) => g.questions
);

/** Map question id (1..20) to slide index (0..15) */
export const QUESTION_TO_SLIDE_INDEX: Record<number, number> = (() => {
  const map: Record<number, number> = {};
  SLIDE_GROUPS.forEach((group, slideIdx) => {
    group.questionNumbers.forEach((qNum) => {
      map[qNum] = slideIdx;
    });
  });
  return map;
})();
