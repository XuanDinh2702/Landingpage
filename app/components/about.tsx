import { CalendarOutlined, TeamOutlined, EnvironmentOutlined, CheckCircleOutlined } from '@ant-design/icons';

// About.tsx
const aboutItems = [
  {
    icon: <CalendarOutlined className="text-[#9a855e] text-xl" />,
    title: "Thành lập 2024",
    sub: "2 năm đồng hành cùng doanh nghiệp Việt",
  },
  {
    icon: <TeamOutlined className="text-[#9a855e] text-xl" />,
    title: "Đội ngũ hơn 10 thành viên chuyên nghiệp",
    sub: "Kỹ sư, designer và chuyên gia vận hành",
  },
  {
    icon: <EnvironmentOutlined className="text-[#9a855e] text-xl" />,
    title: "TP.HCM",
    sub: "Hỗ trợ trực tiếp, không chỉ online",
  },
  {
    icon: <CheckCircleOutlined className="text-[#9a855e] text-xl" />,
    title: "Được tin dùng bởi doanh nghiệp",
    sub: "Cam kết chất lượng và hỗ trợ tận tình",
  },
];

export default function About() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 border-b border-[#e7dcc4] bg-[#fbf8f2]">
      {/* Left */}
      <div className="p-8 md:border-r border-[#e7dcc4] flex flex-col justify-center gap-3">
        <div className="text-sm tracking-[0.2em] text-[#8f7c55] uppercase font-semibold font-mono">
          — Về chúng tôi
        </div>
        <h2 className="text-xl font-semibold text-[#3a342d] leading-snug">
          Được xây dựng bởi những người hiểu doanh nghiệp Việt
        </h2>
        <p className="text-sm text-[#6e6257] leading-relaxed">
          GuruSolutions ra đời từ bài toán thực tế — hầu hết doanh nghiệp vừa và nhỏ đang dùng
          4–6 phần mềm rời rạc, dữ liệu không liên thông, vận hành tốn kém.
        </p>
        <p className="text-sm text-[#6e6257] leading-relaxed">
          Chúng tôi xây dựng một hệ sinh thái duy nhất — nơi marketing, kho vận, bán hàng và
          chăm sóc khách hàng hoạt động như một cỗ máy đồng bộ.
        </p>
      </div>

      {/* Right */}
      <div className="p-8 bg-[#f7f2e7] flex flex-col gap-4">
        {aboutItems.map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#f4ede2] border border-[#e7dcc4] flex items-center justify-center flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <div className="text-sm font-semibold text-[#3a342d]">{item.title}</div>
              <div className="text-xs text-[#7f6f5d] mt-0.5">{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}