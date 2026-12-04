import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/kostData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="scroll-mt-16 py-2xl md:py-3xl border-b border-dark-outline">
      <div className="max-w-3xl mx-auto px-lg">
        <div className="mb-xl">
          <span className="font-mono text-mono-sm uppercase text-brand-accent block mb-xs">
            Pertanyaan Umum
          </span>
          <h2 className="font-headline text-headline-lg text-dark-on-surface text-balance">
            Informasi sewa &amp; ketentuan
          </h2>
        </div>

        <div className="divide-y divide-dark-outline border-y border-dark-outline">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-lg">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                  className="group w-full flex items-center justify-between gap-lg text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
                >
                  <span className="font-headline text-title-md leading-snug text-dark-on-surface group-hover:text-brand-accent transition-colors duration-150">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 stroke-[1.5] text-dark-on-surface-muted group-hover:text-dark-on-surface transition-transform duration-150 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="pt-sm pr-xl text-body-md leading-relaxed text-dark-on-surface-muted max-w-[65ch]">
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
