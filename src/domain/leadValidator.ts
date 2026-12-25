export interface LeadValidationErrors {
  name?: string;
  email?: string;
}

export interface LeadValidationResult {
  isValid: boolean;
  errors: LeadValidationErrors;
  sanitized: {
    name: string;
    email: string;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_ALLOWED_PATTERN = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'.-]+$/;

export function validateLeadInput(rawName: string, rawEmail: string): LeadValidationResult {
  const name = rawName.trim().replace(/\s+/g, ' ');
  const email = rawEmail.trim().toLowerCase();
  const errors: LeadValidationErrors = {};

  const letterCount = (name.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) ?? []).length;

  if (!name) {
    errors.name = 'Nama lengkap wajib diisi.';
  } else if (letterCount < 2) {
    errors.name = 'Nama minimal terdiri dari 2 huruf.';
  } else if (!NAME_ALLOWED_PATTERN.test(name)) {
    errors.name = 'Gunakan huruf dan spasi yang valid untuk nama.';
  }

  if (!email) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Masukkan format email yang valid (contoh: nama@email.com).';
  }

  return {
    isValid: !errors.name && !errors.email,
    errors,
    sanitized: { name, email },
  };
}
