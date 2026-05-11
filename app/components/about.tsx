import { CalendarOutlined, TeamOutlined, EnvironmentOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useLanguage } from '../i18n/LanguageContext';

// About.tsx
const aboutItems = [
  {
    icon: <CalendarOutlined className="text-[#9a855e] text-xl" />,
    titleKey: "stat1Title",
    subKey: "stat1Sub",
  },
  {
    icon: <TeamOutlined className="text-[#9a855e] text-xl" />,
    titleKey: "stat2Title",
    subKey: "stat2Sub",
  },
  {
    icon: <EnvironmentOutlined className="text-[#9a855e] text-xl" />,
    titleKey: "stat3Title",
    subKey: "stat3Sub",
  },
  {
    icon: <CheckCircleOutlined className="text-[#9a855e] text-xl" />,
    titleKey: "stat4Title",
    subKey: "stat4Sub",
  },
];

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 border-b border-[#e7dcc4] bg-[#fbf8f2]">
      {/* Left */}
      <div className="p-6 sm:p-8 lg:border-r border-[#e7dcc4] flex flex-col justify-center gap-3">
        <div className="text-sm tracking-[0.2em] text-[#8f7c55] uppercase font-semibold font-mono">
          {t('aboutLabel')}
        </div>
        <h2 className="text-lg sm:text-xl font-semibold text-[#3a342d] leading-snug">
          {t('aboutTitle')}
        </h2>
        <p className="text-sm text-[#6e6257] leading-relaxed">
          {t('aboutDesc1')}
        </p>
        <p className="text-sm text-[#6e6257] leading-relaxed">
          {t('aboutDesc2')}
        </p>
      </div>

      {/* Right */}
      <div className="p-6 sm:p-8 bg-[#f7f2e7] flex flex-col gap-3 sm:gap-4">
        {aboutItems.map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-xl bg-[#f4ede2] border border-[#e7dcc4] flex items-center justify-center flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <div className="text-sm font-semibold text-[#3a342d]">{t(item.titleKey)}</div>
              <div className="text-xs text-[#7f6f5d] mt-0.5">{t(item.subKey)}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}