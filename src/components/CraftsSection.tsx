import { useState } from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';
import { CRAFT_CATEGORIES, CRAFTS, type CraftFilter } from '../data/signageData';

interface CraftsSectionProps {
  onSelectCraftForQuote: (craftTitle: string) => void;
}

interface FinishOption {
  id: string;
  label: string;
  craftMatch: string;
  materialNote: string;
  textClass: string;
  swatchClass: string;
  glowClass: string;
}

const FINISH_OPTIONS: FinishOption[] = [
  {
    id: 'gold-titanium',
    label: 'Gold Titanium',
    craftMatch: 'Gold Titanium, Brass & Steel Letters',
    materialNote: 'Mirror-polished PVD gold titanium face · Rustproof 304 steel core',
    textClass:
      'bg-gradient-to-b from-[#FEF08A] via-[#F59E0B] to-[#92400E] bg-clip-text text-transparent',
    swatchClass: 'bg-gradient-to-br from-[#FEF08A] via-[#D97706] to-[#78350F]',
    glowClass: 'drop-shadow-[0_0_22px_rgba(245,158,11,0.55)]',
  },
  {
    id: 'brushed-brass',
    label: 'Brushed Brass',
    craftMatch: 'Gold Titanium, Brass & Steel Letters',
    materialNote: 'Hand-grained satin architectural brass · Timeless heritage warmth',
    textClass:
      'bg-gradient-to-b from-[#FDE68A] via-[#CA8A04] to-[#713F12] bg-clip-text text-transparent',
    swatchClass: 'bg-gradient-to-br from-[#FDE68A] via-[#B47B17] to-[#713F12]',
    glowClass: 'drop-shadow-[0_0_20px_rgba(234,179,8,0.45)]',
  },
  {
    id: 'stainless-steel',
    label: '304 Steel',
    craftMatch: 'Gold Titanium, Brass & Steel Letters',
    materialNote: 'Marine-grade 304 brushed stainless steel · Crisp daylight legibility',
    textClass:
      'bg-gradient-to-b from-[#FFFFFF] via-[#D4D4D8] to-[#71717A] bg-clip-text text-transparent',
    swatchClass: 'bg-gradient-to-br from-white via-[#D4D4D8] to-[#52525B]',
    glowClass: 'drop-shadow-[0_0_22px_rgba(255,255,255,0.42)]',
  },
  {
    id: 'warm-acrylic',
    label: '3D LED Acrylic',
    craftMatch: '3D LED & Acrylic Fascia Boards',
    materialNote: 'Cast translucent acrylic box letter · Uniform front-lit & halo LED spread',
    textClass: 'text-[#FFFBEB]',
    swatchClass: 'bg-gradient-to-br from-[#FFFBEB] via-[#FDE68A] to-[#F59E0B]',
    glowClass: 'drop-shadow-[0_0_26px_rgba(251,191,36,0.7)]',
  },
];

export function CraftsSection({ onSelectCraftForQuote }: CraftsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CraftFilter>('All Crafts');
  const [selectedFinish, setSelectedFinish] = useState<FinishOption>(FINISH_OPTIONS[0]);
  const [haloEnabled, setHaloEnabled] = useState(true);
  const [previewText, setPreviewText] = useState('SREE THIRUMALA');

  const visibleCrafts =
    activeFilter === 'All Crafts'
      ? CRAFTS
      : CRAFTS.filter((craft) => craft.category === activeFilter);

  return (
    <section id="crafts" className="py-14 sm:py-20 border-b border-[#E5E3DC] bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#6B6B64] mb-2">Fabrication &amp; Signage</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#141413] text-balance">
              Signage engineered for Bengaluru streets and homes
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter signage categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFECE4] rounded-lg self-start"
          >
            {CRAFT_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B17] ${
                    isActive
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#52524D] hover:text-[#141413]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Material & Backlight Studio */}
        <div className="mb-10 rounded-xl overflow-hidden border border-[#E5E3DC] bg-[#121316] text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between min-h-[210px] bg-[radial-gradient(circle_at_50%_40%,#1F2128_0%,#111215_85%)] border-b lg:border-b-0 lg:border-r border-white/10">
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-xs font-medium text-[#D4D4D8]">
                  Interactive Finish &amp; Halo Preview
                </span>
                <button
                  type="button"
                  onClick={() => setHaloEnabled((prev) => !prev)}
                  aria-pressed={haloEnabled}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F59E0B] ${
                    haloEnabled
                      ? 'bg-[#F59E0B] text-[#141413]'
                      : 'bg-white/10 text-[#D4D4D8] hover:text-white'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{haloEnabled ? 'Backlit Halo: On' : 'Backlit Halo: Off'}</span>
                </button>
              </div>

              <div className="py-4 text-center select-none overflow-hidden">
                <p
                  className={`font-display text-3xl sm:text-5xl font-bold tracking-[0.06em] uppercase break-words transition-all duration-200 ${
                    selectedFinish.textClass
                  } ${haloEnabled ? selectedFinish.glowClass : ''}`}
                >
                  {previewText.trim() || 'SREE THIRUMALA'}
                </p>
              </div>

              <p className="text-xs text-[#A1A1AA] text-center mt-4">
                {selectedFinish.materialNote}
              </p>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5 bg-[#17181C]">
              <div>
                <label
                  htmlFor="specimen-text"
                  className="block text-xs font-medium text-[#D4D4D8] mb-2"
                >
                  Test Your Shop or House Name
                </label>
                <input
                  id="specimen-text"
                  type="text"
                  maxLength={28}
                  value={previewText}
                  onChange={(e) => setPreviewText(e.target.value)}
                  placeholder="Type your board text..."
                  className="w-full px-3.5 py-2.5 text-sm text-white bg-[#0D0E11] border border-white/15 rounded-lg focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <p className="text-xs font-medium text-[#D4D4D8] mb-2.5">Select Material Finish</p>
                <div className="grid grid-cols-2 gap-2">
                  {FINISH_OPTIONS.map((finish) => {
                    const isSelected = selectedFinish.id === finish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setSelectedFinish(finish)}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-left text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-white/10 border-[#F59E0B] text-white'
                            : 'bg-[#0D0E11]/60 border-white/10 text-[#C7C5BD] hover:border-white/30'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-3.5 h-3.5 rounded-sm shrink-0 ${finish.swatchClass}`}
                        />
                        <span className="truncate">{finish.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectCraftForQuote(selectedFinish.craftMatch)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#141413] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Quote in {selectedFinish.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCrafts.map((craft, idx) => {
            const spanClass =
              activeFilter === 'All Crafts' && (craft.featured || idx === 0)
                ? 'lg:col-span-2'
                : 'lg:col-span-1';

            return (
              <motion.article
                key={craft.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`${spanClass} bg-white border border-[#E5E3DC] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#B47B17]/60 transition-colors`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#6B6B64] mb-3">
                    <span>
                      {craft.index} · {craft.category}
                    </span>
                    <span className="font-mono tabular-nums">{craft.turnaround}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#141413] tracking-tight mb-3">
                    {craft.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#4A4A44] leading-relaxed mb-4">
                    {craft.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F0EEE8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#5C5C55]">{craft.specs}</p>
                  <button
                    type="button"
                    onClick={() => onSelectCraftForQuote(craft.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#996711] hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B17] rounded-sm"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
