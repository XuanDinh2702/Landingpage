import { ArrowRightOutlined } from '@ant-design/icons';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '../i18n/LanguageContext';

// Navbar.tsx
export default function Navbar() {
  const { t } = useLanguage();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 bg-[#f5f0e6] border-b border-[#e7dcc4]">
      <img
        src="https://gurucall.vn/logo-guru.png"
        alt="GuruSolutions"
        className="h-8 sm:h-10 w-auto object-contain"
      />
      <div className="flex items-center gap-2 sm:gap-4">
        <LanguageSelector />
        <button className="inline-flex items-center gap-2 text-xs px-3 sm:px-4 py-2 bg-[#d4c199] text-[#362f25] rounded-lg hover:bg-[#c5b485] transition-all font-semibold">
          {t('tryFree')}
          <ArrowRightOutlined className="text-sm sm:text-base" />
        </button>
      </div>
    </nav>
  );
}