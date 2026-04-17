'use client';

interface Benefit {
    icon: string;
    title: string;
    description: string;
}

const benefits: Benefit[] = [
    {
        icon: "⚡",
        title: "Vận Hành Liền Mạch",
        description: "Dữ liệu từ Marketing, Kho hàng đến Chăm sóc khách hàng được đồng bộ hóa hoàn toàn.",
    },
    {
        icon: "🛡️",
        title: "Bảo Mật Tối Đa",
        description: "Hạ tầng điện toán đám mây an toàn, mã hóa dữ liệu theo tiêu chuẩn quốc tế.",
    },
    {
        icon: "🧩",
        title: "Giao Diện Trực Quan",
        description: "Trải nghiệm UI/UX được tinh chỉnh tối ưu, thân thiện và dễ dàng thao tác cho mọi nhân sự.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="py-20 px-4 bg-pageBg">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold text-navy">
                        Sức Mạnh Của Sự Tích Hợp Đồng Bộ
                    </h2>
                </div>

                {/* Benefits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="text-center space-y-4">
                            {/* Icon */}
                            <div className="inline-block text-6xl">
                                {benefit.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl font-bold text-navy">
                                {benefit.title}
                            </h3>

                            {/* Description */}
                            <p className="text-slate-600 leading-relaxed">
                                {benefit.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
