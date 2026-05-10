import { useLanguage } from '../i18n/LanguageContext';

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 bg-[#f0ebe1] rounded-lg p-1">
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 text-xs font-semibold rounded transition-all ${
          language === 'en'
            ? 'bg-[#d4c199] text-[#362f25]'
            : 'bg-transparent text-[#8f7c55] hover:text-[#362f25]'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('vi')}
        className={`px-3 py-1 text-xs font-semibold rounded transition-all ${
          language === 'vi'
            ? 'bg-[#d4c199] text-[#362f25]'
            : 'bg-transparent text-[#8f7c55] hover:text-[#362f25]'
        }`}
      >
        VN
      </button>
    </div>
  );
}
