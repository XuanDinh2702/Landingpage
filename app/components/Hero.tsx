import { ArrowRightOutlined } from '@ant-design/icons';

// Hero.tsx
export default function Hero() {
  return (
    <section className="text-center px-6 py-16 bg-[#f9f4eb] border-b border-[#e7dcc4]">
      <div className="text-sm md:text-base tracking-[0.2em] text-[#8f7c55] mb-4 uppercase font-semibold font-mono">
        GuruSolutions — 2024
      </div>
      <h1 className="text-4xl md:text-5xl font-semibold text-[#2f2a23] leading-tight mb-4">
        Vận hành thông minh hơn.<br />
        <span className="text-[#9a855e]">Tăng trưởng bền vững hơn.</span>
      </h1>
      <p className="text-[#6f6253] text-sm max-w-md mx-auto leading-relaxed mb-8">
        Hệ sinh thái phần mềm quản trị doanh nghiệp toàn diện —&nbsp;
        <span className="text-[#c9bc86] font-semibold">6 module liên thông</span>, một nền tảng duy nhất.
      </p>
      <div className="flex gap-3 justify-center flex-wrap">
        <button className="inline-flex items-center justify-center gap-2 text-sm px-6 py-3 bg-[#d4c199] text-[#2f2a23] rounded-xl hover:bg-[#c9b27e] transition-all font-semibold shadow-lg shadow-[#d4c199]/30">
          Dùng thử miễn phí
          <ArrowRightOutlined className="text-base" />
        </button>
        <button className="text-sm px-6 py-3 border border-[#d8c9a4] text-[#9a855e] rounded-xl hover:bg-[#efe7db] transition-colors">
          Xem demo
        </button>
      </div>
    </section>
  );
}