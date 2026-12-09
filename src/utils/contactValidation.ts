import { normalizeDigits } from './persian';

export interface ContactFormValues {
  fullName: string;
  phone: string;
  serviceType: string;
  projectRef: string;
  message: string;
}

export interface ContactValidationErrors {
  fullName?: string;
  phone?: string;
  message?: string;
}

export interface SavedInquiry extends ContactFormValues {
  id: string;
  createdAtLabel: string;
}

export const SERVICE_OPTIONS = [
  'بالابر مسکونی و منازل فاقد آسانسور',
  'بالابر صنعتی، کارگاهی و تجاری',
  'بالابر معلول‌بر و پله‌پیما',
  'دکوراسیون داخلی و مصنوعات چوبی (MDF)',
  'درخواست بازدید و کارشناسی در محل',
] as const;

export function normalizeIranPhone(raw: string): string {
  return normalizeDigits(raw).replace(/[\s\-()]/g, '');
}

export function isValidIranPhone(raw: string): boolean {
  const cleaned = normalizeIranPhone(raw);
  // Accepts 09xxxxxxxxx, +989xxxxxxxxx, or Iranian landline 0xxxxxxxxxx (11 digits)
  return /^(?:09\d{9}|\+989\d{9}|0\d{10})$/.test(cleaned);
}

export function validateContactForm(values: ContactFormValues): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
  }

  if (!trimmedPhone) {
    errors.phone = 'لطفاً شماره تماس خود را وارد کنید.';
  } else if (!isValidIranPhone(trimmedPhone)) {
    errors.phone = 'لطفاً شماره تماس معتبر ۱۱ رقمی وارد کنید.';
  }

  if (trimmedMessage.length < 8) {
    errors.message = 'لطفاً توضیح کوتاهی درباره نیاز یا پروژه خود بنویسید (حداقل ۸ حرف).';
  }

  return errors;
}

export function buildInquiryMessageText(inquiry: ContactFormValues): string {
  const lines = [
    'سلام، درخواست مشاوره از سایت گروه صنعتی ایران شرق:',
    `نام: ${inquiry.fullName.trim()}`,
    `شماره تماس: ${normalizeIranPhone(inquiry.phone)}`,
    `خدمت مورد نظر: ${inquiry.serviceType}`,
  ];
  if (inquiry.projectRef.trim()) {
    lines.push(`مرجع نمونه‌کار: ${inquiry.projectRef.trim()}`);
  }
  lines.push(`توضیحات: ${inquiry.message.trim()}`);
  return lines.join('\n');
}
