import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Play, FileText, Zap, Users, FolderKanban, Coffee, ChevronRight } from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';
import { GUIDE_CATEGORIES, GUIDE_VIDEOS } from '../config/siteConfig';

// Icon mapping
const iconMap = {
    Zap,
    Users,
    FolderKanban,
    Coffee,
};

const GuidePage = () => {
    return (
        <PublicLayout>
            {/* Header */}
            <section className="px-6 py-20 text-center">
                <span className="inline-block px-4 py-2 bg-emerald-500/20 rounded-full text-sm text-emerald-300 mb-4">
                    <BookOpen className="w-4 h-4 inline mr-2" />
                    Hướng dẫn sử dụng
                </span>
                <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                    Tài liệu & <span className="text-cyan-400">Hướng dẫn</span>
                </h1>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Tìm hiểu cách sử dụng HR Pro một cách hiệu quả nhất với các hướng dẫn chi tiết và video tutorial.
                </p>
            </section>

            {/* Search */}
            <section className="px-6 pb-12">
                <div className="max-w-2xl mx-auto">
                    <input
                        type="text"
                        placeholder="Tìm kiếm hướng dẫn..."
                        className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder-slate-400 focus:border-cyan-400 outline-none"
                    />
                </div>
            </section>

            {/* Categories */}
            <section className="px-6 pb-20 max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-6">
                    {GUIDE_CATEGORIES.map((cat, idx) => {
                        const IconComponent = iconMap[cat.icon];
                        return (
                            <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                                        {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">{cat.title}</h3>
                                        <p className="text-sm text-slate-400">{cat.description}</p>
                                    </div>
                                </div>
                                <ul className="space-y-2">
                                    {cat.articles.map((article, i) => (
                                        <li key={i}>
                                            <a href="#" className="flex items-center gap-2 text-sm text-slate-300 hover:text-cyan-400 py-2 border-b border-white/5">
                                                <FileText className="w-4 h-4" />
                                                {article}
                                                <ChevronRight className="w-4 h-4 ml-auto" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Video Tutorials */}
            <section className="px-6 py-20 bg-white/5">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">
                        <Play className="w-8 h-8 inline mr-2 text-cyan-400" />
                        Video hướng dẫn
                    </h2>
                    <div className="grid md:grid-cols-4 gap-6">
                        {GUIDE_VIDEOS.map((video, idx) => (
                            <div key={idx} className="bg-slate-800/50 rounded-2xl overflow-hidden hover:scale-105 transition-transform cursor-pointer">
                                <div className="aspect-video bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
                                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                                        <Play className="w-8 h-8 text-white fill-current" />
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h4 className="font-medium mb-1">{video.title}</h4>
                                    <p className="text-xs text-slate-400">{video.duration}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 py-20">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-2xl font-bold mb-4">Cần hỗ trợ thêm?</h2>
                    <p className="text-slate-400 mb-6">Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giúp đỡ bạn</p>
                    <Link to="/ho-tro/" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl font-medium hover:from-blue-600 hover:to-cyan-600">
                        Liên hệ hỗ trợ
                        <ChevronRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
};

export default GuidePage;
