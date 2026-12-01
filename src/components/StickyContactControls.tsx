import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_NUMBERS } from '../data/signageData';

export function StickyContactControls() {
  const primaryPhone = PHONE_NUMBERS[0];
  const whatsappUrl = `https://wa.me/${primaryPhone.whatsapp}?text=${encodeURIComponent(
    'Hello Sree Thirumala 3D Boards, I would like to enquire about 3D boards / name plates.',
  )}`;

  return (
    <>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sree Thirumala 3D Boards on WhatsApp"
        className="fixed bottom-[68px] right-4 md:bottom-6 md:right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-lg border border-[#14532D]/20 transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="text-sm font-semibold hidden sm:inline">WhatsApp</span>
      </a>

      <div
        role="region"
        aria-label="Mobile quick call bar"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-13 bg-[#141413] border-t border-[#27272A] px-3 flex items-center justify-between gap-2"
      >
        <a
          href={primaryPhone.tel}
          className="flex-1 h-10 inline-flex items-center justify-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-[#141413] text-sm font-bold rounded-lg transition-colors whitespace-nowrap"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call Now · {primaryPhone.number}</span>
        </a>

        <a
          href="#contact"
          className="h-10 px-3.5 inline-flex items-center justify-center text-xs font-semibold text-white border border-[#3F3F46] rounded-lg whitespace-nowrap shrink-0"
        >
          All Numbers
        </a>
      </div>
    </>
  );
}
