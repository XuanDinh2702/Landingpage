// Stats.tsx
const stats = [
  { value: "500+", label: "Doanh nghiệp" },
  { value: "6", label: "Module tích hợp" },
  { value: "99.9%", label: "Uptime" },
  { value: "24/7", label: "Hỗ trợ kỹ thuật" },
];

export default function Stats() {
  return (
    <section className="grid grid-cols-4 border-b border-[#e7dcc4] bg-[#f7efe4]">
      {stats.map((s, i) => (
        <div
          key={i}
          className={`py-5 text-center bg-[#faf6ef] ${i < 3 ? "border-r border-[#e7dcc4]" : ""}`}
        >
          <div className="text-2xl font-bold text-[#8f7c55]">{s.value}</div>
          <div className="text-[11px] text-[#7f6f5d] mt-1">{s.label}</div>
        </div>
      ))}
    </section>
  );
}