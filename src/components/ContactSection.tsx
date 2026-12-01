import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, CRAFTS, PHONE_NUMBERS } from '../data/signageData';
import { getISTShopStatus, type ISTShopStatus } from '../utils/istTime';
import { ResilientImage } from './ResilientImage';

interface ContactSectionProps {
  selectedCraft: string;
  onCraftChange: (craft: string) => void;
}

export function ContactSection({ selectedCraft, onCraftChange }: ContactSectionProps) {
  const [shopStatus, setShopStatus] = useState<ISTShopStatus>(() => getISTShopStatus());
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [boardNotes, setBoardNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<{
    name: string;
    phone: string;
    craft: string;
    notes: string;
  } | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setShopStatus(getISTShopStatus());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const handleCopyPhone = async (number: string) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedPhone(number);
      window.setTimeout(() => setCopiedPhone(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; tel: link still works directly.
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = customerName.trim();
    const digitsOnly = customerPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your name so our workshop team can address your quote.');
      return;
    }

    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    setFormError(null);
    setSubmittedQuote({
      name: trimmedName,
      phone: digitsOnly,
      craft: selectedCraft,
      notes: boardNotes.trim(),
    });
  };

  const whatsappSummaryUrl = submittedQuote
    ? `https://wa.me/${PHONE_NUMBERS[0].whatsapp}?text=${encodeURIComponent(
        `Hello Sree Thirumala 3D Boards, I am ${submittedQuote.name} (${submittedQuote.phone}). I need a quote for ${submittedQuote.craft}.${
          submittedQuote.notes ? ` Details: ${submittedQuote.notes}` : ''
        }`,
      )}`
    : `https://wa.me/${PHONE_NUMBERS[0].whatsapp}?text=${encodeURIComponent(
        'Hello Sree Thirumala 3D Boards, I would like to enquire about a custom signboard.',
      )}`;

  return (
    <>
      <section
        id="visit-shop"
        className="relative overflow-hidden bg-[#0D0E11] text-white border-b border-white/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.12)_0%,rgba(13,14,17,0)_70%)]"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#F59E0B] tracking-wide mb-2">
                  Visit Our Shop
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance mb-3">
                  Walk into our Krishnarajapuram workshop
                </h2>
                <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                  Inspect live 3D LED modules, gold titanium, brushed brass, and stainless steel
                  letter samples in person at {BUSINESS_INFO.shortLocation}.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    data-testid="ist-status-badge"
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold ${
                      shopStatus.isOpen
                        ? 'bg-[#14532D] text-[#DCFCE7] border border-[#166534]'
                        : 'bg-[#7F1D1D] text-[#FEE2E2] border border-[#991B1B]'
                    }`}
                  >
                    {shopStatus.isOpen ? (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{shopStatus.statusLabel}</span>
                  </span>
                  <span className="text-xs text-[#D4D4D8] font-mono tabular-nums">
                    {shopStatus.istTimeFormatted} IST · Open daily 9:00 AM – 9:00 PM
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={BUSINESS_INFO.mapDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#141413] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Open Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={PHONE_NUMBERS[0].tel}
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#FCD34D] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{PHONE_NUMBERS[0].number}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl overflow-hidden border border-[#F59E0B]/30 shadow-[0_0_40px_-18px_rgba(245,158,11,0.3)] bg-[#090A0C]">
                <div className="w-full aspect-[858/401] bg-[#090A0C] overflow-hidden">
                  <ResilientImage
                    src={BUSINESS_INFO.shopBoardImage}
                    fallbackSrc={BUSINESS_INFO.shopBoardFallback}
                    alt="Sree Thirumala 3D Boards storefront signboard in Hosabasavanapura, Krishnarajapuram"
                    className="w-full h-full object-cover object-center"
                    fallbackLabel="Visit Our Shop — Sree Thirumala 3D Boards"
                  />
                </div>
                <div className="px-4 py-3 bg-[#141519] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-white">
                  <div>
                    <p className="text-xs font-semibold">{BUSINESS_INFO.name}</p>
                    <p className="text-xs text-[#A1A1AA]">{BUSINESS_INFO.shortLocation}</p>
                  </div>
                  <p className="text-xs font-mono tabular-nums text-[#FCD34D]">
                    9980161612 · 6303774265 · 9964416163
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium text-[#6B6B64] mb-2">Contact &amp; Workshop Location</p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141413] text-balance">
                Direct lines, daily hours &amp; map
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold ${
                  shopStatus.isOpen
                    ? 'bg-[#DCFCE7] text-[#14532D] border border-[#BBF7D0]'
                    : 'bg-[#FEE2E2] text-[#7F1D1D] border border-[#FECACA]'
                }`}
              >
                {shopStatus.isOpen ? (
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{shopStatus.statusLabel}</span>
              </span>
              <span className="text-xs sm:text-sm text-[#4A4A44] font-mono tabular-nums">
                {shopStatus.istTimeFormatted} IST · {BUSINESS_INFO.hoursLabel}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white border border-[#E5E3DC] rounded-xl p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold text-[#141413] mb-1">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="text-sm text-[#4A4A44] mb-4">{BUSINESS_INFO.fullAddress}</p>

                <div className="pt-4 border-t border-[#F0EEE8] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-[#141413]">Workshop Hours</span>
                  <span className="font-mono tabular-nums text-[#4A4A44]">
                    Open daily · 9:00 AM to 9:00 PM IST
                  </span>
                </div>
              </div>

              <div className="bg-white border border-[#E5E3DC] rounded-xl p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold text-[#141413] mb-1">
                  Tap to call directly
                </h3>
                <p className="text-sm text-[#5C5C55] mb-4">
                  Speak with Suresh &amp; the fabrication team for measurements, site visits, or urgent delivery.
                </p>

                <div className="divide-y divide-[#F0EEE8]">
                  {PHONE_NUMBERS.map((phone) => (
                    <div
                      key={phone.number}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <a
                        href={phone.tel}
                        className="group flex items-center gap-3 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B17] rounded-sm"
                      >
                        <span className="w-10 h-10 rounded-lg bg-[#FAF9F6] border border-[#E5E3DC] flex items-center justify-center shrink-0 group-hover:border-[#B47B17] transition-colors">
                          <Phone className="w-4 h-4 text-[#B47B17]" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono tabular-nums text-base font-semibold text-[#141413] group-hover:text-[#996711] transition-colors">
                            {phone.number}
                          </span>
                          <span className="block text-xs text-[#6B6B64] truncate">{phone.role}</span>
                        </span>
                      </a>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyPhone(phone.number)}
                          aria-label={`Copy phone number ${phone.number}`}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A4A44] hover:text-[#141413] border border-[#E5E3DC] hover:border-[#C7C3B7] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B47B17]"
                        >
                          {copiedPhone === phone.number ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#E5E3DC] rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-[#E5E3DC] flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#141413]">
                      Google Maps · Krishnarajapuram
                    </h3>
                    <p className="text-xs text-[#6B6B64]">Hosabasavanapura, Bengaluru</p>
                  </div>
                  <a
                    href={BUSINESS_INFO.mapDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#996711] hover:text-[#141413] whitespace-nowrap shrink-0"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="aspect-[16/10] w-full bg-[#EFECE4]">
                  <iframe
                    src={BUSINESS_INFO.mapEmbedUrl}
                    title="Sree Thirumala 3D Boards Location Map"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            <div id="contact-form" className="lg:col-span-6">
              <div className="bg-white border border-[#E5E3DC] rounded-xl p-6 sm:p-8">
                <p className="text-xs font-medium text-[#6B6B64] mb-1">Free Measurement &amp; Quote</p>
                <h3 className="font-display text-2xl font-bold text-[#141413] tracking-tight mb-2">
                  Send your board requirements
                </h3>
                <p className="text-sm text-[#4A4A44] mb-6">
                  Share your approximate board width/height, lettering material, or name plate text.
                  We reply promptly during workshop hours.
                </p>

                {submittedQuote ? (
                  <div className="p-6 rounded-xl bg-[#FAF9F6] border border-[#E5E3DC] space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#166534] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h4 className="font-display text-base font-semibold text-[#141413]">
                          Quote request ready for {submittedQuote.name}
                        </h4>
                        <p className="text-sm text-[#4A4A44] mt-1">
                          Craft: {submittedQuote.craft} · Contact:{' '}
                          <span className="font-mono tabular-nums">{submittedQuote.phone}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={whatsappSummaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedQuote(null);
                          setCustomerName('');
                          setCustomerPhone('');
                          setBoardNotes('');
                        }}
                        className="px-4 py-2.5 text-sm font-medium text-[#4A4A44] hover:text-[#141413] border border-[#D4D1C7] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        New Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <label htmlFor="quote-name" className="block text-sm font-medium text-[#141413] mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Rajesh Kumar"
                        className="w-full px-4 py-2.5 text-sm text-[#141413] bg-[#FAF9F6] border border-[#D4D1C7] rounded-lg focus:outline-none focus:border-[#B47B17] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="quote-phone" className="block text-sm font-medium text-[#141413] mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="e.g. 9980161612"
                        className="w-full px-4 py-2.5 text-sm font-mono tabular-nums text-[#141413] bg-[#FAF9F6] border border-[#D4D1C7] rounded-lg focus:outline-none focus:border-[#B47B17] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="quote-craft" className="block text-sm font-medium text-[#141413] mb-1.5">
                        Signage or Lettering Type
                      </label>
                      <select
                        id="quote-craft"
                        value={selectedCraft}
                        onChange={(e) => onCraftChange(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm text-[#141413] bg-[#FAF9F6] border border-[#D4D1C7] rounded-lg focus:outline-none focus:border-[#B47B17] focus:bg-white transition-colors"
                      >
                        {CRAFTS.map((craft) => (
                          <option key={craft.id} value={craft.title}>
                            {craft.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="quote-notes" className="block text-sm font-medium text-[#141413] mb-1.5">
                        Board Size, Text &amp; Site Location (Optional)
                      </label>
                      <textarea
                        id="quote-notes"
                        rows={4}
                        value={boardNotes}
                        onChange={(e) => setBoardNotes(e.target.value)}
                        placeholder="Share approximate size (e.g. 10ft x 3ft), Kannada/English wording, or installation area in Bengaluru"
                        className="w-full px-4 py-2.5 text-sm text-[#141413] bg-[#FAF9F6] border border-[#D4D1C7] rounded-lg focus:outline-none focus:border-[#B47B17] focus:bg-white transition-colors resize-y"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-sm font-medium text-[#991B1B]">
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#141413] hover:bg-[#272725] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B17]"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Prepare Quote Request</span>
                      </button>

                      <a
                        href={whatsappSummaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#14532D] border border-[#BBF7D0] bg-[#F0FDF4] hover:bg-[#DCFCE7] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
