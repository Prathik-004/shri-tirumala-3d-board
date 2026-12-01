import { useState } from 'react';
import { ArrowUpRight, Moon, Phone, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, PHONE_NUMBERS } from '../data/signageData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const primaryPhone = PHONE_NUMBERS[0];
  const [nightModePreview, setNightModePreview] = useState(true);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0D0E11] text-[#FAF9F6] pt-6 pb-10 sm:pt-8 sm:pb-12 border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.14)_0%,rgba(13,14,17,0)_70%)]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <p className="text-xs font-medium text-[#F59E0B] tracking-wide mb-3">
              Hosabasavanapura · Krishnarajapuram, Bengaluru
            </p>

            <h1 className="font-display text-[clamp(2rem,3.4vw,3.15rem)] font-bold tracking-tight leading-[1.08] text-white text-balance mb-4">
              Illuminated{' '}
              <span className="bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-[#D97706] bg-clip-text text-transparent">
                3D boards
              </span>{' '}
              &amp; architectural metal lettering
            </h1>

            <p className="text-sm sm:text-base text-[#C7C5BD] leading-relaxed mb-6">
              Custom 3D LED fascia boards, mirror gold titanium, brushed brass, stainless steel
              letters, and bilingual Kannada–English house name plates fabricated in
              Krishnarajapuram.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#141413] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Request Board Quote
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={primaryPhone.tel}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white border border-white/20 hover:border-white/50 hover:bg-white/5 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                <span>Call {primaryPhone.display}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div
              className={`rounded-xl overflow-hidden border transition-all duration-300 bg-[#090A0C] ${
                nightModePreview
                  ? 'border-[#F59E0B]/40 shadow-[0_0_50px_-15px_rgba(245,158,11,0.35)]'
                  : 'border-white/15'
              }`}
            >
              <div className="w-full aspect-[858/401] bg-[#090A0C] overflow-hidden">
                <ResilientImage
                  src={BUSINESS_INFO.shopBoardImage}
                  fallbackSrc={BUSINESS_INFO.shopBoardFallback}
                  alt="Full illuminated storefront board of Sree Thirumala 3D Boards in Krishnarajapuram showing 3D LED boards, gold titanium, steel and brass letters, and house name plates"
                  className={`w-full h-full object-cover object-center transition-all duration-300 ${
                    nightModePreview
                      ? 'brightness-105 contrast-105 saturate-110'
                      : 'brightness-115 contrast-95 saturate-90'
                  }`}
                  fallbackLabel="Sree Thirumala 3D Boards Storefront"
                />
              </div>

              <div className="px-4 py-3 bg-[#141519] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#FCD34D]">
                    Workshop Fascia · Krishnarajapuram
                  </p>
                  <p className="text-xs text-[#D4D4D8] truncate">
                    3D LED Boards · Gold Titanium, Steel &amp; Brass Letters · House Name Plates
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0D0E11] border border-white/15 shrink-0">
                  <button
                    type="button"
                    onClick={() => setNightModePreview(true)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      nightModePreview
                        ? 'bg-[#F59E0B] text-[#141413]'
                        : 'text-[#D4D4D8] hover:text-white'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Night Glow</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNightModePreview(false)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      !nightModePreview
                        ? 'bg-white text-[#141413]'
                        : 'text-[#D4D4D8] hover:text-white'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Daylight</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
              {BUSINESS_INFO.googleRating} / 5
            </p>
            <p className="text-xs sm:text-sm text-[#A1A1AA] mt-0.5">
              Rated across {BUSINESS_INFO.reviewCount} Google reviews
            </p>
          </div>
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
              9 AM – 9 PM
            </p>
            <p className="text-xs sm:text-sm text-[#A1A1AA] mt-0.5">Open all 7 days in IST</p>
          </div>
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
              5 Crafts
            </p>
            <p className="text-xs sm:text-sm text-[#A1A1AA] mt-0.5">
              3D LED, Brass, Titanium &amp; Name Plates
            </p>
          </div>
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-white">K.R. Puram</p>
            <p className="text-xs sm:text-sm text-[#A1A1AA] mt-0.5">Hosabasavanapura, Bengaluru</p>
          </div>
        </div>
      </div>
    </section>
  );
}
