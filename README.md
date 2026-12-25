# BelajarPas — Kuis Gaya Belajar (Tugas 3A)

Aplikasi web mini interaktif untuk membantu siswa SMA dan mahasiswa mengenali kecenderungan gaya belajar mereka (**Visual**, **Auditori**, atau **Kinestetik**) melalui 8 pertanyaan skenario sehari-hari.

Dibangun sesuai dokumen **PRD & System Architecture — BelajarPas (Versi 1.0)** lalu ditingkatkan dengan fitur berbagi visual, personalisasi kombinasi gaya belajar, UX navigasi lanjutan, keamanan dependency, dan siap deploy ke Vercel / Cloudflare Pages.

## Tech Stack

- **UI:** React 19 + TypeScript (Vite 6)
- **Styling:** Tailwind CSS v4 (*Clean Editorial Education*)
- **Icons:** `lucide-react`
- **Testing:** Vitest 5 (unit test domain, state guard, formatter, dan tracking)
- **Deployment:** Vercel / Cloudflare Pages (`vercel.json` SPA rewrite & security headers disertakan)

## Fitur Utama & Peningkatan

- **Intro Screen + Smart Resume** — ringkasan nilai kuis (8 Soal, ~2 Menit, Gratis). Jika pengguna sempat refresh atau kembali di tengah kuis, progres ditampilkan dan tombol otomatis berubah menjadi **Lanjutkan Kuis**.
- **Kuis 8 Soal Interaktif** — progres bar akurat, **stepper navigasi nomor `1..8`** (bisa lompat ke soal yang sudah dijawab), urutan opsi bervariasi, serta **pintasan keyboard** desktop (`A`/`B`/`C` atau `1`-`3`, `Enter` lanjut, `ArrowLeft` kembali).
- **Scoring Engine & Tie-Breaker** — kalkulasi skor murni, tie-breaker prioritas `[1, 6, 2]`, dan normalisasi pembulatan persentase agar total selalu tepat 100% (termasuk `5-2-1` → `63/25/12`).
- **Lead Gate (Simulasi Client-Side)** — validasi real-time/on-blur dengan indikator centang valid, anti *double-submit*, serta **pilihan jenjang opsional** (`Siswa SMA` / `Mahasiswa`) untuk personalisasi hasil.
- **Halaman Hasil Mendalam:**
  - Sapaan personal & badge jenjang.
  - **Strategi Kombinasi Gaya Belajar** khusus untuk semua 6 pasangan kombinasi V/A/K jika terjadi skor seri atau selisih 1.
  - Grafik batang persentase V-A-K teranimasi.
  - **Target Belajar Mingguan Interaktif** (checklist tips yang tersimpan di `sessionStorage`).
  - **Hal yang Sebaiknya Dihindari** & **Rekomendasi Metode/Tools**.
  - Accordion **Lihat Ringkasan 8 Jawabanmu**.
  - **Promo Preview Modal** interaktif dengan poin isi panduan dan simulasi pengiriman email.
- **Berbagi Hasil Lengkap:**
  - **Unduh Kartu Hasil PNG (1080×1350)** yang dirender langsung di browser (HTML5 `<canvas>`).
  - **Bagikan ke WhatsApp**, **Salin Ringkasan**, dan dukungan **Web Share API** native di perangkat HP.
- **Simulasi Tracking & Mode Debug (`?debug=1`):**
  - Penangkapan UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`) ke `sessionStorage`.
  - Event funnel lengkap: `PageView`, `ViewContent`, `QuizCompleted`, `Lead` (tanpa raw nama/email), `QuizResultViewed`, `ResultShared`, `PromoOfferClicked`, `QuizRetaken`.
  - Lencana Debug dengan **Checklist Funnel 4 Tahap**, tombol **Simulasi UTM Demo**, dan **Salin Log JSON**.
- **SEO & Keamanan:** Meta Open Graph / Twitter Card untuk pratinjau link WhatsApp/IG, serta `vercel.json` dengan security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Pengujian, Audit & Build

```bash
# Cek kerentanan dependensi
npm audit

# Jalankan seluruh unit test
npm test

# Type-check & build produksi (output di dist/)
npm run build

# Pratinjau hasil build
npm run preview
```

## Mode Debug Tracking Reviewer

Tambahkan query parameter berikut pada URL aplikasi untuk melihat lencana debug UTM, checklist funnel, dan log event Pixel secara *real-time*:

```text
?utm_source=instagram&utm_medium=paid_social&utm_campaign=kuis_gaya_belajar_2026&debug=1
```

## Deployment

Siap langsung dihubungkan dari repository GitHub ke **Vercel** atau **Cloudflare Pages**:

- **Build command:** `npm run build`
- **Output directory:** `dist`
