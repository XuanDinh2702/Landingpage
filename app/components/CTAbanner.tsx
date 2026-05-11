import { ArrowRightOutlined } from '@ant-design/icons';
import { useLanguage } from '../i18n/LanguageContext';

// CTABanner.tsx
export default function CTABanner() {
  const { t } = useLanguage();

  return (
    <section className="px-4 sm:px-6 py-8 sm:py-10 border-b border-[#e7dcc4] bg-[#f8f2e8] flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 flex-wrap">
      <div className="text-center sm:text-left">
        <div className="text-lg sm:text-xl font-semibold text-[#2f2a23] mb-1">
          {t('ctaTitle')}
        </div>
        <div className="text-sm text-[#8f7c55]">
          {t('ctaDesc')}
        </div>
      </div>
      <button className="inline-flex items-center justify-center gap-2 text-sm px-6 py-3 bg-[#d4c199] text-[#2f2a23] rounded-xl hover:bg-[#c9b27e] transition-all font-semibold shadow-lg shadow-[#d4c199]/40 flex-shrink-0">
        {t('ctaButton')}
        <ArrowRightOutlined className="text-base" />
      </button>
    </section>
  );
}