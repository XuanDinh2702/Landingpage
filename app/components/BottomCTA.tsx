'use client';

export default function BottomCTA() {
    return (
        <section className="py-20 px-4 bg-navy text-white">
            <div className="max-w-4xl mx-auto text-center space-y-8">
                {/* Headline */}
                <h2 className="text-5xl font-bold">
                    Sẵn sàng số hóa doanh nghiệp của bạn?
                </h2>

                {/* Description */}
                <p className="text-xl text-slate-200 leading-relaxed">
                    Nhận ngay bản dùng thử miễn phí hoặc liên hệ với chuyên gia của chúng tôi để được tư vấn lộ trình phù hợp nhất.
                </p>

                {/* CTA Button */}
                <div className="pt-4">
                    <button className="bg-primary hover:opacity-90 text-white font-bold py-4 px-10 rounded-lg transition transform hover:scale-105 text-lg">
                        Đặt lịch tư vấn ngay
                    </button>
                </div>
            </div>
        </section>
    );
}
