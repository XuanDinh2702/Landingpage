// Partners.tsx
const partners = ["Partner A", "Partner B", "Partner C", "Partner D", "Partner E", "Partner F"];

export default function Partners() {
  return (
    <section className="px-6 py-8 border-b border-[#e7dcc4] bg-[#fbf8f2]">
      <div className="text-sm tracking-[0.2em] text-[#8f7c55] uppercase font-semibold font-mono mb-5">
        — Đối tác & Khách hàng tin dùng
      </div>
      <div className="flex gap-3 flex-wrap items-center">
        {partners.map((p) => (
          <div
            key={p}
            className="border border-[#e5dbcc] rounded-lg px-5 py-2.5 text-xs text-[#7f6f5d] bg-[#f7f2e7] hover:bg-[#efe7db] hover:border-[#c5b38c] hover:text-[#5c4d31] transition-all cursor-pointer"
          >
            {p}
          </div>
        ))}
      </div>
    </section>
  );
}