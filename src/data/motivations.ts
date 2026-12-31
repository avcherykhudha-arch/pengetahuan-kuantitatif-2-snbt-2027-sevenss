/**
 * Unique, witty, smart motivational quotes for Header and Footer on every slide.
 * No repeats across the Cover, all 16 exam slides, and Results screen.
 */
export interface SlideMotivation {
  header: string;
  footer: string;
}

export const COVER_MOTIVATION: SlideMotivation = {
  header:
    'Jangan takut melihat angka besar, yang penting jangan besar pasak daripada tiang.',
  footer:
    'PTN impian tidak akan datang mengetuk pintu rumahmu—ayo mulai ketuk soalnya sekarang.',
};

export const RESULTS_MOTIVATION: SlideMotivation = {
  header:
    'Skor hari ini adalah peta jalan, bukan vonis akhir perjalanan menuju kampus impian.',
  footer:
    'Orang yang rajin mengevaluasi salahnya hari ini adalah calon mahasiswa baru yang tersenyum tahun depan.',
};

export const SLIDE_MOTIVATIONS: SlideMotivation[] = [
  // Slide 1 (Soal 1)
  {
    header: 'Akar boleh berlipat, tapi jangan sampai pikiran ikut terikat.',
    footer:
      'Pemanasan ringan dulu: satu poin aman lebih berharga daripada sejuta penyesalan.',
  },
  // Slide 2 (Soal 2)
  {
    header:
      'Parabola saja punya titik puncak, masa semangat belajarmu turun di tengah jalan?',
    footer:
      'Hati-hati tanda minus! Satu minus terlewat bisa memindahkanmu ke opsi jebakan.',
  },
  // Slide 3 (Soal 3)
  {
    header:
      'Urutkan angka dengan sabar, sama seperti mengurutkan prioritas hidup menuju SNBT 2027.',
    footer:
      'Kalau soal terasa sulit, ingat biaya kuliah jalur mandiri juga tidak kalah menantang.',
  },
  // Slide 4 (Soal 4)
  {
    header:
      'Jangan hanya menghitung segitiga cinta—hitung semua segitiga di bidang ini dengan teliti.',
    footer:
      'Mata jeli mengalahkan tergesa-gesa: sistem pencacahan rapi bikin nol segitiga terlewat.',
  },
  // Slide 5 (Soal 5)
  {
    header:
      'Fungsi boleh bercabang tiga, tapi fokusmu hari ini cukup satu: tembus PTN favorit.',
    footer:
      'Kerjakan dari dalam kurung keluar, seperti menyelesaikan masalah hidup satu per satu.',
  },
  // Slide 6 (Kelompok Soal 6-8)
  {
    header:
      'Dua grafik bisa berpotongan dengan anggun, asal bukan mimpimu yang terpotong rasa malas.',
    footer:
      'Tiga soal satu stimulus: kuasai garis lurusnya sekali, panen tiga poin berturut-turut.',
  },
  // Slide 7 (Kelompok Soal 9-11)
  {
    header:
      'Prisma segitiga punya tinggi pasti—cita-citamu juga harus punya target yang terukur.',
    footer:
      'Cek koordinat baik-baik: jarak tegak lurus tidak selalu sama dengan panjang sisi miring.',
  },
  // Slide 8 (Soal 12)
  {
    header:
      'Cari faktor persekutuan dengan cerdas, bukan malah cari alasan untuk menunda belajar.',
    footer:
      'Hitung FPB-nya dulu, sisanya langsung gugur tanpa drama perkalian raksasa.',
  },
  // Slide 9 (Soal 13)
  {
    header:
      'Pertidaksamaan itu tegas: tanda kurang dari tidak pernah memberi ruang untuk si batas tepi.',
    footer:
      'Waktu berjalan seperti mantan—tidak pernah bisa diajak kembali. Baca kata TIDAK MUNGKIN!',
  },
  // Slide 10 (Soal 14)
  {
    header:
      'Rumus trigonometri boleh terlihat rumit, yang penting masa depanmu jangan ikut kusut.',
    footer:
      'Gambar segitiga siku-siku di kepala: sin, cos, dan tan langsung jinak dalam sekejap.',
  },
  // Slide 11 (Soal 15)
  {
    header:
      'Jangan membandingkan hidupmu dengan tetangga—bandingkan kuantitas P dan Q secara objektif.',
    footer:
      'Uji posisi titik ekstremnya! Matematika tidak pernah berbohong kalau batasnya jelas.',
  },
  // Slide 12 (Soal 16)
  {
    header:
      'Satu contoh penyangkal cukup meruntuhkan seribu asumsi—jangan berhenti di angka pertama.',
    footer:
      'Waspada jebakan bilangan ganjil besar: uji minimal sampai P berubah arah dibanding Q.',
  },
  // Slide 13 (Soal 17)
  {
    header:
      'Tiga variabel bukan alasan menyerah; terkadang jalan pintas lahir dari mengurangkan persamaan.',
    footer:
      'Kerja cerdas selalu mengalahkan kerja panik—intip bentuk yang ditanyakan sebelum eliminasi.',
  },
  // Slide 14 (Soal 18)
  {
    header:
      'Di soal isian singkat, tebakan beruntung sedang libur—saatnya ketelitian berbicara penuh.',
    footer:
      'Cek ulang penjumlahan dan urutan data sebelum memasukkan bilangan cacah akhir.',
  },
  // Slide 15 (Soal 19)
  {
    header:
      'Barisan aritmetika punya beda yang konsisten; tirulah konsistensinya saat berlatih tiap malam.',
    footer:
      'Ingat rahasia UTBK: jawaban "PASTI TIDAK" tetap berarti pernyataan tersebut CUKUP!',
  },
  // Slide 16 (Soal 20)
  {
    header:
      'Slide terakhir! Tunjukkan kalau staminamu masih penuh sampai garis finis try out.',
    footer:
      'Diskriminan adalah kunci: D ≥ 0 artinya solusi nyata ada, sama seperti peluangmu lolos PTN.',
  },
];
