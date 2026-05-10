import { ArrowRightOutlined } from '@ant-design/icons';

// CTABanner.tsx
export default function CTABanner() {
  return (
    <section className="px-6 py-10 border-b border-[#e7dcc4] bg-[#f8f2e8] flex items-center justify-between gap-6 flex-wrap">
      <div>
        <div className="text-xl font-semibold text-[#2f2a23] mb-1">
          Bắt đầu ngay hôm nay
        </div>
        <div className="text-sm text-[#8f7c55]">
          Dùng thử 14 ngày miễn phí · Không cần thẻ tín dụng · Hỗ trợ onboarding 1-1
        </div>
      </div>
      <button className="inline-flex items-center justify-center gap-2 text-sm px-6 py-3 bg-[#d4c199] text-[#2f2a23] rounded-xl hover:bg-[#c9b27e] transition-all font-semibold shadow-lg shadow-[#d4c199]/40 flex-shrink-0">
        Dùng thử miễn phí
        <ArrowRightOutlined className="text-base" />
      </button>
    </section>
  );
}