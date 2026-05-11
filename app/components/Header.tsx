'use client';

export default function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 bg-pageBg shadow-md z-50">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center space-x-2">
                    <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-primary to-yellow-400 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-base sm:text-lg">G</span>
                    </div>
                    <span className="font-bold text-base sm:text-lg text-navy">Guru Solutions</span>
                </div>

                {/* Navigation Menu */}
                {/* <div className="hidden md:flex items-center space-x-8">
                    <a href="#ecosystem" className="text-slate-700 hover:text-primary transition">Hệ Sinh Thái</a>
                    <a href="#features" className="text-slate-700 hover:text-primary transition">Tính Năng</a>
                    <a href="#social" className="text-slate-700 hover:text-primary transition">Cộng Đồng</a>
                    <a href="#contact" className="text-slate-700 hover:text-primary transition">Liên Hệ</a>
                </div> */}

                {/* CTA Button */}
                <div className="flex items-center space-x-3 sm:space-x-4">
                    <button className="bg-primary hover:opacity-90 text-white font-bold py-2 px-4 sm:px-6 rounded-lg transition transform hover:scale-105 text-sm sm:text-base">
                        Liên hệ tư vấn
                    </button>
                </div>
            </nav>
        </header>
    );
}
