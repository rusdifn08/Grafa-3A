import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  GraduationCap,
  Lock,
  School,
} from 'lucide-react';
import { validateLeadInput, type LeadValidationErrors } from '../domain/leadValidator';
import type { EducationLevel } from '../types/quiz';
import { Button } from './ui/Button';

interface LeadGateViewProps {
  onSubmit: (name: string, email: string, educationLevel?: EducationLevel) => void;
  onBack: () => void;
  initialName?: string;
  initialEmail?: string;
  initialEducationLevel?: EducationLevel;
}

export function LeadGateView({
  onSubmit,
  onBack,
  initialName = '',
  initialEmail = '',
  initialEducationLevel,
}: LeadGateViewProps) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [educationLevel, setEducationLevel] = useState<EducationLevel | undefined>(
    initialEducationLevel,
  );
  const [errors, setErrors] = useState<LeadValidationErrors>({});
  const [touched, setTouched] = useState<{ name: boolean; email: boolean }>({
    name: false,
    email: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const liveValidation = validateLeadInput(name, email);
  const nameLooksValid = touched.name && !liveValidation.errors.name && name.trim().length > 0;
  const emailLooksValid = touched.email && !liveValidation.errors.email && email.trim().length > 0;

  const toggleLevel = (value: EducationLevel) => {
    setEducationLevel((prev) => (prev === value ? undefined : value));
  };

  const handleBlur = (field: 'name' | 'email') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const validation = validateLeadInput(name, email);
    setErrors((prev) => ({
      ...prev,
      [field]: validation.errors[field],
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setTouched({ name: true, email: true });
    const validation = validateLeadInput(name, email);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    onSubmit(validation.sanitized.name, validation.sanitized.email, educationLevel);
  };

  return (
    <section className="animate-fade-slide-in py-1 sm:py-5">
      <div className="rounded-3xl border border-[#E7E5E4] bg-white p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)] sm:p-8">
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#047857]">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>8/8 Soal Selesai</span>
        </div>

        <h2 className="text-2xl leading-tight font-extrabold text-[#1C1917]">
          Hasil gaya belajarmu sudah siap dihitung
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
          Isi nama panggilan dan email di bawah untuk menampilkan profil lengkap, persentase
          kecenderungan V-A-K, serta tips belajar yang sesuai.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Jenjang Pendidikan (Opsional) */}
          <div>
            <p className="mb-1.5 text-sm font-semibold text-[#1C1917]">
              Jenjang Saat Ini <span className="text-xs font-normal text-[#78716C]">(opsional)</span>
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                aria-pressed={educationLevel === 'sma'}
                onClick={() => toggleLevel('sma')}
                className={[
                  'flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-all',
                  educationLevel === 'sma'
                    ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] shadow-[0_0_0_1px_#2563EB]'
                    : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E] hover:border-[#BFDBFE] hover:text-[#1C1917]',
                ].join(' ')}
              >
                <School className="h-4 w-4" />
                <span>Siswa SMA</span>
              </button>
              <button
                type="button"
                aria-pressed={educationLevel === 'mahasiswa'}
                onClick={() => toggleLevel('mahasiswa')}
                className={[
                  'flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-all',
                  educationLevel === 'mahasiswa'
                    ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] shadow-[0_0_0_1px_#2563EB]'
                    : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E] hover:border-[#BFDBFE] hover:text-[#1C1917]',
                ].join(' ')}
              >
                <GraduationCap className="h-4 w-4" />
                <span>Mahasiswa</span>
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="lead-name" className="mb-1.5 block text-sm font-semibold text-[#1C1917]">
              Nama Lengkap
            </label>
            <div className="relative">
              <input
                id="lead-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onBlur={() => handleBlur('name')}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Contoh: Rusdi Fadli"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'lead-name-error' : undefined}
                className={[
                  'min-h-[48px] w-full rounded-xl border bg-[#FAF9F6] pr-10 pl-4 text-sm text-[#1C1917] placeholder:text-[#A8A29E] transition',
                  'focus:bg-white focus:outline-none focus:ring-2',
                  errors.name
                    ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                    : nameLooksValid
                      ? 'border-[#059669] focus:border-[#059669] focus:ring-[#059669]/20'
                      : 'border-[#E7E5E4] focus:border-[#2563EB] focus:ring-[#2563EB]/20',
                ].join(' ')}
              />
              {nameLooksValid && (
                <Check
                  className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#059669]"
                  aria-hidden="true"
                />
              )}
            </div>
            {errors.name && (
              <p id="lead-name-error" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="lead-email"
              className="mb-1.5 block text-sm font-semibold text-[#1C1917]"
            >
              Email Aktif
            </label>
            <div className="relative">
              <input
                id="lead-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onBlur={() => handleBlur('email')}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="nama@email.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'lead-email-error' : undefined}
                className={[
                  'min-h-[48px] w-full rounded-xl border bg-[#FAF9F6] pr-10 pl-4 text-sm text-[#1C1917] placeholder:text-[#A8A29E] transition',
                  'focus:bg-white focus:outline-none focus:ring-2',
                  errors.email
                    ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                    : emailLooksValid
                      ? 'border-[#059669] focus:border-[#059669] focus:ring-[#059669]/20'
                      : 'border-[#E7E5E4] focus:border-[#2563EB] focus:ring-[#2563EB]/20',
                ].join(' ')}
              />
              {emailLooksValid && (
                <Check
                  className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#059669]"
                  aria-hidden="true"
                />
              )}
            </div>
            {errors.email && (
              <p id="lead-email-error" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                {errors.email}
              </p>
            )}
          </div>

          <div className="pt-2">
            <Button type="submit" size="lg" fullWidth disabled={isSubmitting}>
              <span>{isSubmitting ? 'Menyiapkan Hasil...' : 'Buka Hasil Saya'}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </form>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] p-3 text-xs leading-relaxed text-[#57534E]">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#57534E]" />
          <p>
            Simulasi demo: data hanya dipakai untuk menampilkan hasil di perangkat ini dan tidak
            disimpan ke server.
          </p>
        </div>

        <div className="mt-4 flex justify-center">
          <Button variant="ghost" onClick={onBack} disabled={isSubmitting}>
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Soal 8</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
