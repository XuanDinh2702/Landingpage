// Modules.tsx
import { ReactNode } from "react";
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

// ── SVG Visuals ────────────────────────────────────────────────────────────────
function VisualMarketing() {
  return (
    <svg width="100%" viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="20" width="260" height="150" rx="8" fill="none" stroke="#b59f7b" strokeWidth="0.8" />
      <rect x="55" y="38" width="80" height="7" rx="2" fill="#bfa87b" />
      <rect x="55" y="52" width="120" height="5" rx="2" fill="#e5dbcc" />
      <rect x="55" y="76" width="36" height="60" rx="4" fill="#f4f2e6" />
      <rect x="99" y="76" width="36" height="44" rx="4" fill="#d6c8a0" opacity="0.7" />
      <rect x="143" y="76" width="36" height="76" rx="4" fill="#c5b38c" />
      <rect x="187" y="76" width="36" height="52" rx="4" fill="#ad9872" />
      <rect x="231" y="76" width="36" height="36" rx="4" fill="#8f7c55" />
      <rect x="55" y="148" width="220" height="0.5" fill="#e5dbcc" />
      <rect x="55" y="158" width="220" height="5" rx="2" fill="#f4f2e6" />
    </svg>
  );
}

function VisualInventory() {
  return (
    <svg width="100%" viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="20" width="260" height="60" rx="8" fill="none" stroke="#b59f7b" strokeWidth="0.8" />
      <rect x="56" y="35" width="60" height="6" rx="2" fill="#bfa87b" />
      <rect x="56" y="48" width="180" height="8" rx="4" fill="#f4f2e6" />
      <rect x="56" y="48" width="130" height="8" rx="4" fill="#c5b38c" opacity="0.6" />
      <rect x="56" y="62" width="50" height="5" rx="2" fill="#e5dbcc" />
      <rect x="40" y="96" width="120" height="60" rx="8" fill="none" stroke="#b59f7b" strokeWidth="0.8" />
      <rect x="55" y="108" width="50" height="5" rx="2" fill="#bfa87b" />
      <rect x="55" y="120" width="30" height="20" rx="2" fill="#d6c8a0" opacity="0.5" />
      <rect x="55" y="146" width="70" height="4" rx="2" fill="#e5dbcc" />
      <rect x="180" y="96" width="120" height="60" rx="8" fill="none" stroke="#b59f7b" strokeWidth="0.8" />
      <rect x="195" y="108" width="50" height="5" rx="2" fill="#bfa87b" />
      <rect x="195" y="120" width="30" height="20" rx="2" fill="#f4f2ee" />
      <rect x="195" y="146" width="70" height="4" rx="2" fill="#d6c8a0" />
      <rect x="40" y="172" width="260" height="30" rx="6" fill="#f4f2ee" />
      <rect x="55" y="182" width="80" height="5" rx="2" fill="#e5dbcc" />
      <rect x="265" y="179" width="25" height="12" rx="4" fill="#c5b38c" opacity="0.5" />
    </svg>
  );
}

function VisualCallCenter() {
  return (
    <svg width="100%" viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
      <rect x="80" y="20" width="180" height="180" rx="10" fill="none" stroke="#715f3c" strokeWidth="0.8" />
      <rect x="95" y="38" width="150" height="28" rx="6" fill="#f4f2ee" stroke="#dbd2ba" strokeWidth="0.5" />
      <rect x="106" y="47" width="55" height="5" rx="2" fill="#8a7849" />
      <rect x="106" y="55" width="35" height="4" rx="2" fill="#dbd2ba" />
      <rect x="95" y="74" width="150" height="28" rx="6" fill="#f4f2ee" stroke="#dbd2ba" strokeWidth="0.5" />
      <rect x="106" y="83" width="55" height="5" rx="2" fill="#8a7849" />
      <rect x="106" y="91" width="35" height="4" rx="2" fill="#dbd2ba" />
      <rect x="95" y="110" width="150" height="28" rx="6" fill="#b29e63" opacity="0.2" stroke="#b29e63" strokeWidth="0.5" />
      <rect x="106" y="119" width="55" height="5" rx="2" fill="#5c4d31" />
      <rect x="106" y="127" width="35" height="4" rx="2" fill="#a08c5a" />
      <rect x="95" y="146" width="150" height="28" rx="6" fill="#f4f2ee" stroke="#dbd2ba" strokeWidth="0.5" />
      <rect x="106" y="155" width="55" height="5" rx="2" fill="#8a7849" />
      <rect x="106" y="163" width="35" height="4" rx="2" fill="#dbd2ba" />
    </svg>
  );
}

function VisualEcommerce() {
  return (
    <svg width="100%" viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="18" width="260" height="36" rx="6" fill="none" stroke="#715f3c" strokeWidth="0.8" />
      <rect x="54" y="30" width="35" height="5" rx="2" fill="#8a7849" />
      <rect x="98" y="30" width="35" height="5" rx="2" fill="#dbd2ba" />
      <rect x="142" y="30" width="35" height="5" rx="2" fill="#dbd2ba" />
      <rect x="252" y="26" width="35" height="12" rx="4" fill="#c9bc86" opacity="0.6" />
      <rect x="40" y="64" width="78" height="86" rx="8" fill="none" stroke="#715f3c" strokeWidth="0.8" />
      <rect x="50" y="74" width="58" height="38" rx="4" fill="#e8e3d4" />
      <rect x="50" y="118" width="40" height="5" rx="2" fill="#8a7849" />
      <rect x="50" y="128" width="28" height="10" rx="3" fill="#b29e63" opacity="0.4" />
      <rect x="130" y="64" width="78" height="86" rx="8" fill="none" stroke="#715f3c" strokeWidth="0.8" />
      <rect x="140" y="74" width="58" height="38" rx="4" fill="#dbd2ba" />
      <rect x="140" y="118" width="40" height="5" rx="2" fill="#8a7849" />
      <rect x="140" y="128" width="28" height="10" rx="3" fill="#a08c5a" opacity="0.4" />
      <rect x="220" y="64" width="78" height="86" rx="8" fill="none" stroke="#715f3c" strokeWidth="0.8" />
      <rect x="230" y="74" width="58" height="38" rx="4" fill="#c9bc86" opacity="0.3" />
      <rect x="230" y="118" width="40" height="5" rx="2" fill="#8a7849" />
      <rect x="230" y="128" width="28" height="10" rx="3" fill="#8a7849" opacity="0.4" />
      <rect x="40" y="165" width="260" height="30" rx="6" fill="#f4f2ee" />
      <rect x="55" y="176" width="100" height="5" rx="2" fill="#dbd2ba" />
      <rect x="265" y="172" width="25" height="14" rx="4" fill="#b29e63" opacity="0.6" />
    </svg>
  );
}

function VisualUIStudio() {
  return (
    <svg width="100%" viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="20" width="118" height="84" rx="8" fill="none" stroke="#715f3c" strokeWidth="0.8" />
      <rect x="50" y="30" width="98" height="44" rx="4" fill="#c9bc86" opacity="0.3" />
      <rect x="50" y="82" width="55" height="5" rx="2" fill="#8a7849" />
      <rect x="50" y="92" width="35" height="4" rx="2" fill="#dbd2ba" />
      <rect x="182" y="20" width="118" height="84" rx="8" fill="none" stroke="#b29e63" strokeWidth="1.5" />
      <rect x="192" y="30" width="98" height="44" rx="4" fill="#b29e63" opacity="0.25" />
      <rect x="192" y="82" width="55" height="5" rx="2" fill="#5c4d31" />
      <rect x="192" y="92" width="35" height="4" rx="2" fill="#a08c5a" />
      <rect x="40" y="120" width="118" height="84" rx="8" fill="none" stroke="#715f3c" strokeWidth="0.8" />
      <rect x="50" y="130" width="98" height="44" rx="4" fill="#e8e3d4" />
      <rect x="50" y="182" width="55" height="5" rx="2" fill="#8a7849" />
      <rect x="50" y="192" width="35" height="4" rx="2" fill="#dbd2ba" />
      <rect x="182" y="120" width="118" height="84" rx="8" fill="none" stroke="#715f3c" strokeWidth="0.8" />
      <rect x="192" y="130" width="98" height="44" rx="4" fill="#dbd2ba" opacity="0.5" />
      <rect x="192" y="182" width="55" height="5" rx="2" fill="#8a7849" />
      <rect x="192" y="192" width="35" height="4" rx="2" fill="#dbd2ba" />
    </svg>
  );
}

function VisualLoyalty() {
  return (
    <svg width="100%" viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
      <rect x="95" y="20" width="150" height="180" rx="14" fill="none" stroke="#715f3c" strokeWidth="0.8" />
      <rect x="110" y="38" width="120" height="46" rx="8" fill="#b29e63" opacity="0.2" />
      <rect x="120" y="50" width="50" height="6" rx="2" fill="#5c4d31" />
      <rect x="120" y="62" width="70" height="4" rx="2" fill="#a08c5a" />
      <rect x="120" y="70" width="28" height="8" rx="4" fill="#b29e63" />
      <rect x="110" y="96" width="36" height="36" rx="6" fill="#f4f2ee" />
      <rect x="118" y="106" width="20" height="4" rx="2" fill="#dbd2ba" />
      <rect x="118" y="114" width="14" height="10" rx="2" fill="#c9bc86" />
      <rect x="152" y="96" width="36" height="36" rx="6" fill="#f4f2ee" />
      <rect x="160" y="106" width="20" height="4" rx="2" fill="#dbd2ba" />
      <rect x="160" y="114" width="14" height="10" rx="2" fill="#a08c5a" />
      <rect x="194" y="96" width="36" height="36" rx="6" fill="#f4f2ee" />
      <rect x="202" y="106" width="20" height="4" rx="2" fill="#dbd2ba" />
      <rect x="202" y="114" width="14" height="10" rx="2" fill="#8a7849" />
      <rect x="110" y="144" width="120" height="8" rx="4" fill="#e8e3d4" />
      <rect x="110" y="144" width="85" height="8" rx="4" fill="#b29e63" opacity="0.7" />
      <rect x="110" y="160" width="120" height="5" rx="2" fill="#e8e3d4" />
      <rect x="110" y="172" width="80" height="5" rx="2" fill="#e8e3d4" />
      <rect x="110" y="184" width="50" height="5" rx="2" fill="#e8e3d4" />
    </svg>
  );
}

// ── ModuleRow ──────────────────────────────────────────────────────────────────
interface ModuleRowProps {
  tag: string;
  title: string;
  desc: string;
  pills: { icon: ReactNode; label: string }[];
  flip?: boolean;
  visual: ReactNode;
}

function ModuleRow({ tag, title, desc, pills, flip = false, visual }: ModuleRowProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 border-b border-[#e8e3d4] ${flip ? "md:[direction:rtl]" : ""}`}>
      <div className="[direction:ltr] p-8 flex flex-col justify-center gap-3 bg-[#faf9f7] md:border-r border-[#e8e3d4]">
        <span className="inline-block text-[10px] tracking-widest uppercase text-[#a08c5a] bg-[#f4f2ee] border border-[#dbd2ba] rounded px-2 py-1 w-fit font-mono">
          {tag}
        </span>
        <h3
          className="text-lg font-semibold text-[#3a342d] leading-snug"
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <p className="text-sm text-[#6e6257] leading-relaxed">{desc}</p>
        <div className="flex flex-wrap gap-2">
          {pills.map((p, i) => (
            <Pill key={i} icon={p.icon} label={p.label} />
          ))}
        </div>
      </div>
      <div className="[direction:ltr] bg-[#f4f2ee] flex items-center justify-center p-6 min-h-[220px]">
        {visual}
      </div>
    </div>
  );
}

// ── Data ───────────────────────────────────────────────────────────────────────
const modules = [
  {
    tag: "01 — Smart Marketing",
    title: "Tiếp thị thông minh,<br/>tự động hoá toàn diện",
    desc: "Quản lý chiến dịch đa kênh, phân tích hành vi khách hàng theo thời gian thực. Tự động gửi đúng thông điệp đến đúng người.",
    pills: [{ icon: <MailOutlined />, label: "Email campaign" }, { icon: <BarChartOutlined />, label: "Analytics" }],
    flip: false,
    visual: <VisualMarketing />,
  },
  {
    tag: "02 — Inventory",
    title: "Kho hàng minh bạch,<br/>không bao giờ thiếu hụt",
    desc: "Theo dõi tồn kho thời gian thực trên nhiều kho. Cảnh báo thông minh khi sắp hết, tự động tạo đơn nhập.",
    pills: [{ icon: <AppstoreOutlined />, label: "Multi-warehouse" }, { icon: <BellOutlined />, label: "Auto-reorder" }],
    flip: true,
    visual: <VisualInventory />,
  },
  {
    tag: "03 — Call Center",
    title: "Tổng đài thống nhất,<br/>chăm sóc không bỏ sót",
    desc: "Quản lý toàn bộ cuộc gọi từ một giao diện. Ghi âm, phân tích chất lượng và đo hiệu suất đội ngũ tự động.",
    pills: [{ icon: <PhoneOutlined />, label: "Inbound / Outbound" }, { icon: <AudioOutlined />, label: "AI phân tích" }],
    flip: false,
    visual: <VisualCallCenter />,
  },
  {
    tag: "04 — E-Commerce",
    title: "Bán hàng online<br/>không giới hạn kênh",
    desc: "Quản lý đơn từ website, Shopee, Lazada, TikTok Shop trong một nơi. Đồng bộ tồn kho tức thì, xử lý đơn tự động.",
    pills: [{ icon: <ShoppingOutlined />, label: "Đa sàn" }, { icon: <CarOutlined />, label: "Vận chuyển" }],
    flip: true,
    visual: <VisualEcommerce />,
  },
  {
    tag: "05 — UI Studio",
    title: "Giao diện chuẩn thương hiệu<br/>từ thư viện template",
    desc: "Thư viện template chuyên nghiệp theo từng ngành. Tuỳ biến nhanh, xuất code sạch, không cần designer riêng.",
    pills: [{ icon: <PictureOutlined />, label: "Template library" }, { icon: <CodeOutlined />, label: "Export code" }],
    flip: false,
    visual: <VisualUIStudio />,
  },
  {
    tag: "06 — Loyalty",
    title: "Giữ chân khách hàng<br/>bằng trải nghiệm cá nhân hoá",
    desc: "Tích điểm, phân hạng thành viên, voucher cá nhân hoá. Tăng tỷ lệ quay lại và giá trị vòng đời khách hàng.",
    pills: [{ icon: <StarOutlined />, label: "Tích điểm" }, { icon: <CrownOutlined />, label: "Phân hạng" }],
    flip: true,
    visual: <VisualLoyalty />,
  },
];

// ── Section ────────────────────────────────────────────────────────────────────
export default function Modules() {
  return (
    <section>
      <div className="px-6 py-5 border-b border-[#e8e3d4] bg-[#faf9f7]">
        <div className="text-sm tracking-[0.2em] text-[#8f7c55] uppercase font-semibold font-mono">
          — Hệ sinh thái 6 module
        </div>
      </div>
      {modules.map((mod, i) => (
        <ModuleRow key={i} {...mod} />
      ))}
    </section>
  );
}