import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import PublicLayout from '../components/layout/PublicLayout';
import { PRICING, PRICING_FAQ } from '../config/siteConfig';

const PricingPage = () => {
    return (
        <PublicLayout>
            {/* Header */}
            <section className="px-6 py-20 text-center">
                <span className="inline-block px-4 py-2 bg-blue-500/20 rounded-full text-sm text-blue-300 mb-4">Bảng giá</span>
                <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                    Chọn gói phù hợp với <span className="text-cyan-400">doanh nghiệp bạn</span>
                </h1>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Bắt đầu miễn phí, nâng cấp khi cần. Không cam kết dài hạn, hủy bất cứ lúc nào.
                </p>
            </section>

            {/* Pricing Cards */}
            <section className="px-6 pb-20 max-w-6xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8">
                    {PRICING.plans.map((plan, idx) => (
                        <div key={idx} className={`relative bg-white/5 backdrop-blur border rounded-3xl p-8 ${plan.popular ? 'border-cyan-400 scale-105' : 'border-white/10'}`}>
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full text-sm font-bold text-white">
                                    Phổ biến nhất
                                </div>
                            )}
                            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                            <p className="text-slate-400 text-sm mb-6">{plan.description}</p>
                            <div className="mb-8">
                                <span className="text-4xl font-bold">{plan.price}</span>
                                <span className="text-slate-400 text-sm">{plan.period}</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {plan.features.map((f, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-slate-300">
                                        <Check className="w-5 h-5 text-cyan-400" />
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to="/dang-ky/"
                                className={`w-full py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${plan.popular ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600' : 'bg-white/10 text-white hover:bg-white/20'}`}
                            >
                                {plan.cta}
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ Section */}
            <section className="px-6 py-20 bg-white/5">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">Câu hỏi thường gặp</h2>
                    <div className="space-y-4">
                        {PRICING_FAQ.map((item, idx) => (
                            <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                                <h4 className="font-bold mb-2">{item.question}</h4>
                                <p className="text-sm text-slate-400">{item.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
};

export default PricingPage;
