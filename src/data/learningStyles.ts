import type { LearningStyle, StyleProfileContent } from '../types/quiz';

export interface LearningStyleTheme {
  label: string;
  accentHex: string;
  tintHex: string;
  borderHex: string;
  darkTextHex: string;
  textClass: string;
  bgTintClass: string;
  borderClass: string;
  barClass: string;
  badgeClass: string;
  promoBorderClass: string;
}

export const LEARNING_STYLE_THEMES: Record<LearningStyle, LearningStyleTheme> = {
  visual: {
    label: 'Visual',
    accentHex: '#1D4ED8',
    tintHex: '#F2F6FC',
    borderHex: '#BFDBFE',
    darkTextHex: '#1E40AF',
    textClass: 'text-[#1D4ED8]',
    bgTintClass: 'bg-[#F2F6FC]',
    borderClass: 'border-[#1D4ED8]/20',
    barClass: 'bg-[#1D4ED8]',
    badgeClass: 'bg-[#F2F6FC] text-[#1D4ED8] border border-[#1D4ED8]/20',
    promoBorderClass: 'border-l-[#1D4ED8]',
  },
  auditori: {
    label: 'Auditori',
    accentHex: '#B45309',
    tintHex: '#FBF7EE',
    borderHex: '#E5CFA0',
    darkTextHex: '#92400E',
    textClass: 'text-[#B45309]',
    bgTintClass: 'bg-[#FBF7EE]',
    borderClass: 'border-[#B45309]/25',
    barClass: 'bg-[#B45309]',
    badgeClass: 'bg-[#FBF7EE] text-[#92400E] border border-[#B45309]/25',
    promoBorderClass: 'border-l-[#B45309]',
  },
  kinestetik: {
    label: 'Kinestetik',
    accentHex: '#047857',
    tintHex: '#F0F9F5',
    borderHex: '#A7D7C5',
    darkTextHex: '#065F46',
    textClass: 'text-[#047857]',
    bgTintClass: 'bg-[#F0F9F5]',
    borderClass: 'border-[#047857]/25',
    barClass: 'bg-[#047857]',
    badgeClass: 'bg-[#F0F9F5] text-[#065F46] border border-[#047857]/25',
    promoBorderClass: 'border-l-[#047857]',
  },
};

export const LEARNING_STYLE_PROFILES: Record<LearningStyle, StyleProfileContent> = {
  visual: {
    style: 'visual',
    title: 'Pembelajar Visual',
    tagline: 'Cepat menangkap pola, alur, dan gambaran besar lewat mata.',
    summary:
      'Otakmu paling nyaman mengolah informasi yang tertata rapi dalam bentuk visual. Materi panjang yang tadinya terasa memusingkan akan jauh lebih cepat masuk begitu diubah menjadi diagram, peta konsep, atau catatan yang punya struktur warna yang jelas.',
    strengths: [
      'Mudah melihat hubungan sebab-akibat lewat bagan atau skema.',
      'Punya ingatan spasial yang kuat terhadap letak poin penting di catatan.',
      'Rapi dalam menyusun kerangka tugas, slide presentasi, maupun rangkuman ujian.',
    ],
    tips: [
      'Ubah satu bab teks panjang menjadi mind map satu halaman atau tabel perbandingan sebelum dihafal.',
      'Gunakan sistem kode warna yang konsisten (misal: biru untuk definisi, kuning untuk rumus, merah untuk pengecualian).',
      'Saat menonton video pembelajaran, buat sketsa alur sederhana di kertas daripada sekadar menyalin kalimat persis.',
      'Rapikan area belajar dan kurangi gangguan visual di meja agar fokusmu tidak cepat terpecah.',
    ],
    avoidPitfalls: [
      'Membaca ulang satu halaman penuh teks polos tanpa memecahnya menjadi poin atau diagram.',
      'Menyorot hampir seluruh kalimat dengan stabilo sehingga poin inti justru hilang.',
      'Menghabiskan waktu terlalu lama menghias catatan tapi lupa menguji pemahaman.',
    ],
    recommendedTools: [
      {
        name: 'Excalidraw / Whimsical',
        usage: 'Menggambar diagram alur dan mind map cepat saat merangkum bab besar.',
      },
      {
        name: 'Notion / Cornell Notes',
        usage: 'Menyusun rangkuman visual dua kolom yang mudah dipindai menjelang ujian.',
      },
      {
        name: 'Anki (Flashcard Bergambar)',
        usage: 'Mengingat rumus atau istilah memakai gambar skema dan kode warna.',
      },
    ],
    promoOffer: {
      badge: 'Rekomendasi Panduan Gratis',
      title: 'Template Mind-Map & Catatan Visual',
      description:
        'Dapatkan kerangka catatan rapi siap pakai (Notion & PDF cetak) untuk meringkas bab ujian tebal menjadi satu lembar yang gampang diingat.',
      ctaLabel: 'Ambil Template Gratis',
      previewPoints: [
        'Template mind-map satu halaman siap cetak (PDF ukuran A4 & tablet).',
        'Panduan kode warna 3 kategori agar catatan rapi tanpa makan waktu.',
        'Contoh rangkuman bab mata pelajaran & kuliah untuk langsung ditiru.',
      ],
    },
  },
  auditori: {
    style: 'auditori',
    title: 'Pembelajar Auditori',
    tagline: 'Paling tajam memahami materi lewat penjelasan, ritme, dan diskusi.',
    summary:
      'Kamu menyerap konsep baru paling efektif saat mendengarnya dijelaskan secara runtut atau saat kamu mengucapkannya kembali dengan bahasamu sendiri. Obrolan belajar, tanya jawab singkat, dan analogi lisan seringkali membantumu paham lebih cepat daripada diam membaca.',
    strengths: [
      'Cepat menangkap inti penjelasan guru, dosen, atau video pembahasan.',
      'Jago menyusun analogi dan menceritakan ulang konsep rumit dengan sederhana.',
      'Peka terhadap penekanan poin penting dalam diskusi kelompok maupun presentasi.',
    ],
    tips: [
      'Terapkan teknik Feynman: jelaskan ulang materi yang baru dipelajari dengan suara terdengar seolah mengajari teman.',
      'Rekam rangkuman 2–3 menit di voice note HP, lalu putar ulang saat di perjalanan atau sebelum tidur.',
      'Jadwalkan sesi belajar bareng singkat (15–20 menit) khusus untuk saling melempar pertanyaan dan berdiskusi.',
      'Pilih suasana belajar yang tenang atau gunakan instrumental tanpa lirik agar kata-kata materi tidak tertimpa.',
    ],
    avoidPitfalls: [
      'Belajar sambil memutar lagu berlirik keras yang berebut fokus bahasa di otak.',
      'Hanya diam membaca dalam hati berjam-jam tanpa pernah mengulang materi secara lisan.',
      'Mengandalkan rekaman penuh 90 menit tanpa meringkas ulang poin pentingnya jadi klip pendek.',
    ],
    recommendedTools: [
      {
        name: 'Voice Recorder / Voice Note',
        usage: 'Merekam ringkasan 2–3 menit memakai bahasamu sendiri untuk diputar ulang.',
      },
      {
        name: 'Teknik Feynman Berpasangan',
        usage: 'Bergantian menjelaskan satu konsep ke teman sampai keduanya benar-benar paham.',
      },
      {
        name: 'Lo-fi Instrumental / Brown Noise',
        usage: 'Menjaga fokus telinga tanpa gangguan lirik saat membaca materi padat.',
      },
    ],
    promoOffer: {
      badge: 'Rekomendasi Panduan Gratis',
      title: 'Panduan Teknik Feynman & Audio Review',
      description:
        'Kumpulan langkah praktis mengubah catatan kelas menjadi skrip penjelasan singkat dan sesi review suara 5 menit menjelang ujian.',
      ctaLabel: 'Lihat Panduan Gratis',
      previewPoints: [
        'Struktur skrip Feynman 3 menit untuk menguji pemahaman tanpa hafalan kaku.',
        'Checklist membuat voice note ringkas yang enak didengar ulang.',
        'Format sesi tanya-jawab belajar bareng 20 menit agar tidak melebar jadi ngobrol.',
      ],
    },
  },
  kinestetik: {
    style: 'kinestetik',
    title: 'Pembelajar Kinestetik',
    tagline: 'Belajar paling nempel saat langsung mencoba, bergerak, dan praktik.',
    summary:
      'Kamu bukan tipe yang betah cuma duduk diam menatap halaman teks berjam-jam. Pemahamanmu justru terkunci kuat ketika tanganmu aktif menulis, mencoba contoh kasus nyata, atau memecahkan latihan soal secara langsung dari awal sampai ketemu polanya.',
    strengths: [
      'Cepat menguasai keterampilan praktis, simulasi, dan proyek nyata.',
      'Berani mencoba lebih dulu sehingga cepat menemukan letak kesalahan dan memperbaikinya.',
      'Punya stamina belajar bagus selama aktivitasnya bervariasi dan melibatkan interaksi aktif.',
    ],
    tips: [
      'Balik urutannya: kerjakan 2–3 soal latihan atau contoh kasus dulu, baru baca teorinya saat menemui bagian yang mentok.',
      'Gunakan pola Pomodoro aktif: 25 menit fokus penuh, lalu 5 menit jeda berdiri, peregangan, atau berjalan kecil.',
      'Tulis ulang rumus dan poin inti dengan tangan di kertas coretan daripada hanya menyorot stabilo di layar.',
      'Gunakan flashcard fisik yang bisa dibolak-balik atau ajak dirimu membuat simulasi mini dari materi yang sedang dipelajari.',
    ],
    avoidPitfalls: [
      'Memaksakan duduk diam 2 jam penuh tanpa jeda gerak atau pergantian aktivitas.',
      'Hanya menonton video pembahasan atau membaca contoh soal tanpa ikut mengerjakannya.',
      'Menunda latihan soal sampai seluruh bab selesai dibaca 100%.',
    ],
    recommendedTools: [
      {
        name: 'Timer Pomodoro Aktif (25/5)',
        usage: 'Membagi sesi belajar singkat dengan jeda peregangan atau jalan kecil 5 menit.',
      },
      {
        name: 'Flashcard Fisik / Kertas Coretan',
        usage: 'Melibatkan gerak tangan langsung untuk memperkuat memori aktif saat mengulang rumus.',
      },
      {
        name: 'Simulasi & Bank Soal Bertahap',
        usage: 'Langsung mempraktikkan kasus dari level mudah ke menantang sebelum ujian.',
      },
    ],
    promoOffer: {
      badge: 'Rekomendasi Panduan Gratis',
      title: 'Checklist Belajar Berbasis Praktik & Pomodoro Aktif',
      description:
        'Panduan menyusun sesi belajar 25 menit yang penuh aksi—lengkap dengan daftar aktivitas jeda agar fokus tetap tajam tanpa rasa bosan.',
      ctaLabel: 'Coba Checklist Gratis',
      previewPoints: [
        'Alur belajar "Soal Dulu, Teori Kemudian" agar materi cepat terasa relevan.',
        'Daftar 10 ide jeda 5 menit tanpa layar supaya energi tetap terjaga.',
        'Template pelacak latihan soal harian untuk persiapan UTS, UAS, maupun UTBK.',
      ],
    },
  },
};

export type CombinationPairKey = `${LearningStyle}_${LearningStyle}`;

export const COMBINATION_INSIGHTS: Partial<
  Record<CombinationPairKey, { headline: string; advice: string }>
> = {
  visual_auditori: {
    headline: 'Strategi Kombinasi Visual + Auditori',
    advice:
      'Buat mind map atau ringkasan warna satu halaman dulu, lalu jelaskan alur diagram itu dengan suara lantang seolah sedang presentasi di depan teman.',
  },
  visual_kinestetik: {
    headline: 'Strategi Kombinasi Visual + Kinestetik',
    advice:
      'Coret skema, tabel, atau langkah penyelesaian soal langsung dengan tangan di kertas—gabungan gambar rapi dan aktivitas menulis bikin memori dua kali lebih kuat.',
  },
  auditori_visual: {
    headline: 'Strategi Kombinasi Auditori + Visual',
    advice:
      'Saat menonton video atau diskusi materi, dengarkan alur besarnya sambil mencatat poin kunci berbentuk bagan singkat agar mudah diulang tanpa memutar ulang penuh.',
  },
  auditori_kinestetik: {
    headline: 'Strategi Kombinasi Auditori + Kinestetik',
    advice:
      'Coba kerjakan soal atau proyek sambil menjelaskan langkahmu pelan-pelan dengan suara terdengar; kamu juga cocok belajar sambil berjalan kecil dengan voice note.',
  },
  kinestetik_visual: {
    headline: 'Strategi Kombinasi Kinestetik + Visual',
    advice:
      'Langsung mulai dari contoh soal atau simulasi nyata, lalu gambar ulang pola solusi yang berhasil kamu temukan menjadi cheat-sheet visual satu lembar.',
  },
  kinestetik_auditori: {
    headline: 'Strategi Kombinasi Kinestetik + Auditori',
    advice:
      'Ajak teman mengerjakan soal bareng secara aktif lalu bahas alasan di balik setiap jawaban secara lisan—cara ini menjaga energimu sekaligus mengunci pemahaman.',
  },
};
