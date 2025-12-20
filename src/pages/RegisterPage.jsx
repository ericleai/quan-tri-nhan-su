import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Sparkles, ArrowLeft, UserPlus, User, Mail, Lock, Building, Phone, CheckCircle } from 'lucide-react';
import clsx from 'clsx';

const RegisterPage = () => {
    const navigate = useNavigate();
    const { addEmployee, login } = useStore();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        position: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [step, setStep] = useState(1);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        await new Promise(resolve => setTimeout(resolve, 1000));

        // Create new employee/user
        const newUser = {
            id: `user_${Date.now()}`,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            department: 'Admin',
            position: formData.position || 'Manager',
            role: 'Admin',
            status: 'Active',
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=3b82f6&color=fff`,
            joinDate: new Date().toISOString().split('T')[0],
            teamIds: []
        };

        addEmployee(newUser);
        login(newUser.id);

        setStep(3); // Success step

        setTimeout(() => {
            navigate('/dashboard');
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl -top-48 -right-48 animate-pulse"></div>
                <div className="absolute w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-3xl bottom-0 -left-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Back to Home */}
            <Link to="/" className="absolute top-6 left-6 z-20 flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
                <ArrowLeft className="w-4 h-4" />
                Trang chủ
            </Link>

            {/* Register Card */}
            <div className="relative z-10 w-full max-w-md">
                <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl">
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl shadow-lg shadow-blue-500/30 mb-4">
                            <Sparkles className="w-8 h-8 text-white" />
                        </div>
                        {step !== 3 ? (
                            <>
                                <h1 className="text-2xl font-bold text-white mb-2">Tạo tài khoản mới</h1>
                                <p className="text-slate-400 text-sm">Dùng thử miễn phí 30 ngày</p>
                            </>
                        ) : (
                            <>
                                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle className="w-8 h-8 text-white" />
                                </div>
                                <h1 className="text-2xl font-bold text-white mb-2">Đăng ký thành công!</h1>
                                <p className="text-slate-400 text-sm">Đang chuyển đến dashboard...</p>
                            </>
                        )}
                    </div>

                    {/* Progress Steps */}
                    {step !== 3 && (
                        <div className="flex items-center justify-center gap-2 mb-8">
                            {[1, 2].map(s => (
                                <div key={s} className={clsx(
                                    "w-3 h-3 rounded-full transition-all",
                                    step >= s ? "bg-cyan-400" : "bg-slate-600"
                                )} />
                            ))}
                        </div>
                    )}

                    {/* Step 1: Basic Info */}
                    {step === 1 && (
                        <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Họ và tên *</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                                        placeholder="Nguyễn Văn A"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Email *</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                                        placeholder="email@company.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Số điện thoại</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                                        placeholder="0901 234 567"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg shadow-blue-500/30"
                            >
                                Tiếp tục
                            </button>
                        </form>
                    )}

                    {/* Step 2: Company Info */}
                    {step === 2 && (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Tên công ty *</label>
                                <div className="relative">
                                    <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                                        placeholder="Công ty ABC"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Chức vụ</label>
                                <select
                                    name="position"
                                    value={formData.position}
                                    onChange={handleChange}
                                    className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3.5 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                                >
                                    <option value="">-- Chọn chức vụ --</option>
                                    <option value="CEO">CEO / Founder</option>
                                    <option value="HR Manager">HR Manager</option>
                                    <option value="Team Lead">Team Lead</option>
                                    <option value="Manager">Manager</option>
                                    <option value="Other">Khác</option>
                                </select>
                            </div>

                            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                                <p className="text-xs text-blue-300">
                                    <strong>🎁 Ưu đãi:</strong> Đăng ký hôm nay để nhận 30 ngày dùng thử miễn phí tất cả tính năng Premium!
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="flex-1 py-4 bg-slate-700 text-white font-medium rounded-xl hover:bg-slate-600 transition-colors"
                                >
                                    Quay lại
                                </button>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="flex-1 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            Đang tạo...
                                        </>
                                    ) : (
                                        <>
                                            <UserPlus className="w-5 h-5" />
                                            Tạo tài khoản
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Already have account */}
                    {step !== 3 && (
                        <p className="text-center text-sm text-slate-400 mt-6">
                            Đã có tài khoản?{' '}
                            <Link to="/login" className="text-cyan-400 hover:underline font-medium">
                                Đăng nhập
                            </Link>
                        </p>
                    )}
                </div>

                {/* Footer */}
                <p className="text-center text-slate-500 text-xs mt-6">
                    Bằng việc đăng ký, bạn đồng ý với <a href="#" className="text-cyan-400 hover:underline">Điều khoản sử dụng</a> và <a href="#" className="text-cyan-400 hover:underline">Chính sách bảo mật</a>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
