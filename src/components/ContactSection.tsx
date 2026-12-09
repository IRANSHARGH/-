import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  MessageSquare,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND_INFO, PHONE_NUMBERS, type PortfolioItem } from '../data/siteData';
import {
  SERVICE_OPTIONS,
  buildInquiryMessageText,
  normalizeIranPhone,
  validateContactForm,
  type ContactFormValues,
  type ContactValidationErrors,
  type SavedInquiry,
} from '../utils/contactValidation';

interface ContactSectionProps {
  referencedProject: PortfolioItem | null;
  initialServiceType?: string;
  onClearReferencedProject: () => void;
  showHeader?: boolean;
}

const STORAGE_KEY = 'iranshargh_inquiries_v1';

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactSection({
  referencedProject,
  initialServiceType,
  onClearReferencedProject,
  showHeader = true,
}: ContactSectionProps) {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    fullName: '',
    phone: '',
    serviceType: initialServiceType || SERVICE_OPTIONS[0],
    projectRef: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<SavedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(() =>
    typeof window !== 'undefined' ? loadSavedInquiries() : []
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!referencedProject) return;
    const mappedService =
      referencedProject.category === 'wood'
        ? SERVICE_OPTIONS[3]
        : referencedProject.subCategory === 'accessibility-stair'
          ? SERVICE_OPTIONS[2]
          : referencedProject.subCategory === 'industrial-cargo'
            ? SERVICE_OPTIONS[1]
            : SERVICE_OPTIONS[0];

    setFormValues((prev) => ({
      ...prev,
      serviceType: mappedService,
      projectRef: `${referencedProject.title} (${referencedProject.code})`,
      message:
        prev.message.trim().length > 0
          ? prev.message
          : `سلام، مایل به دریافت مشاوره و برآورد هزینه برای پروژه‌ای مشابه «${referencedProject.title}» هستم.`,
    }));
    setSubmittedInquiry(null);
  }, [referencedProject]);

  const persistInquiries = (nextList: SavedInquiry[]) => {
    setSavedInquiries(nextList);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  const handleCopyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 2200);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formValues);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const nowLabel = new Intl.DateTimeFormat('fa-IR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());

    const newInquiry: SavedInquiry = {
      ...formValues,
      fullName: formValues.fullName.trim(),
      phone: normalizeIranPhone(formValues.phone),
      message: formValues.message.trim(),
      id: `INQ-${Date.now().toString().slice(-5)}`,
      createdAtLabel: nowLabel,
    };

    const nextList = [newInquiry, ...savedInquiries].slice(0, 5);
    persistInquiries(nextList);
    setSubmittedInquiry(newInquiry);
    setFormValues({
      fullName: '',
      phone: '',
      serviceType: SERVICE_OPTIONS[0],
      projectRef: '',
      message: '',
    });
    onClearReferencedProject();
  };

  const handleDeleteInquiry = (id: string) => {
    const nextList = savedInquiries.filter((item) => item.id !== id);
    persistInquiries(nextList);
    if (submittedInquiry?.id === id) {
      setSubmittedInquiry(null);
    }
  };

  const primaryPhone = PHONE_NUMBERS[0].tel;

  return (
    <section id="contact" className="py-12 lg:py-16 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {showHeader && (
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
              ارتباط مستقیم و کارشناسی تخصصی
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-snug">
              تماس با گروه صنعتی ایران شرق
            </h2>
            <p className="text-sm sm:text-base text-[#CCCCCC] leading-[1.85]">
              برای هماهنگی بازدید و کارشناسی با هزینه مناسب، استعلام قیمت بالابر یا مشاوره طراحی دکوراسیون چوبی، مستقیماً تماس بگیرید یا فرم درخواست زیر را تکمیل کنید.
            </p>
          </div>
        )}

        <div className="max-w-3xl mx-auto space-y-6">
          {/* Validated Consultation Form */}
          <div>
            <div className="p-6 sm:p-8 rounded-2xl border border-neutral-800 bg-[#171717]">
              {submittedInquiry ? (
                <div
                  data-testid="contact-confirmation"
                  className="space-y-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#D4AF37] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F5]">
                        درخواست مشاوره شما آماده شد
                      </h3>
                      <p className="text-sm text-[#CCCCCC] leading-relaxed">
                        اطلاعات درخواست شما با کد{' '}
                        <span dir="ltr" className="font-mono text-[#E5C76B]">
                          {submittedInquiry.id}
                        </span>{' '}
                        ذخیره شد. برای ارسال فوری به آقای {BRAND_INFO.manager} یکی از روش‌های زیر را انتخاب کنید:
                      </p>
                    </div>
                  </div>

                  <pre className="p-4 rounded-xl border border-neutral-800 bg-[#0B0B0B] text-xs sm:text-sm text-[#F5F5F5] whitespace-pre-wrap leading-loose font-sans">
                    {buildInquiryMessageText(submittedInquiry)}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`sms:${primaryPhone}?body=${encodeURIComponent(
                        buildInquiryMessageText(submittedInquiry)
                      )}`}
                      className="btn-gold-gradient inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span>ارسال از طریق پیامک</span>
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopyText(
                          buildInquiryMessageText(submittedInquiry),
                          'submitted-copy'
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-neutral-700 hover:border-[#D4AF37]/60 bg-[#0B0B0B] text-[#F5F5F5] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedId === 'submitted-copy' ? (
                        <>
                          <Check className="w-4 h-4 text-[#E5C76B]" aria-hidden="true" />
                          <span>متن درخواست کپی شد</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>کپی متن برای ارسال</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedInquiry(null)}
                      className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm text-[#CCCCCC] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                    >
                      ثبت درخواست جدید
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F5]">
                      فرم درخواست مشاوره و کارشناسی
                    </h3>
                    <p className="text-xs sm:text-sm text-[#CCCCCC]">
                      مشخصات پروژه را وارد کنید تا متن درخواست شما به‌صورت دقیق و آماده ارسال تنظیم شود.
                    </p>
                  </div>

                  {formValues.projectRef && (
                    <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-xs sm:text-sm text-[#E5C76B]">
                      <span>
                        نمونه‌کار انتخاب‌شده: <strong>{formValues.projectRef}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setFormValues((prev) => ({ ...prev, projectRef: '' }));
                          onClearReferencedProject();
                        }}
                        aria-label="حذف مرجع نمونه‌کار"
                        className="p-1 rounded-md hover:bg-black/20 cursor-pointer"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-fullname"
                        className="block text-sm font-medium text-[#F5F5F5]"
                      >
                        نام و نام خانوادگی <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        id="contact-fullname"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={formValues.fullName}
                        onChange={(e) => {
                          setFormValues((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-fullname' : undefined}
                        placeholder="مثلاً علی محمدی"
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl border bg-[#0B0B0B] text-sm text-[#F5F5F5] placeholder:text-neutral-500 focus:outline-none transition-colors ${
                          errors.fullName
                            ? 'border-red-500 focus:border-red-400'
                            : 'border-neutral-800 focus:border-[#D4AF37]'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="error-fullname" role="alert" className="text-xs text-red-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-[#F5F5F5]"
                      >
                        شماره تماس <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        dir="ltr"
                        autoComplete="tel"
                        value={formValues.phone}
                        onChange={(e) => {
                          setFormValues((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        placeholder="09xx xxx xxxx"
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl border bg-[#0B0B0B] text-sm text-left text-[#F5F5F5] placeholder:text-neutral-500 focus:outline-none transition-colors tabular-persian ${
                          errors.phone
                            ? 'border-red-500 focus:border-red-400'
                            : 'border-neutral-800 focus:border-[#D4AF37]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="error-phone" role="alert" className="text-xs text-red-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-[#F5F5F5]"
                    >
                      نوع خدمت مورد نظر
                    </label>
                    <select
                      id="contact-service"
                      name="serviceType"
                      value={formValues.serviceType}
                      onChange={(e) =>
                        setFormValues((prev) => ({ ...prev, serviceType: e.target.value }))
                      }
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#0B0B0B] text-sm text-[#F5F5F5] focus:border-[#D4AF37] focus:outline-none transition-colors"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#F5F5F5]"
                    >
                      شرح پروژه یا پیام شما <span className="text-[#D4AF37]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formValues.message}
                      onChange={(e) => {
                        setFormValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      placeholder="تعداد طبقات، نوع ساختمان یا متراژ و جزئیات دکوراسیون مورد نظر خود را بنویسید..."
                      className={`w-full px-4 py-3 rounded-xl border bg-[#0B0B0B] text-sm text-[#F5F5F5] placeholder:text-neutral-500 focus:outline-none transition-colors resize-y ${
                        errors.message
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-neutral-800 focus:border-[#D4AF37]'
                      }`}
                    />
                    {errors.message && (
                      <p id="error-message" role="alert" className="text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-gold-gradient w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>ثبت و آماده‌سازی درخواست</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Locally Saved Inquiries History */}
          {savedInquiries.length > 0 && (
            <div className="p-6 rounded-2xl border border-neutral-800 bg-[#171717] space-y-4">
              <h3 className="text-sm font-bold text-[#F5F5F5]">
                درخواست‌های ثبت‌شده شما
              </h3>
              <ul className="divide-y divide-neutral-800" data-testid="saved-inquiries-list">
                {savedInquiries.map((item) => {
                  const summaryText = buildInquiryMessageText(item);
                  const isCopied = copiedId === item.id;
                  return (
                    <li
                      key={item.id}
                      className="py-3.5 first:pt-0 last:pb-0 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#F5F5F5]">
                          {item.fullName} · {item.serviceType}
                        </span>
                        <span className="text-neutral-400 tabular-persian">
                          ساعت {item.createdAtLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#CCCCCC] line-clamp-2 leading-relaxed">
                        {item.message}
                      </p>
                      <div className="flex items-center gap-2 pt-0.5">
                        <button
                          type="button"
                          onClick={() => handleCopyText(summaryText, item.id)}
                          className="inline-flex items-center gap-1 text-xs text-[#D4AF37] hover:text-[#E5C76B] font-medium cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>متن کپی شد</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>کپی متن درخواست</span>
                            </>
                          )}
                        </button>
                        <span aria-hidden="true" className="text-neutral-700">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(item.id)}
                          aria-label={`حذف درخواست ${item.fullName}`}
                          className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>حذف</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
