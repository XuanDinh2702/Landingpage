// Footer.tsx
export default function Footer() {
  return (
    <footer className="px-6 py-5 flex justify-between items-center flex-wrap gap-3 bg-[#efe7db] border-t border-[#e7dcc4]">
      <div className="text-[10px] tracking-[0.2em] text-[#7f6f5d] font-mono uppercase">
        © 2024 GuruSolutions. All rights reserved.
      </div>
      <div className="flex gap-4">
        {["Chính sách bảo mật", "Điều khoản sử dụng", "Sitemap"].map((item) => (
          <span
            key={item}
            className="text-[11px] text-[#7f6f5d] cursor-pointer hover:text-[#9a855e] transition-colors"
          >
            {item}
          </span>
        ))}
      </div>
    </footer>
  );
}