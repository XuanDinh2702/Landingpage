'use client';

export default function Hero() {
    return (
        <section className="pt-32 pb-20 px-4 bg-pageBg">
            <div className="max-w-7xl mx-auto">
                {/* Content */}
                <div className="space-y-8 max-w-2xl">
                    {/* Supertitle */}
                    <div className="inline-block">
                        <span className="text-sm font-bold text-primary px-4 py-2 bg-slate-200 rounded-full">
                            HỆ SINH THÁI CHUYỂN ĐỔI SỐ TOÀN DIỆN
                        </span>
                    </div>

                    {/* Main Headline */}
                    <h1 className="text-5xl lg:text-6xl font-black text-navy leading-tight">
                        Kiến Tạo Nền Tảng. Đột Phá Doanh Thu Cùng Guru Solutions.
                    </h1>

                    {/* Subtitle */}
                    <p className="text-lg text-slate-600 leading-relaxed">
                        Không chỉ là Marketing. Chúng tôi mang đến hệ sinh thái công nghệ All-in-One giúp doanh nghiệp tối ưu hóa quản lý, tự động hóa quy trình và nâng tầm trải nghiệm khách hàng trong kỷ nguyên số.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <a href="#ecosystem" className="bg-primary hover:opacity-90 text-white font-bold py-4 px-8 rounded-lg transition transform hover:scale-105 text-center inline-block">
                            Khám phá Hệ sinh thái
                        </a>
                        <button className="border-2 border-primary text-primary hover:bg-slate-200 font-bold py-4 px-8 rounded-lg transition text-center">
                            Xem Demo
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
