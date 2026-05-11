// Modules.tsx
import { ReactNode } from "react";
import { useLanguage } from '../i18n/LanguageContext';
import {
  AppstoreOutlined,
  AudioOutlined,
  BellOutlined,
  BarChartOutlined,
  CodeOutlined,
  CrownOutlined,
  MailOutlined,
  PictureOutlined,
  PhoneOutlined,
  ShoppingOutlined,
  StarOutlined,
  CarOutlined,
} from "@ant-design/icons";

// ── Pill ───────────────────────────────────────────────────────────────────────
function Pill({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] text-[#6e6257] bg-[#f1ede4] border border-[#e5dbcc] rounded-full px-3 py-1">
      <span className="text-[#9a855e] text-base">{icon}</span>
      {label}
    </span>
  );
}

// ── ModuleRow ──────────────────────────────────────────────────────────────────
interface ModuleRowProps {
  tagKey: string;
  titleKey: string;
  descKey: string;
  pills: { icon: ReactNode; labelKey: string }[];
  buttonKey: string;
  actionUrl?: string;
  flip?: boolean;
  visual: ReactNode;
}

function ModuleRow({ tagKey, titleKey, descKey, pills, buttonKey, actionUrl, flip = false, visual }: ModuleRowProps) {
  const { t } = useLanguage();

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-2 border-b border-[#e8e3d4] ${flip ? "lg:[direction:rtl]" : ""}`}>
      <div className="[direction:ltr] p-6 sm:p-8 flex flex-col justify-center gap-3 bg-[#faf9f7] lg:border-r border-[#e8e3d4]">
        <span className="inline-block text-[10px] tracking-widest uppercase text-[#a08c5a] bg-[#f4f2ee] border border-[#dbd2ba] rounded px-2 py-1 w-fit font-mono">
          {t(tagKey)}
        </span>
        <h3
          className="text-base sm:text-lg font-semibold text-[#3a342d] leading-snug"
          dangerouslySetInnerHTML={{ __html: t(titleKey) }}
        />
        <p className="text-sm text-[#6e6257] leading-relaxed">{t(descKey)}</p>
        <div className="flex flex-wrap gap-2">
          {pills.map((p, i) => (
            <Pill key={i} icon={p.icon} label={t(p.labelKey)} />
          ))}
        </div>
        <div>
          {actionUrl ? (
            <a
              href={actionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#7c693f] px-4 py-2 text-sm font-semibold text-white transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#6d5a34]"
            >
              {t(buttonKey)}
            </a>
          ) : (
            <span className="inline-flex items-center justify-center rounded-full bg-[#e5dbcc] px-4 py-2 text-sm font-semibold text-[#7f6f5d]">
              {t(buttonKey)}
            </span>
          )}
        </div>
      </div>
      <div className="[direction:ltr] bg-[#f4f2ee] flex items-center justify-center p-4 sm:p-6 min-h-[200px] sm:min-h-[220px]">
        {visual}
      </div>
    </div>
  );
}

// ── Data ───────────────────────────────────────────────────────────────────────
const modules = [
  {
    tagKey: "module1Tag",
    titleKey: "module1Title",
    descKey: "module1Desc",
    pills: [{ icon: <MailOutlined />, labelKey: "module1Pill1" }, { icon: <BarChartOutlined />, labelKey: "module1Pill2" }],
    buttonKey: "moduleButtonVisit",
    actionUrl: "https://gurusolutions.vn/smartmkt",
    flip: false,
    visual: <img src="https://gurusolutions.vn/uploads/images/1778463492704-smtmkt.jpg" alt="Smart Marketing" className="max-w-full max-h-full object-contain transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.03]" />,
  },
  {
    tagKey: "module2Tag",
    titleKey: "module2Title",
    descKey: "module2Desc",
    pills: [{ icon: <AppstoreOutlined />, labelKey: "module2Pill1" }, { icon: <BellOutlined />, labelKey: "module2Pill2" }],
    buttonKey: "moduleButtonVisit",
    actionUrl: "https://uat.gurusolutions.vn/inventory",
    flip: true,
    visual: <img src="https://gurusolutions.vn/uploads/images/1778463492703-inventory.jpg" alt="Inventory" className="max-w-full max-h-full object-contain transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.03]" />,
  },
  {
    tagKey: "module3Tag",
    titleKey: "module3Title",
    descKey: "module3Desc",
    pills: [{ icon: <PhoneOutlined />, labelKey: "module3Pill1" }, { icon: <AudioOutlined />, labelKey: "module3Pill2" }],
    buttonKey: "moduleButtonVisit",
    actionUrl: "https://gurucall.vn/",
    flip: false,
    visual: <img src="https://gurusolutions.vn/uploads/images/1778463492701-callcenter.jpg" alt="Call Center" className="max-w-full max-h-full object-contain transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.03]" />,
  },
  {
    tagKey: "module4Tag",
    titleKey: "module4Title",
    descKey: "module4Desc",
    pills: [{ icon: <ShoppingOutlined />, labelKey: "module4Pill1" }, { icon: <CarOutlined />, labelKey: "module4Pill2" }],
    buttonKey: "moduleButtonComingSoon",
    flip: true,
    visual: <img src="https://gurusolutions.vn/uploads/images/1778463492702-e-commerce.jpg" alt="E-Commerce" className="max-w-full max-h-full object-contain transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.03]" />,
  },
  {
    tagKey: "module5Tag",
    titleKey: "module5Title",
    descKey: "module5Desc",
    pills: [{ icon: <PictureOutlined />, labelKey: "module5Pill1" }, { icon: <CodeOutlined />, labelKey: "module5Pill2" }],
    buttonKey: "moduleButtonComingSoon",
    flip: false,
    visual: <img src="https://gurusolutions.vn/uploads/images/1778463492705-uistudio.jpg" alt="UI Studio" className="max-w-full max-h-full object-contain transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.03]" />,
  },
  {
    tagKey: "module6Tag",
    titleKey: "module6Title",
    descKey: "module6Desc",
    pills: [{ icon: <StarOutlined />, labelKey: "module6Pill1" }, { icon: <CrownOutlined />, labelKey: "module6Pill2" }],
    buttonKey: "moduleButtonVisit",
    actionUrl: "https://loyalty.gurusolutions.vn/",
    flip: true,
    visual: <img src="https://gurusolutions.vn/uploads/images/1778463492703-loyalty.jpg" alt="Loyalty" className="max-w-full max-h-full object-contain transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.03]" />,
  },
];

// ── Section ────────────────────────────────────────────────────────────────────
export default function Modules() {
  const { t } = useLanguage();

  return (
    <section>
      <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#e8e3d4] bg-[#faf9f7]">
        <div className="text-sm tracking-[0.2em] text-[#8f7c55] uppercase font-semibold font-mono">
          {t('modulesLabel')}
        </div>
      </div>
      {modules.map((mod, i) => (
        <ModuleRow key={i} {...mod} />
      ))}
    </section>
  );
}