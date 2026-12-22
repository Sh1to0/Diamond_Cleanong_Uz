import { useEffect, useState } from 'react';
import { Check, Clock, Copy, Instagram, Phone, Send } from 'lucide-react';
import { BUSINESS_CONFIG, calculateEstimate, formatUZS, SERVICES } from '../data/business';
import type { TranslationBundle } from '../data/translations';
import type { EstimateInput, Locale, ServiceId } from '../types';

interface BookingSectionProps {
  locale: Locale;
  t: TranslationBundle;
  estimateInput: EstimateInput;
  onSyncEstimate: (partial: Partial<EstimateInput>) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
}

interface SubmittedOrder {
  code: string;
  summaryText: string;
  telegramUrl: string;
}

function getTomorrowISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function BookingSection({
  locale,
  t,
  estimateInput,
  onSyncEstimate,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState(getTomorrowISO());
  const [timeSlot, setTimeSlot] = useState(t.booking.timeSlots[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTimeSlot(t.booking.timeSlots[0]);
  }, [t.booking.timeSlots]);

  const estimate = calculateEstimate(estimateInput);
  const activeServiceTitle = t.servicesSection.items[estimateInput.serviceId].title;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = t.booking.errors.name;
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      nextErrors.phone = t.booking.errors.phone;
    }
    if (!date) {
      nextErrors.date = t.booking.errors.date;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const code = `DC-${Math.floor(1000 + Math.random() * 9000)}`;
    const addonNames = estimateInput.addons.map((id) => t.addonsSection.items[id].title);

    const summaryLines =
      locale === 'ru'
        ? [
            `Diamond Cleaning (${code})`,
            `Имя: ${name.trim()}`,
            `Телефон: ${phone.trim()}`,
            address.trim() ? `Адрес: ${address.trim()}` : null,
            `Услуга: ${activeServiceTitle}`,
            `Объект: ${t.estimator.propertyTypes[estimateInput.propertyType]} · ${estimateInput.areaSqm} м²`,
            `Санузлы: ${estimateInput.bathrooms}`,
            addonNames.length > 0 ? `Доп. услуги: ${addonNames.join(', ')}` : null,
            `Дата: ${date} (${timeSlot})`,
            `Расчёт: ${formatUZS(estimate.totalLowUZS)} – ${formatUZS(estimate.totalHighUZS)}`,
            notes.trim() ? `Комментарий: ${notes.trim()}` : null,
          ].filter(Boolean)
        : locale === 'uz'
          ? [
              `Diamond Cleaning (${code})`,
              `Ism: ${name.trim()}`,
              `Telefon: ${phone.trim()}`,
              address.trim() ? `Manzil: ${address.trim()}` : null,
              `Xizmat: ${activeServiceTitle}`,
              `Obyekt: ${t.estimator.propertyTypes[estimateInput.propertyType]} · ${estimateInput.areaSqm} m²`,
              `Hammomlar: ${estimateInput.bathrooms}`,
              addonNames.length > 0 ? `Qo'shimcha: ${addonNames.join(', ')}` : null,
              `Sana: ${date} (${timeSlot})`,
              `Hisob: ${formatUZS(estimate.totalLowUZS)} – ${formatUZS(estimate.totalHighUZS)}`,
              notes.trim() ? `Izoh: ${notes.trim()}` : null,
            ].filter(Boolean)
          : [
              `Diamond Cleaning (${code})`,
              `Name: ${name.trim()}`,
              `Phone: ${phone.trim()}`,
              address.trim() ? `Address: ${address.trim()}` : null,
              `Service: ${activeServiceTitle}`,
              `Property: ${t.estimator.propertyTypes[estimateInput.propertyType]} · ${estimateInput.areaSqm} m²`,
              `Bathrooms: ${estimateInput.bathrooms}`,
              addonNames.length > 0 ? `Extras: ${addonNames.join(', ')}` : null,
              `Date: ${date} (${timeSlot})`,
              `Estimate: ${formatUZS(estimate.totalLowUZS)} – ${formatUZS(estimate.totalHighUZS)}`,
              notes.trim() ? `Notes: ${notes.trim()}` : null,
            ].filter(Boolean);

    const summaryText = summaryLines.join('\n');
    const telegramUrl = `${BUSINESS_CONFIG.telegramUrl}?text=${encodeURIComponent(summaryText)}`;

    setSubmitted({ code, summaryText, telegramUrl });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = submitted.summaryText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section id="booking" className="w-full py-20 lg:py-24 bg-[#F7F8FA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Heading + Direct Verified Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#0F5C6E]">
                {t.booking.kicker}
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[#0E1A24]"
              >
                {t.booking.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#4A5968] leading-relaxed">
                {t.booking.subtitle}
              </p>
            </div>

            <div className="border-t border-[#E2E7ED] pt-6 space-y-5">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#0E1A24]">{t.booking.directTitle}</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{t.booking.directSubtitle}</p>
              </div>

              <ul className="space-y-3.5 text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#0F5C6E] shrink-0" aria-hidden="true" />
                  <span className="text-[#64748B] w-24 shrink-0">{t.booking.phoneLabel}</span>
                  <a
                    href={BUSINESS_CONFIG.phoneHref}
                    className="font-mono text-[#0E1A24] hover:text-[#0F5C6E] transition-colors tabular-nums"
                  >
                    {BUSINESS_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-[#0F5C6E] shrink-0" aria-hidden="true" />
                  <span className="text-[#64748B] w-24 shrink-0">{t.booking.instagramLabel}</span>
                  <a
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0E1A24] hover:text-[#0F5C6E] underline underline-offset-2 decoration-[#CBD5E1] transition-colors"
                  >
                    {BUSINESS_CONFIG.instagramHandle}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Send className="w-4 h-4 text-[#0F5C6E] shrink-0" aria-hidden="true" />
                  <span className="text-[#64748B] w-24 shrink-0">{t.booking.telegramLabel}</span>
                  <a
                    href={BUSINESS_CONFIG.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0E1A24] hover:text-[#0F5C6E] underline underline-offset-2 decoration-[#CBD5E1] transition-colors"
                  >
                    {BUSINESS_CONFIG.telegramHandle}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#0F5C6E] shrink-0" aria-hidden="true" />
                  <span className="text-[#64748B] w-24 shrink-0">{t.booking.hoursLabel}</span>
                  <span className="font-mono text-[#0E1A24] tabular-nums">
                    {BUSINESS_CONFIG.hoursDisplay}
                  </span>
                </li>
              </ul>

              <p className="text-xs text-[#64748B] pt-2 border-t border-[#E2E7ED]">
                {t.booking.paymentNote}
              </p>
            </div>
          </div>

          {/* Right Column: Validated Booking Form OR Ready Summary */}
          <div className="lg:col-span-7 bg-white border border-[#E2E7ED] rounded-lg p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-6">
                <div className="space-y-2 border-b border-[#E2E7ED] pb-4">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F5C6E]">
                    <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                    <span>
                      {t.booking.success.orderCodeLabel}: {submitted.code}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-[#0E1A24]">
                    {t.booking.success.title}
                  </h3>
                  <p className="text-sm text-[#4A5968] leading-relaxed">
                    {t.booking.success.subtitle}
                  </p>
                </div>

                <pre className="p-4 bg-[#F7F8FA] border border-[#E2E7ED] rounded-md text-xs sm:text-[13px] font-mono text-[#0E1A24] whitespace-pre-wrap leading-relaxed">
                  {submitted.summaryText}
                </pre>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-[#0F5C6E] hover:bg-[#0A4654] rounded-md transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? t.booking.success.copied : t.booking.success.copySummary}</span>
                  </button>

                  <a
                    href={submitted.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-[#0E1A24] border border-[#CBD5E1] hover:border-[#0F5C6E] rounded-md transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{t.booking.success.openTelegram}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#F1F4F7]">
                  <a
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C6E] hover:text-[#0A4654]"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                    <span>{t.booking.success.openInstagram}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="text-sm font-medium text-[#64748B] hover:text-[#0E1A24] cursor-pointer"
                  >
                    {t.booking.success.newRequest}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Attached Estimate Recap Strip */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E2E7ED] text-sm">
                  <span className="text-[#4A5968]">
                    {t.booking.estimatedBanner}{' '}
                    <strong className="font-semibold text-[#0E1A24]">{activeServiceTitle}</strong>
                  </span>
                  <span className="font-mono font-medium text-[#0F5C6E] tabular-nums">
                    {formatUZS(estimate.totalLowUZS)} – {formatUZS(estimate.totalHighUZS)}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="booking-name" className="block text-sm font-medium text-[#0E1A24]">
                      {t.booking.nameLabel}
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder={t.booking.namePlaceholder}
                      className={`w-full h-11 px-3.5 text-sm text-[#0E1A24] bg-white border rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] ${
                        errors.name ? 'border-red-500' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs text-red-700 font-medium">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="booking-phone" className="block text-sm font-medium text-[#0E1A24]">
                      {t.booking.phoneInputLabel}
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder={t.booking.phonePlaceholder}
                      className={`w-full h-11 px-3.5 text-sm font-mono text-[#0E1A24] bg-white border rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] ${
                        errors.phone ? 'border-red-500' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="text-xs text-red-700 font-medium">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="booking-address" className="block text-sm font-medium text-[#0E1A24]">
                      {t.booking.addressLabel}
                    </label>
                    <input
                      id="booking-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.booking.addressPlaceholder}
                      className="w-full h-11 px-3.5 text-sm text-[#0E1A24] bg-white border border-[#CBD5E1] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="booking-service" className="block text-sm font-medium text-[#0E1A24]">
                      {t.booking.serviceLabel}
                    </label>
                    <select
                      id="booking-service"
                      value={estimateInput.serviceId}
                      onChange={(e) =>
                        onSyncEstimate({ serviceId: e.target.value as ServiceId })
                      }
                      className="w-full h-11 px-3.5 text-sm text-[#0E1A24] bg-white border border-[#CBD5E1] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {t.servicesSection.items[s.id].title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="booking-date" className="block text-sm font-medium text-[#0E1A24]">
                      {t.booking.dateLabel}
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date) setErrors({ ...errors, date: undefined });
                      }}
                      className={`w-full h-11 px-3.5 text-sm text-[#0E1A24] bg-white border rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] ${
                        errors.date ? 'border-red-500' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.date && (
                      <p role="alert" className="text-xs text-red-700 font-medium">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="booking-slot" className="block text-sm font-medium text-[#0E1A24]">
                      {t.booking.timeSlotLabel}
                    </label>
                    <select
                      id="booking-slot"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm text-[#0E1A24] bg-white border border-[#CBD5E1] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E]"
                    >
                      {t.booking.timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="booking-area" className="block text-sm font-medium text-[#0E1A24]">
                      {t.booking.areaLabel}
                    </label>
                    <input
                      id="booking-area"
                      type="number"
                      min={20}
                      max={1200}
                      value={estimateInput.areaSqm}
                      onChange={(e) =>
                        onSyncEstimate({
                          areaSqm: Math.max(20, Math.min(1200, Number(e.target.value) || 20)),
                        })
                      }
                      className="w-full h-11 px-3.5 text-sm font-mono tabular-nums text-[#0E1A24] bg-white border border-[#CBD5E1] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="booking-notes" className="block text-sm font-medium text-[#0E1A24]">
                    {t.booking.notesLabel}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.booking.notesPlaceholder}
                    className="w-full p-3.5 text-sm text-[#0E1A24] bg-white border border-[#CBD5E1] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#0F5C6E] hover:bg-[#0A4654] rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F5C6E]"
                >
                  {t.booking.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
