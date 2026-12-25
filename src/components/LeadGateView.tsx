import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, GraduationCap, Lock, School } from 'lucide-react';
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
    <section className="animate-fade-slide-in">
      <div className="rounded-2xl border border-[#1C1917]/10 bg-white p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)]">
        <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[#57534E]">
          <span className="h-2 w-2 rounded-full bg-[#047857]" aria-hidden="true" />
          <span>08 / 08 soal selesai</span>
        </div>

        <h2 className="font-display mt-3 text-[26px] leading-[1.2] text-[#1C1917] sm:text-[30px]">
          Hasil gaya belajarmu siap ditampilkan
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
          Masukkan nama dan email untuk membuka profil lengkap, komposisi skor V-A-K, serta rencana
          belajar mingguan.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {/* Jenjang saat ini (opsional) */}
          <div>
            <p className="mb-2 text-sm font-medium text-[#1C1917]">
              Jenjang saat ini <span className="font-normal text-[#78716C]">(opsional)</span>
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                aria-pressed={educationLevel === 'sma'}
                onClick={() => toggleLevel('sma')}
                className={[
                  'flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium',
                  'transition-[background-color,border-color,color] duration-150',
                  educationLevel === 'sma'
                    ? 'border-[#1D4ED8] bg-[#F2F6FC] text-[#1D4ED8]'
                    : 'border-[#1C1917]/10 bg-[#F8F6F1] text-[#57534E] hover:border-[#1C1917]/25 hover:text-[#1C1917]',
                ].join(' ')}
              >
                <School className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>Siswa SMA</span>
              </button>
              <button
                type="button"
                aria-pressed={educationLevel === 'mahasiswa'}
                onClick={() => toggleLevel('mahasiswa')}
                className={[
                  'flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium',
                  'transition-[background-color,border-color,color] duration-150',
                  educationLevel === 'mahasiswa'
                    ? 'border-[#1D4ED8] bg-[#F2F6FC] text-[#1D4ED8]'
                    : 'border-[#1C1917]/10 bg-[#F8F6F1] text-[#57534E] hover:border-[#1C1917]/25 hover:text-[#1C1917]',
                ].join(' ')}
              >
                <GraduationCap className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>Mahasiswa</span>
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="lead-name" className="mb-2 block text-sm font-medium text-[#1C1917]">
              Nama lengkap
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
                placeholder="Rusdi Fadli"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'lead-name-error' : undefined}
                className={[
                  'min-h-12 w-full rounded-lg border bg-[#F8F6F1] pr-10 pl-4 text-sm text-[#1C1917] placeholder:text-[#78716C]/70',
                  'transition-[background-color,border-color] duration-150 focus:bg-white focus:outline-none focus:ring-2',
                  errors.name
                    ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]/20'
                    : nameLooksValid
                      ? 'border-[#047857] focus:border-[#047857] focus:ring-[#047857]/20'
                      : 'border-[#1C1917]/12 focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/20',
                ].join(' ')}
              />
              {nameLooksValid && (
                <Check
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#047857]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
            </div>
            {errors.name && (
              <p id="lead-name-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                {errors.name.replace(/\.$/, '')}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="lead-email" className="mb-2 block text-sm font-medium text-[#1C1917]">
              Email aktif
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
                  'min-h-12 w-full rounded-lg border bg-[#F8F6F1] pr-10 pl-4 text-sm text-[#1C1917] placeholder:text-[#78716C]/70',
                  'transition-[background-color,border-color] duration-150 focus:bg-white focus:outline-none focus:ring-2',
                  errors.email
                    ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]/20'
                    : emailLooksValid
                      ? 'border-[#047857] focus:border-[#047857] focus:ring-[#047857]/20'
                      : 'border-[#1C1917]/12 focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/20',
                ].join(' ')}
              />
              {emailLooksValid && (
                <Check
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#047857]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
            </div>
            {errors.email && (
              <p id="lead-email-error" className="mt-1 text-xs font-medium text-[#B91C1C]">
                {errors.email.replace(/\.$/, '')}
              </p>
            )}
          </div>

          <div className="pt-1">
            <Button type="submit" size="lg" fullWidth disabled={isSubmitting}>
              <span>{isSubmitting ? 'Menyiapkan hasil' : 'Buka hasil saya'}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Button>
          </div>
        </form>

        <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#F3F0E9] p-3 text-xs leading-relaxed text-[#57534E]">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#57534E]" strokeWidth={1.5} />
          <p>Simulasi demo: data hanya dipakai di perangkat ini dan tidak dikirim ke server</p>
        </div>

        <div className="mt-4 flex justify-center">
          <Button variant="ghost" onClick={onBack} disabled={isSubmitting}>
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Kembali ke soal 8</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
