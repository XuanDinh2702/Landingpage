// FAQ.tsx
import { useState } from "react";
import { useLanguage } from '../i18n/LanguageContext';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';

const faqs = [
  {
    qKey: "faq1Question",
    aKey: "faq1Answer",
  },
  {
    qKey: "faq2Question",
    aKey: "faq2Answer",
  },
  {
    qKey: "faq3Question",
    aKey: "faq3Answer",
  },
  {
    qKey: "faq4Question",
    aKey: "faq4Answer",
  },
];

export default function FAQ() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="px-4 sm:px-6 py-6 sm:py-8 border-b border-[#e7dcc4] bg-[#fbf8f2]">
      <div className="text-sm tracking-[0.2em] text-[#8f7c55] uppercase font-semibold font-mono mb-4 sm:mb-5">
        {t('faqLabel')}
      </div>

      <div className="border border-[#e8e3d4] rounded-xl overflow-hidden divide-y divide-[#e8e3d4]">
        {faqs.map((item, i) => (
          <div key={i} className={open === i ? "bg-[#f4f2ee]" : "bg-[#faf9f7]"}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex justify-between items-center px-4 sm:px-5 py-3 sm:py-4 text-left hover:bg-[#f4f2ee] transition-colors"
            >
              <span className="text-sm font-semibold text-[#3a342d] pr-4">{t(item.qKey)}</span>
              <span
                className={`text-base sm:text-lg flex-shrink-0 transition-colors ${
                  open === i ? "text-[#c5b38c]" : "text-[#a08c5a]"
                }`}
              >
                {open === i ? <MinusOutlined /> : <PlusOutlined />}
              </span>
            </button>
            {open === i && (
              <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-sm text-[#6e6257] leading-relaxed border-t border-[#e8e3d4] pt-3">
                {t(item.aKey)}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}