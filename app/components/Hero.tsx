import { ArrowRightOutlined } from '@ant-design/icons';
import { useLanguage } from '../i18n/LanguageContext';

// Hero.tsx
export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="text-center px-4 sm:px-6 py-12 sm:py-16 bg-[#f9f4eb] border-b border-[#e7dcc4]">
      <div className="text-xs sm:text-sm md:text-base tracking-[0.2em] text-[#8f7c55] mb-4 uppercase font-semibold font-mono">
        {t('heroTitle')}
      </div>
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-[#2f2a23] leading-tight mb-4 px-2">
        {t('heroSubtitle')}
      </h1>
      <p className="text-[#6f6253] text-sm sm:text-base max-w-md mx-auto leading-relaxed mb-8 px-4">
        {t('heroDescription')}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center flex-wrap px-4">
        <button className="inline-flex items-center justify-center gap-2 text-sm px-6 py-3 bg-[#d4c199] text-[#2f2a23] rounded-xl hover:bg-[#c9b27e] transition-all font-semibold shadow-lg shadow-[#d4c199]/30">
          {t('tryFreeButton')}
          <ArrowRightOutlined className="text-base" />
        </button>
        <button className="text-sm px-6 py-3 border border-[#d8c9a4] text-[#9a855e] rounded-xl hover:bg-[#efe7db] transition-colors">
          {t('viewDemo')}
        </button>
      </div>
    </section>
  );
}