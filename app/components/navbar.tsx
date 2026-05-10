import { ArrowRightOutlined } from '@ant-design/icons';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '../i18n/LanguageContext';

// Navbar.tsx
export default function Navbar() {
  const { t } = useLanguage();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-[#f5f0e6] border-b border-[#e7dcc4]">
      <img
        src="https://gurusolutions.vn/_next/image?url=%2Fimages%2Flogo-guruu.png&w=640&q=75"
        alt="GuruSolutions"
        className="h-8 w-auto object-contain"
      />
      <div className="flex items-center gap-4">
        <LanguageSelector />
        <button className="inline-flex items-center gap-2 text-xs px-4 py-2 bg-[#d4c199] text-[#362f25] rounded-lg hover:bg-[#c5b485] transition-all font-semibold">
          {t('tryFree')}
          <ArrowRightOutlined className="text-base" />
        </button>
      </div>
    </nav>
  );
}