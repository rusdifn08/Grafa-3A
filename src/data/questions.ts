import type { QuizQuestion } from '../types/quiz';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    contextTag: 'Di Kelas',
    question:
      'Saat dosen atau guru menjelaskan materi baru yang cukup rumit, cara paling cepat agar kamu paham adalah...',
    options: [
      {
        id: 'q1-a',
        label: 'Melihat diagram, slide yang rapi, atau mencatat ulang pakai warna/stabilo.',
        style: 'visual',
      },
      {
        id: 'q1-b',
        label: 'Fokus mendengarkan penjelasan suaranya atau berdiskusi singkat dengan teman.',
        style: 'auditori',
      },
      {
        id: 'q1-c',
        label: 'Langsung mencoba contoh soal atau mempraktikkannya sendiri di buku/laptop.',
        style: 'kinestetik',
      },
    ],
  },
  {
    id: 2,
    contextTag: 'Menjelang Ujian',
    question: 'Ketika harus menghafal istilah atau rumus menjelang ujian, kebiasaanmu biasanya...',
    options: [
      {
        id: 'q2-a',
        label: 'Membacanya pelan dengan suara terdengar atau membuat singkatan yang enak diucapkan.',
        style: 'auditori',
      },
      {
        id: 'q2-b',
        label:
          'Menulis ulang berkali-kali di kertas coretan sambil berjalan kecil atau menggerakkan tangan.',
        style: 'kinestetik',
      },
      {
        id: 'q2-c',
        label: 'Membuat mind map, tabel ringkasan, atau mengingat posisi teksnya di halaman catatan.',
        style: 'visual',
      },
    ],
  },
  {
    id: 3,
    contextTag: 'Belajar Aplikasi Baru',
    question:
      'Kalau kamu diminta mempelajari fitur software atau aplikasi baru untuk tugas, langkah pertamamu adalah...',
    options: [
      {
        id: 'q3-a',
        label: 'Langsung klik-klik menunya dan coba-coba sendiri sampai ketemu alurnya.',
        style: 'kinestetik',
      },
      {
        id: 'q3-b',
        label:
          'Mencari tutorial bergambar, screenshot langkah-langkah, atau menonton video dengan fokus ke layarnya.',
        style: 'visual',
      },
      {
        id: 'q3-c',
        label:
          'Meminta teman menjelaskan cara pakainya secara lisan atau mendengarkan penjelasan tutor di video.',
        style: 'auditori',
      },
    ],
  },
  {
    id: 4,
    contextTag: 'Suasana Belajar',
    question: 'Suasana belajar yang paling gampang bikin fokusmu buyar adalah...',
    options: [
      {
        id: 'q4-a',
        label: 'Suara bising, orang mengobrol di sebelah, atau musik berlirik keras.',
        style: 'auditori',
      },
      {
        id: 'q4-b',
        label:
          'Meja belajar yang berantakan, pencahayaan redup, atau tampilan catatan yang penuh teks tanpa jarak.',
        style: 'visual',
      },
      {
        id: 'q4-c',
        label: 'Harus duduk diam terlalu lama di satu posisi tanpa jeda atau aktivitas tangan.',
        style: 'kinestetik',
      },
    ],
  },
  {
    id: 5,
    contextTag: 'Tugas Kelompok',
    question:
      'Saat kamu menjelaskan ulang materi tugas kelompok ke teman yang belum paham, kamu cenderung...',
    options: [
      {
        id: 'q5-a',
        label: 'Menggambar skema, alur, atau menunjuk poin penting di layar/kertas.',
        style: 'visual',
      },
      {
        id: 'q5-b',
        label:
          'Memperagakan contoh kasus nyata atau langsung mengajak teman mencoba mengerjakan satu soal bersama.',
        style: 'kinestetik',
      },
      {
        id: 'q5-c',
        label: 'Menjelaskannya secara runtut lewat obrolan dengan analogi yang gampang dicerna telinga.',
        style: 'auditori',
      },
    ],
  },
  {
    id: 6,
    contextTag: 'Retensi Ingatan',
    question:
      'Dari pengalamanmu selama ini, hal apa yang paling lama menempel di ingatan setelah kelas selesai?',
    options: [
      {
        id: 'q6-a',
        label: 'Praktikum, simulasi, atau tugas proyek yang kamu kerjakan langsung.',
        style: 'kinestetik',
      },
      {
        id: 'q6-b',
        label: 'Kalimat penjelasan, penekanan nada bicara pengajar, atau hasil tanya jawab di kelas.',
        style: 'auditori',
      },
      {
        id: 'q6-c',
        label: 'Grafik, ilustrasi, warna slide, atau coretan papan tulis yang sempat kamu lihat.',
        style: 'visual',
      },
    ],
  },
  {
    id: 7,
    contextTag: 'Makalah & Presentasi',
    question: 'Saat mendapat tugas makalah atau presentasi besar, cara terbaikmu memulai adalah...',
    options: [
      {
        id: 'q7-a',
        label: 'Menyusun kerangka visual (outline terstruktur) dan mengumpulkan referensi visual/data dulu.',
        style: 'visual',
      },
      {
        id: 'q7-b',
        label: 'Curah pendapat (brainstorming) lewat ngobrol dengan teman atau merekam ide lewat voice note.',
        style: 'auditori',
      },
      {
        id: 'q7-c',
        label: 'Langsung membuat draf kasar atau contoh bagian intinya dulu, baru dirapikan sambil jalan.',
        style: 'kinestetik',
      },
    ],
  },
  {
    id: 8,
    contextTag: 'Belajar Mandiri',
    question:
      'Kalau sedang bosan saat belajar mandiri di kamar, hal kecil yang biasanya membantumu kembali fokus adalah...',
    options: [
      {
        id: 'q8-a',
        label: 'Memasang instrumen musik ringan atau membaca materi sambil menggumam pelan.',
        style: 'auditori',
      },
      {
        id: 'q8-b',
        label: 'Pindah posisi duduk, peregangan sebentar, atau memutar pulpen sambil mengerjakan latihan soal.',
        style: 'kinestetik',
      },
      {
        id: 'q8-c',
        label: 'Mengganti format bacaan jadi infografis, video ringkas, atau merapikan catatan dengan warna berbeda.',
        style: 'visual',
      },
    ],
  },
];

export const TOTAL_QUESTIONS = QUIZ_QUESTIONS.length;
export const TIE_BREAKER_PRIORITY = [1, 6, 2] as const;
