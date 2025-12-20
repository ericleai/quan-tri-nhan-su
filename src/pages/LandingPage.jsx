import React from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight, Users, FolderKanban, BarChart3, CheckCircle,
    Shield, Coffee, Star, ChevronRight, Play,
    Award, TrendingUp, Clock, Heart
} from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';
import { COMPANY, STATS, FEATURES, BENEFITS, TESTIMONIALS, PRICING } from '../config/siteConfig';

// Icon mapping
const iconMap = {
    Users,
    FolderKanban,
    BarChart3,
    CheckCircle,
    Coffee,
    Shield,
    TrendingUp,
    Clock,
    Heart,
    Award,
};

const LandingPage = () => {
    return (
        <PublicLayout>
            {/* Hero Section */}
            <section className="relative z-10 px-6 py-20 max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 text-sm text-blue-300 mb-6">
                            <Star className="w-4 h-4 fill-current" />
                            <span>{COMPANY.tagline}</span>
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                            Quản lý nhân sự
                            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent"> thông minh</span>
                            <br />hiệu quả hơn
                        </h1>
                        <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                            {COMPANY.description}
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/dang-ky/"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-2xl hover:from-blue-600 hover:to-cyan-600 transition-all shadow-xl shadow-blue-500/30 group"
                            >
                                Bắt đầu miễn phí
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <button
                                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-medium rounded-2xl hover:bg-white/20 transition-all border border-white/20"
                            >
                                <Play className="w-5 h-5" />
                                Xem demo
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex items-center gap-6 mt-10 pt-8 border-t border-white/10">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 border-2 border-slate-900 flex items-center justify-center text-xs font-bold">
                                        {String.fromCharCode(64 + i)}
                                    </div>
                                ))}
                            </div>
                            <div>
                                <div className="flex items-center gap-1 text-yellow-400">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                                </div>
                                <p className="text-xs text-slate-400 mt-0.5">{STATS.rating} từ {STATS.ratingCount}</p>
                            </div>
                        </div>
                    </div>

                    {/* Hero Dashboard Preview */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-2xl"></div>
                        <div className="relative bg-slate-800/50 backdrop-blur-xl rounded-3xl border border-white/10 p-6 shadow-2xl">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                    <span className="text-xs text-slate-400 ml-2">dashboard.hrpro.vn</span>
                                </div>
                                <div className="grid grid-cols-4 gap-3">
                                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl">
                                        <div className="text-2xl font-bold">24</div>
                                        <div className="text-xs text-blue-100">Nhân sự</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-violet-500 to-violet-600 p-3 rounded-xl">
                                        <div className="text-2xl font-bold">8</div>
                                        <div className="text-xs text-violet-100">Dự án</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-3 rounded-xl">
                                        <div className="text-2xl font-bold">156</div>
                                        <div className="text-xs text-emerald-100">Tasks</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-3 rounded-xl">
                                        <div className="text-2xl font-bold">92%</div>
                                        <div className="text-xs text-amber-100">Đúng hạn</div>
                                    </div>
                                </div>
                                <div className="bg-slate-700/50 rounded-xl p-4">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm font-medium">Hiệu suất Team</span>
                                        <span className="text-xs text-slate-400">Tháng này</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs w-20">SEO Team</span>
                                            <div className="flex-1 h-2 bg-slate-600 rounded-full overflow-hidden">
                                                <div className="h-full w-[85%] bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
                                            </div>
                                            <span className="text-xs font-bold text-cyan-400">85%</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs w-20">Content</span>
                                            <div className="flex-1 h-2 bg-slate-600 rounded-full overflow-hidden">
                                                <div className="h-full w-[72%] bg-gradient-to-r from-violet-400 to-purple-400 rounded-full"></div>
                                            </div>
                                            <span className="text-xs font-bold text-violet-400">72%</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs w-20">Account</span>
                                            <div className="flex-1 h-2 bg-slate-600 rounded-full overflow-hidden">
                                                <div className="h-full w-[90%] bg-gradient-to-r from-emerald-400 to-green-400 rounded-full"></div>
                                            </div>
                                            <span className="text-xs font-bold text-emerald-400">90%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="relative z-10 px-6 py-16 border-y border-white/10 bg-white/5 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { value: STATS.companies, label: STATS.companiesLabel, icon: Award },
                        { value: STATS.employees, label: STATS.employeesLabel, icon: Users },
                        { value: STATS.tasks, label: STATS.tasksLabel, icon: CheckCircle },
                        { value: STATS.uptime, label: STATS.uptimeLabel, icon: Shield }
                    ].map((stat, idx) => (
                        <div key={idx} className="text-center">
                            <stat.icon className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                            <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">{stat.value}</div>
                            <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="relative z-10 px-6 py-20 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-2 bg-blue-500/20 rounded-full text-sm text-blue-300 mb-4">Tính năng</span>
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                        Mọi thứ bạn cần trong <span className="text-cyan-400">một nền tảng</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Công cụ toàn diện giúp tối ưu quy trình quản lý nhân sự và nâng cao hiệu suất team
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {FEATURES.map((feature, idx) => {
                        const IconComponent = iconMap[feature.icon];
                        return (
                            <div key={idx} className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:border-white/20 hover:-translate-y-1">
                                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                                    {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                                </div>
                                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Benefits Section */}
            <section id="benefits" className="relative z-10 px-6 py-20 bg-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="inline-block px-4 py-2 bg-emerald-500/20 rounded-full text-sm text-emerald-300 mb-4">Lợi ích</span>
                            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                                Tại sao chọn <span className="text-cyan-400">{COMPANY.name}?</span>
                            </h2>
                            <div className="space-y-4">
                                {BENEFITS.map((item, idx) => {
                                    const IconComponent = iconMap[item.icon];
                                    return (
                                        <div key={idx} className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                                            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                                                {IconComponent && <IconComponent className="w-5 h-5 text-white" />}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-white">{item.title}</h4>
                                                <p className="text-sm text-slate-400">{item.description}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8 text-center">
                                <div className="text-6xl font-bold mb-2">{PRICING.trialDays}</div>
                                <div className="text-xl text-blue-100 mb-4">Ngày dùng thử miễn phí</div>
                                <p className="text-blue-200 text-sm mb-6">{PRICING.trialNote}</p>
                                <Link to="/dang-ky/" className="inline-block w-full py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors">
                                    Đăng ký ngay
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section id="testimonials" className="relative z-10 px-6 py-20 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-2 bg-violet-500/20 rounded-full text-sm text-violet-300 mb-4">Đánh giá</span>
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                        Khách hàng <span className="text-cyan-400">nói gì?</span>
                    </h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    {TESTIMONIALS.map((item, idx) => (
                        <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                            <div className="flex items-center gap-1 text-yellow-400 mb-4">
                                {Array(item.rating).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                            </div>
                            <p className="text-slate-300 text-sm mb-6 italic">"{item.content}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center font-bold">
                                    {item.avatar}
                                </div>
                                <div>
                                    <div className="font-medium text-white">{item.name}</div>
                                    <div className="text-xs text-slate-400">{item.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative z-10 px-6 py-20 max-w-7xl mx-auto">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
                    <div className="relative">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                            Sẵn sàng nâng cao hiệu suất?
                        </h2>
                        <p className="text-blue-100 mb-8 max-w-xl mx-auto">
                            Tham gia cùng {STATS.companies} doanh nghiệp đã tin tưởng sử dụng {COMPANY.name}
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to="/dang-ky/" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all shadow-xl group">
                                Đăng ký miễn phí
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/dang-nhap/" className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 text-white font-medium rounded-2xl hover:bg-white/30 transition-all border border-white/30">
                                Đăng nhập
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
};

export default LandingPage;
