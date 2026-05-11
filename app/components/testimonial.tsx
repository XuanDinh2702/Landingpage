// Testimonials.tsx
import { useLanguage } from '../i18n/LanguageContext';

const testimonials = [
  {
    quoteKey: "testimonial1",
    nameKey: "testimonial1Author",
    roleKey: "testimonial1Role",
  },
  {
    quoteKey: "testimonial2",
    nameKey: "testimonial2Author",
    roleKey: "testimonial2Role",
  },
  {
    quoteKey: "testimonial3",
    nameKey: "testimonial3Author",
    roleKey: "testimonial3Role",
  },
];

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="px-4 sm:px-6 py-6 sm:py-8 border-b border-[#e7dcc4] bg-[#fbf8f2]">
      <div className="text-sm tracking-[0.2em] text-[#8f7c55] uppercase font-semibold font-mono mb-4 sm:mb-6">
        {t('testimonialsLabel')}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
        {testimonials.slice(0, 2).map((testimonial, i) => (
          <div
            key={i}
            className="p-4 sm:p-5 border-l-[3px] border-[#c5b38c] bg-[#f7f2e7] rounded-r-xl"
          >
            <p className="text-sm text-[#6e6257] leading-relaxed mb-3 italic">
              "{t(testimonial.quoteKey)}"
            </p>
            <div className="text-xs font-semibold text-[#3a342d]">
              {t(testimonial.nameKey)}
              <span className="text-[#7f6f5d] font-normal"> — {t(testimonial.roleKey)}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 sm:p-5 border-l-[3px] border-[#c5b38c] bg-[#f7f2e7] rounded-r-xl">
        <p className="text-sm text-[#6e6257] leading-relaxed mb-3 italic">
          "{t(testimonials[2].quoteKey)}"
        </p>
        <div className="text-xs font-semibold text-[#3a342d]">
          {t(testimonials[2].nameKey)}
          <span className="text-[#7f6f5d] font-normal"> — {t(testimonials[2].roleKey)}</span>
        </div>
      </div>
    </section>
  );
}