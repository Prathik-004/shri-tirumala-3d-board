import { Phone } from 'lucide-react';
import { BUSINESS_INFO, PHONE_NUMBERS } from '../data/signageData';

export function Navbar() {
  const primaryPhone = PHONE_NUMBERS[0];

  return (
    <header className="md:sticky md:top-0 z-30 bg-[#0D0E11]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#FAF9F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] rounded-sm"
        >
          {BUSINESS_INFO.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8B6AE]"
        >
          <a
            href="#crafts"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] rounded-sm"
          >
            Crafts
          </a>
          <a
            href="#reviews"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] rounded-sm"
          >
            Work &amp; Reviews
          </a>
          <a
            href="#visit-shop"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] rounded-sm"
          >
            Visit Shop
          </a>
          <a
            href="#contact"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] rounded-sm"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={primaryPhone.tel}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#141413] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span className="font-mono tabular-nums">{primaryPhone.display}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
