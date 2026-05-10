// FAQ.tsx
import { useState } from "react";
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';

const faqs = [
  {
    q: "GuruSolutions phù hợp với quy mô doanh nghiệp nào?",
    a: "GuruSolutions phù hợp với doanh nghiệp từ 10 đến hàng nghìn nhân sự — từ startup đến tập đoàn lớn, đặc biệt tối ưu cho SME Việt Nam.",
  },
  {
    q: "Mất bao lâu để triển khai và onboard?",
    a: "Thông thường triển khai trong 1–2 tuần. Chúng tôi hỗ trợ onboarding 1-1 và setup ban đầu hoàn toàn miễn phí.",
  },
  {
    q: "Có thể dùng từng module riêng lẻ không?",
    a: "Hoàn toàn có thể. Bạn chọn module nào cần dùng trước, rồi mở rộng dần khi có nhu cầu. Không ép gói.",
  },
  {
    q: "Dữ liệu của tôi có được bảo mật không?",
    a: "Dữ liệu được mã hoá end-to-end, lưu trữ trên hạ tầng đạt chuẩn ISO 27001. Không ai ngoài bạn có quyền truy cập.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="px-6 py-8 border-b border-[#e7dcc4] bg-[#fbf8f2]">
      <div className="text-sm tracking-[0.2em] text-[#8f7c55] uppercase font-semibold font-mono mb-5">
        — Câu hỏi thường gặp
      </div>

      <div className="border border-[#e8e3d4] rounded-xl overflow-hidden divide-y divide-[#e8e3d4]">
        {faqs.map((item, i) => (
          <div key={i} className={open === i ? "bg-[#f4f2ee]" : "bg-[#faf9f7]"}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex justify-between items-center px-5 py-4 text-left hover:bg-[#f4f2ee] transition-colors"
            >
              <span className="text-sm font-semibold text-[#3a342d] pr-4">{item.q}</span>
              <span
                className={`text-lg flex-shrink-0 transition-colors ${
                  open === i ? "text-[#c5b38c]" : "text-[#a08c5a]"
                }`}
              >
                {open === i ? <MinusOutlined /> : <PlusOutlined />}
              </span>
            </button>
            {open === i && (
              <div className="px-5 pb-5 text-sm text-[#6e6257] leading-relaxed border-t border-[#e8e3d4] pt-3">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}