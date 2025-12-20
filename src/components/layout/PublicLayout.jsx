import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Mail, Phone, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';
import { COMPANY, CONTACT, NAV_LINKS, FOOTER_LINKS } from '../../config/siteConfig';

// Shared Navigation for public pages
export const PublicNav = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 border-b border-white/10 bg-slate-900/80 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">{COMPANY.name}</span>
                </Link>

                {/* Nav Links - Dynamic from config */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link, idx) => (
                        <Link
                            key={idx}
                            to={link.path}
                            className="text-sm text-slate-300 hover:text-white transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <Link
                        to="/dang-nhap/"
                        className="px-5 py-2.5 text-sm font-medium text-blue-200 hover:text-white transition-colors"
                    >
                        Đăng nhập
                    </Link>
                    <Link
                        to="/dang-ky/"
                        className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-medium rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg shadow-blue-500/30"
                    >
                        Đăng ký miễn phí
                    </Link>
                </div>
            </div>
        </nav>
    );
};

// Shared Footer for public pages
export const PublicFooter = () => {
    return (
        <footer className="relative z-10 border-t border-white/10 bg-slate-900/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Company Info */}
                    <div>
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white">{COMPANY.name}</span>
                        </Link>
                        <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                            {COMPANY.description}
                        </p>
                        <div className="flex gap-3">
                            <a href={CONTACT.social.facebook} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                                <Facebook className="w-4 h-4 text-slate-300" />
                            </a>
                            <a href={CONTACT.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                                <Linkedin className="w-4 h-4 text-slate-300" />
                            </a>
                            <a href={CONTACT.social.twitter} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                                <Twitter className="w-4 h-4 text-slate-300" />
                            </a>
                        </div>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h4 className="font-bold text-white mb-4">Sản phẩm</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            {FOOTER_LINKS.product.map((link, idx) => (
                                <li key={idx}>
                                    <Link to={link.path} className="hover:text-white transition-colors">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h4 className="font-bold text-white mb-4">Hỗ trợ</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            {FOOTER_LINKS.support.map((link, idx) => (
                                <li key={idx}>
                                    <Link to={link.path} className="hover:text-white transition-colors">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-white mb-4">Liên hệ</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-cyan-400" />
                                <span>{CONTACT.email}</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-cyan-400" />
                                <span>{CONTACT.hotline}</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 text-cyan-400 mt-0.5" />
                                <span>{CONTACT.address.full}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-slate-500">
                        {COMPANY.copyright}
                    </p>
                    <div className="flex gap-6 text-sm text-slate-400">
                        {FOOTER_LINKS.legal.map((link, idx) => (
                            <Link key={idx} to={link.path} className="hover:text-white transition-colors">{link.label}</Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

// Layout wrapper for public pages
const PublicLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
                <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl top-1/2 -right-24 animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute w-[400px] h-[400px] bg-violet-500/20 rounded-full blur-3xl bottom-0 left-1/3 animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <PublicNav />

            {/* Spacer for fixed nav */}
            <div className="h-[72px]"></div>

            {/* Page Content */}
            <div className="relative z-10">
                {children}
            </div>

            <PublicFooter />
        </div>
    );
};

export default PublicLayout;
