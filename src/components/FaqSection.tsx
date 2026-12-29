import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/catalog';
import type { FaqItem } from '../types';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const [category, setCategory] = useState<'Wszystkie' | FaqItem['category']>('Wszystkie');

  const categories: ('Wszystkie' | FaqItem['category'])[] = [
    'Wszystkie',
    'Dyskrecja',
    'Części i Moduły',
    'Hurt B2B',
    'Materiały',
  ];

  const items = category === 'Wszystkie' ? FAQS : FAQS.filter((f) => f.category === category);

  return (
    <section id="faq" className="py-14 sm:py-20 bg-[#F2F0EC]/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1F3A3D] font-medium mb-2">
            Najczęstsze pytania
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141416]">
            Wszystko o dystrybucji, pakowaniu i gwarancji
          </h2>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#141416] text-white border-[#141416]'
                  : 'bg-white text-[#5C5A55] border-[#E4E1DB] hover:border-[#141416]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-[#E4E1DB] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#C25B38] shrink-0">
                      {item.category}
                    </span>
                    <span className="font-display text-sm sm:text-base font-medium text-[#141416]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#8A867E] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#141416]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-sm text-[#5C5A55] leading-relaxed border-t border-[#E4E1DB]/60 pt-3 animate-fade-in">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
