// Footer.tsx
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row justify-between items-center gap-3 bg-[#efe7db] border-t border-[#e7dcc4]">
      <div className="text-[10px] tracking-[0.2em] text-[#7f6f5d] font-mono uppercase">
        {t('footerCopyright')}
      </div>
      <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
        {[
          { key: 'footerPrivacy', label: t('footerPrivacy') },
          { key: 'footerTerms', label: t('footerTerms') },
          { key: 'footerSitemap', label: t('footerSitemap') }
        ].map((item) => (
          <span
            key={item.key}
            className="text-[11px] text-[#7f6f5d] cursor-pointer hover:text-[#9a855e] transition-colors"
          >
            {item.label}
          </span>
        ))}
      </div>
    </footer>
  );
}