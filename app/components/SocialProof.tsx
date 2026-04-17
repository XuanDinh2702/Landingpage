'use client';

export default function SocialProof() {
    const socialMedias = [
        { name: "Facebook", icon: "📘" },
        { name: "Google", icon: "🔍" },
        { name: "TikTok", icon: "🎵" },
        { name: "Instagram", icon: "📷" },
        { name: "Threads", icon: "🧵" },
        { name: "YouTube", icon: "📺" },
    ];

    return (
        <section className="py-16 px-4 bg-pageBg" id="social">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-2xl font-bold text-slate-600 mb-8">
                    Kết nối với chúng tôi trên <span className="text-navy">các nền tảng xã hội</span>
                </h2>

                {/* Social Media Links */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
                    {socialMedias.map((social, i) => (
                        <div key={i} className="bg-white p-6 rounded-lg shadow-sm flex items-center justify-center h-20 hover:shadow-md transition cursor-pointer">
                            <div className="text-center">
                                <div className="text-3xl mb-2">{social.icon}</div>
                                <div className="text-slate-600 font-semibold text-sm">{social.name}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
