'use client';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white py-16 px-4">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                {/* Column 1 - Logo & Contact */}
                <div className="space-y-4">
                    <div className="flex items-center space-x-2 mb-6">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-yellow-400 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">G</span>
                        </div>
                        <span className="font-bold text-lg">Guru Solutions</span>
                    </div>
                    <div className="space-y-2 text-slate-300">
                        <p><strong>📍 Địa chỉ:</strong> TP. Hồ Chí Minh, Việt Nam</p>
                        <p><strong>📞 Hotline:</strong> +84 90 123 4567</p>
                        <p><strong>📧 Email:</strong> support@gurusolutions.vn</p>
                    </div>
                </div>

                {/* Column 2 - Ecosystem Links */}
                <div className="space-y-4">
                    <h4 className="font-bold text-lg mb-6">Hệ Sinh Thái</h4>
                    <ul className="space-y-2 text-slate-300">
                        <li><a href="#" className="hover:text-primary transition">Guru Inventory</a></li>
                        <li><a href="#" className="hover:text-primary transition">Guru Loyalty</a></li>
                        <li><a href="#" className="hover:text-primary transition">Guru Call</a></li>
                        <li><a href="#" className="hover:text-primary transition">Guru Tech</a></li>
                        <li><a href="#" className="hover:text-primary transition">Guru MKT</a></li>
                        <li><a href="#" className="hover:text-primary transition">Guru CRM & Data</a></li>
                    </ul>
                </div>

                {/* Column 3 - Resources */}
                <div className="space-y-4">
                    <h4 className="font-bold text-lg mb-6">Tài Nguyên</h4>
                    <ul className="space-y-2 text-slate-300">
                        <li><a href="#" className="hover:text-primary transition">Blog</a></li>
                        <li><a href="#" className="hover:text-primary transition">Hướng dẫn sử dụng (Docs)</a></li>
                        <li><a href="#" className="hover:text-primary transition">Chính sách bảo mật</a></li>
                        <li><a href="#" className="hover:text-primary transition">Điều khoản dịch vụ</a></li>
                        <li><a href="#" className="hover:text-primary transition">Liên hệ</a></li>
                    </ul>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
                <p>&copy; 2024 Guru Solutions. All rights reserved. | Designed with ❤️ for businesses</p>
            </div>
        </footer>
    );
}
