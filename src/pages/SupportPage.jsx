import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Headphones, MessageCircle, Mail, Phone, Clock, Search, ChevronDown, HelpCircle } from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';
import { SUPPORT_FAQ, SUPPORT_CHANNELS } from '../config/siteConfig';

// Icon mapping
const iconMap = {
    MessageCircle,
    Mail,
    Phone,
};

const SupportPage = () => {
    const [openFaq, setOpenFaq] = useState(null);

    return (
        <PublicLayout>
            {/* Header */}
            <section className="px-6 py-20 text-center">
                <span className="inline-block px-4 py-2 bg-violet-500/20 rounded-full text-sm text-violet-300 mb-4">
                    <Headphones className="w-4 h-4 inline mr-2" />
                    Trung tâm hỗ trợ
                </span>
                <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                    Chúng tôi <span className="text-cyan-400">sẵn sàng giúp đỡ</span>
                </h1>
                <p className="text-slate-400 max-w-2xl mx-auto mb-8">
                    Tìm câu trả lời nhanh chóng hoặc liên hệ trực tiếp với đội ngũ hỗ trợ của chúng tôi
                </p>

                {/* Search */}
                <div className="max-w-2xl mx-auto relative">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Mô tả vấn đề của bạn..."
                        className="w-full bg-white/10 border border-white/20 rounded-2xl pl-14 pr-6 py-4 text-white placeholder-slate-400 focus:border-cyan-400 outline-none"
                    />
                </div>
            </section>

            {/* Contact Channels */}
            <section className="px-6 pb-20 max-w-4xl mx-auto">
                <div className="grid md:grid-cols-3 gap-6">
                    {SUPPORT_CHANNELS.map((ch, idx) => {
                        const IconComponent = iconMap[ch.icon];
                        return (
                            <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors cursor-pointer">
                                <div className={`w-14 h-14 bg-gradient-to-br ${ch.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                                    {IconComponent && <IconComponent className="w-7 h-7 text-white" />}
                                </div>
                                <h3 className="font-bold text-lg mb-1">{ch.title}</h3>
                                <p className="text-slate-300 text-sm mb-2">{ch.description}</p>
                                <p className="text-xs text-slate-500 flex items-center justify-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {ch.availability}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* FAQ */}
            <section className="px-6 py-20 bg-white/5">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">
                        <HelpCircle className="w-8 h-8 inline mr-2 text-cyan-400" />
                        Câu hỏi thường gặp
                    </h2>
                    <div className="space-y-3">
                        {SUPPORT_FAQ.map((faq, idx) => (
                            <div
                                key={idx}
                                className="bg-white/5 border border-white/10 rounded-xl overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5"
                                >
                                    <span className="font-medium">{faq.question}</span>
                                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                                </button>
                                {openFaq === idx && (
                                    <div className="px-6 pb-4 text-sm text-slate-400 border-t border-white/10 pt-4">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 py-20">
                <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12">
                    <h2 className="text-2xl font-bold mb-4">Vẫn cần trợ giúp?</h2>
                    <p className="text-blue-100 mb-6">Gửi ticket và chúng tôi sẽ phản hồi trong vòng 24h</p>
                    <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors">
                        Gửi yêu cầu hỗ trợ
                    </button>
                </div>
            </section>
        </PublicLayout>
    );
};

export default SupportPage;
