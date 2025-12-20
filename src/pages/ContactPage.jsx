import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Clock, Facebook, Linkedin, Twitter, CheckCircle } from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';
import { CONTACT } from '../config/siteConfig';

const ContactPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <PublicLayout>
            {/* Header */}
            <section className="px-6 py-20 text-center">
                <span className="inline-block px-4 py-2 bg-cyan-500/20 rounded-full text-sm text-cyan-300 mb-4">Liên hệ</span>
                <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                    Kết nối với <span className="text-cyan-400">HR Pro</span>
                </h1>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Hãy liên hệ với chúng tôi để được tư vấn giải pháp phù hợp cho doanh nghiệp của bạn
                </p>
            </section>

            {/* Content */}
            <section className="px-6 pb-20 max-w-6xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                        {submitted ? (
                            <div className="text-center py-12">
                                <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle className="w-10 h-10 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Đã gửi thành công!</h3>
                                <p className="text-slate-400 mb-6">Chúng tôi sẽ liên hệ lại trong vòng 24h</p>
                                <button onClick={() => setSubmitted(false)} className="text-cyan-400 hover:underline">
                                    Gửi tin nhắn khác
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-2">Họ và tên *</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-cyan-400 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-2">Email *</label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-cyan-400 outline-none"
                                        />
                                    </div>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-2">Số điện thoại</label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-cyan-400 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-2">Công ty</label>
                                        <input
                                            type="text"
                                            value={formData.company}
                                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                            className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-cyan-400 outline-none"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Nội dung *</label>
                                    <textarea
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:border-cyan-400 outline-none resize-none"
                                        placeholder="Mô tả nhu cầu của bạn..."
                                    />
                                </div>
                                <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl font-medium flex items-center justify-center gap-2 hover:from-blue-600 hover:to-cyan-600">
                                    <Send className="w-5 h-5" />
                                    Gửi tin nhắn
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-bold mb-6">Thông tin liên hệ</h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-5 h-5 text-cyan-400" />
                                    </div>
                                    <div>
                                        <p className="font-medium">Email</p>
                                        <p className="text-slate-400">{CONTACT.email}</p>
                                        <p className="text-slate-400">{CONTACT.salesEmail}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Phone className="w-5 h-5 text-cyan-400" />
                                    </div>
                                    <div>
                                        <p className="font-medium">Hotline</p>
                                        <p className="text-slate-400">{CONTACT.hotline}</p>
                                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                                            <Clock className="w-3 h-3" /> {CONTACT.hotlineHours}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-5 h-5 text-cyan-400" />
                                    </div>
                                    <div>
                                        <p className="font-medium">Văn phòng</p>
                                        <p className="text-slate-400">{CONTACT.address.building}</p>
                                        <p className="text-slate-400">{CONTACT.address.street}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Social */}
                        <div>
                            <h3 className="text-xl font-bold mb-4">Theo dõi chúng tôi</h3>
                            <div className="flex gap-3">
                                <a href={CONTACT.social.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
                                    <Facebook className="w-5 h-5" />
                                </a>
                                <a href={CONTACT.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
                                    <Linkedin className="w-5 h-5" />
                                </a>
                                <a href={CONTACT.social.twitter} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
                                    <Twitter className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="bg-slate-700/50 rounded-2xl h-48 flex items-center justify-center">
                            <p className="text-slate-500">🗺️ Bản đồ Google Maps</p>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
};

export default ContactPage;
