'use client';

interface EcosystemCard {
    title: string;
    description: string;
    link: string;
    icon: string;
    color: string;
    url?: string;
}

const ecosystemCards: EcosystemCard[] = [
    {
        title: "Tối Ưu Chiến Dịch Marketing",
        description: "Quản lý nội dung mạng xã hội, tự động hóa phễu bán hàng và tối ưu hóa chi phí quảng cáo (Ads) trên một nền tảng duy nhất.",
        link: "Đến trang Guru MKT →",
        icon: "📊",
        color: "bg-blue-50",
        url: "https://gurusolutions.vn",
    },
    {
        title: "Giữ Chân Khách Hàng Bền Vững",
        description: "Nền tảng xây dựng chương trình thẻ thành viên, tích điểm, đổi quà giúp tăng tỷ lệ quay lại và nâng tầm giá trị thương hiệu.",
        link: "Khám phá Loyalty →",
        icon: "💳",
        color: "bg-purple-50",
        url: "https://loyalty.gurusolutions.vn/",
    },
    {
        title: "Tổng Đài & Họp Trực Tuyến",
        description: "Giải pháp kết nối không khoảng cách. Hỗ trợ họp nhóm từ xa chuyên nghiệp và quản lý cuộc gọi chăm sóc khách hàng hiệu quả.",
        link: "Đến trang Guru Call →",
        icon: "📞",
        color: "bg-green-50",
        url: "https://gurucall.vn/home",
    },
    {
        title: "Dịch Vụ Cung Cấp Tài Nguyên IT",
        description: "Phân phối các giải pháp phần mềm, tài khoản công nghệ, dịch vụ AI và các công cụ số thiết yếu bảo mật cao.",
        link: "Mua sắm tại Guru Tech →",
        icon: "🛠️",
        color: "bg-red-50",
        url: "https://gurusolutions.vn/tech",
    },
    {
        title: "Tối Ưu Hóa Chuỗi Cung Ứng",
        description: "Quản lý xuất-nhập-tồn theo thời gian thực. Giảm thiểu thất thoát và cảnh báo bổ sung hàng hóa tự động bằng công nghệ mã vạch/AI.",
        link: "Giải pháp Kho Hàng →",
        icon: "📦",
        color: "bg-pink-50",
        url: "https://gurusolutions.vn/inventory",
    },
    {
        title: "Thấu Hiểu Bằng Dữ Liệu",
        description: "Báo cáo trực quan, theo dõi hành vi khách hàng và đưa ra quyết định kinh doanh chiến lược dựa trên dữ liệu thực.",
        link: "Giải pháp CRM & Data →",
        icon: "📈",
        color: "bg-indigo-50",
        url: "https://gurusolutions.vn/CRM",
    },
];

export default function CoreEcosystem() {
    return (
        <section className="py-20 px-4 bg-pageBg" id="ecosystem">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-5xl font-bold text-navy">
                        Mảnh Ghép Hoàn Hảo Cho Mọi Điểm Chạm Doanh Nghiệp
                    </h2>
                    <p className="text-xl text-slate-600">
                        Tích hợp liền mạch. Quản lý tập trung. Dễ dàng mở rộng theo quy mô của bạn.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {ecosystemCards.map((card, index) => (
                        <div
                            key={index}
                            className={`${card.color} p-8 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 border border-slate-100`}
                        >
                            {/* Icon with Primary color background */}
                            <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center text-2xl mb-6">
                                {card.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-navy mb-3">
                                {card.title}
                            </h3>

                            {/* Description */}
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                {card.description}
                            </p>

                            {/* Link/Button */}
                            <a
                                href={card.url || "#"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary font-semibold hover:opacity-80 transition inline-flex items-center"
                            >
                                {card.link}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
