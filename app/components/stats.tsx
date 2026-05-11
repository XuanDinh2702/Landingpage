// Stats.tsx
import { useLanguage } from '../i18n/LanguageContext';

const stats = [
  { value: "500+", labelKey: "stat1Title" },
  { value: "6", labelKey: "stat2Title" },
  { value: "99.9%", labelKey: "stat3Title" },
  { value: "24/7", labelKey: "stat4Title" },
];

export default function Stats() {
  const { t } = useLanguage();

  return (
    <section className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#e7dcc4] bg-[#f7efe4]">
      {stats.map((s, i) => (
        <div
          key={i}
          className={`py-5 text-center bg-[#faf6ef] ${i % 2 === 0 ? "border-r border-[#e7dcc4]" : ""} ${i >= 2 ? "sm:border-t border-[#e7dcc4]" : ""}`}
        >
          <div className="text-2xl font-bold text-[#8f7c55]">{s.value}</div>
          <div className="text-[11px] text-[#7f6f5d] mt-1">{t(s.labelKey)}</div>
        </div>
      ))}
    </section>
  );
}