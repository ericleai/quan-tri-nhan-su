import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Target, Award, Heart, Zap, Globe, ChevronRight, CheckCircle } from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';
import { ABOUT, STATS, COMPANY } from '../config/siteConfig';

// Icon mapping
const iconMap = {
    Heart,
    Zap,
    Award,
    Users,
    Target,
    Globe,
};

const AboutPage = () => {
    return (
        <PublicLayout>
            {/* Header */}
            <section className="px-6 py-20 text-center">
                <span className="inline-block px-4 py-2 bg-blue-500/20 rounded-full text-sm text-blue-300 mb-4">Về chúng tôi</span>
                <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                    Câu chuyện của <span className="text-cyan-400">{COMPANY.name}</span>
                </h1>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Chúng tôi tin rằng quản lý nhân sự hiệu quả là nền tảng cho sự phát triển bền vững của mọi doanh nghiệp.
                </p>
            </section>

            {/* Mission & Vision */}
            <section className="px-6 pb-20 max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                            <Target className="w-7 h-7 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold mb-4">{ABOUT.mission.title}</h2>
                        <p className="text-slate-400 leading-relaxed">{ABOUT.mission.content}</p>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                        <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6">
                            <Globe className="w-7 h-7 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold mb-4">{ABOUT.vision.title}</h2>
                        <p className="text-slate-400 leading-relaxed">{ABOUT.vision.content}</p>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="px-6 py-20 bg-white/5">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">Giá trị cốt lõi</h2>
                        <p className="text-slate-400">Những nguyên tắc định hướng mọi hoạt động của chúng tôi</p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-6">
                        {ABOUT.values.map((value, idx) => {
                            const IconComponent = iconMap[value.icon];
                            return (
                                <div key={idx} className="text-center p-6">
                                    <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                                        {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
                                    </div>
                                    <h3 className="font-bold mb-2">{value.title}</h3>
                                    <p className="text-sm text-slate-400">{value.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Why HR Pro */}
            <section className="px-6 py-20 max-w-6xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Tại sao chọn {COMPANY.name}?</h2>
                        <div className="space-y-4">
                            {ABOUT.whyChoose.map((item, idx) => (
                                <div key={idx} className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-300">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8 text-center">
                        <div className="text-5xl font-bold mb-2">{STATS.companies}</div>
                        <div className="text-xl text-blue-100 mb-6">{STATS.companiesLabel}</div>
                        <div className="grid grid-cols-2 gap-4 text-left">
                            <div className="bg-white/20 rounded-xl p-4">
                                <div className="text-2xl font-bold">{STATS.employees}</div>
                                <div className="text-sm text-blue-100">{STATS.employeesLabel}</div>
                            </div>
                            <div className="bg-white/20 rounded-xl p-4">
                                <div className="text-2xl font-bold">{STATS.tasks}</div>
                                <div className="text-sm text-blue-100">{STATS.tasksLabel}</div>
                            </div>
                            <div className="bg-white/20 rounded-xl p-4">
                                <div className="text-2xl font-bold">{STATS.uptime}</div>
                                <div className="text-sm text-blue-100">{STATS.uptimeLabel}</div>
                            </div>
                            <div className="bg-white/20 rounded-xl p-4">
                                <div className="text-2xl font-bold">{STATS.rating}</div>
                                <div className="text-sm text-blue-100">{STATS.ratingLabel}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="px-6 py-20 bg-white/5">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-4">Đội ngũ của chúng tôi</h2>
                    <p className="text-slate-400 mb-8">
                        {COMPANY.name} được phát triển bởi những chuyên gia giàu kinh nghiệm trong lĩnh vực
                        HR Tech và phát triển phần mềm, với đam mê tạo ra sản phẩm thực sự hữu ích.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {ABOUT.teams.map((role, idx) => (
                            <div key={idx} className="px-4 py-2 bg-white/10 rounded-full text-sm text-slate-300">
                                {role} Team
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 py-20">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-4">Sẵn sàng trải nghiệm?</h2>
                    <p className="text-slate-400 mb-8">Đăng ký ngay hôm nay và dùng thử miễn phí 30 ngày</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link to="/dang-ky/" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl font-medium hover:from-blue-600 hover:to-cyan-600 shadow-lg">
                            Bắt đầu miễn phí
                            <ChevronRight className="w-5 h-5" />
                        </Link>
                        <Link to="/lien-he/" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 rounded-2xl font-medium hover:bg-white/20 border border-white/20">
                            Liên hệ tư vấn
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
};

export default AboutPage;
