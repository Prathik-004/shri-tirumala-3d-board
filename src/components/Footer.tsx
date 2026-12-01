import { BUSINESS_INFO, PHONE_NUMBERS } from '../data/signageData';

export function Footer() {
  return (
    <footer className="bg-[#121316] text-[#D4D4D8] border-t border-[#27272A] pb-20 md:pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#27272A]">
          <div>
            <p className="font-display text-lg font-bold text-white">{BUSINESS_INFO.name}</p>
            <p className="text-sm text-[#A1A1AA] mt-1">{BUSINESS_INFO.fullAddress}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a href="#crafts" className="hover:text-white transition-colors whitespace-nowrap">
              Crafts
            </a>
            <a href="#reviews" className="hover:text-white transition-colors whitespace-nowrap">
              Work &amp; Reviews
            </a>
            <a href="#visit-shop" className="hover:text-white transition-colors whitespace-nowrap">
              Visit Shop
            </a>
            <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap">
              Contact &amp; Map
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>{BUSINESS_INFO.hoursLabel}</p>
          <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
            {PHONE_NUMBERS.map((phone) => (
              <a
                key={phone.number}
                href={phone.tel}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {phone.number}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
