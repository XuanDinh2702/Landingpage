// Testimonials.tsx
const testimonials = [
  {
    quote:
      "GuruSolutions giúp Hương Vân Cát phát triển UI studio và e-commerce một cách chuyên nghiệp. Giao diện đẹp, dễ sử dụng và tăng tỷ lệ chuyển đổi khách hàng đáng kể.",
    name: "Nguyễn Thành Đạt",
    role: "Trưởng phòng kinh doanh của Hương Vân Cát",
  },
  {
    quote:
      "Chương trình loyalty từ GuruSolutions giúp Quang Thành Phát giữ chân khách hàng hiệu quả. Tỷ lệ khách quay lại tăng 50% sau khi triển khai.",
    name: "Trần Quang Thành",
    role: "CEO Quang Thành Phát Co",
  },
  {
    quote:
      "Quản lý inventory và smart marketing của GuruSolutions giúp Trầm Hương Mộc Phúc Duyên tối ưu hóa kho hàng và chạy chiến dịch marketing tự động, tiết kiệm thời gian và chi phí.",
    name: "Tố Huỳnh",
    role: "CEO của Trầm Hương Mộc Phúc Duyên",
  },
];

export default function Testimonials() {
  return (
    <section className="px-6 py-8 border-b border-[#e7dcc4] bg-[#fbf8f2]">
      <div className="text-sm tracking-[0.2em] text-[#8f7c55] uppercase font-semibold font-mono mb-6">
        — Khách hàng nói gì
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {testimonials.slice(0, 2).map((t, i) => (
          <div
            key={i}
            className="p-5 border-l-[3px] border-[#c5b38c] bg-[#f7f2e7] rounded-r-xl"
          >
            <p className="text-sm text-[#6e6257] leading-relaxed mb-3 italic">
              "{t.quote}"
            </p>
            <div className="text-xs font-semibold text-[#3a342d]">
              {t.name}
              <span className="text-[#7f6f5d] font-normal"> — {t.role}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-5 border-l-[3px] border-[#c5b38c] bg-[#f7f2e7] rounded-r-xl">
        <p className="text-sm text-[#6e6257] leading-relaxed mb-3 italic">
          "{testimonials[2].quote}"
        </p>
        <div className="text-xs font-semibold text-[#3a342d]">
          {testimonials[2].name}
          <span className="text-[#7f6f5d] font-normal"> — {testimonials[2].role}</span>
        </div>
      </div>
    </section>
  );
}