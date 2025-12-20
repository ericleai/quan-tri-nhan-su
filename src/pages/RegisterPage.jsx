import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Sparkles, AlertCircle, Mail, Lock, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { COMPANY } from '../config/siteConfig';

const ALLOWED_DOMAIN = '@gtvseo.com';

const RegisterPage = () => {
    const navigate = useNavigate();
    const { addEmployee, login } = useStore();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const validateEmail = (email) => {
        if (!email.toLowerCase().endsWith(ALLOWED_DOMAIN)) {
            return `Chỉ cho phép email có đuôi ${ALLOWED_DOMAIN}`;
        }
        return null;
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Vui lòng nhập đầy đủ thông tin');
            return;
        }

        // Validate email domain
        const emailError = validateEmail(email);
        if (emailError) {
            setError(emailError);
            return;
        }

        if (password.length < 6) {
            setError('Mật khẩu phải có ít nhất 6 ký tự');
            return;
        }

        if (password !== confirmPassword) {
            setError('Mật khẩu xác nhận không khớp');
            return;
        }

        setIsLoading(true);

        // Simulate registration delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Extract name from email
        const emailUsername = email.split('@')[0];
        const name = emailUsername.charAt(0).toUpperCase() + emailUsername.slice(1);

        // Create new employee/user
        const newUser = {
            id: `user_${Date.now()}`,
            name: name,
            email: email,
            phone: '',
            department: 'Admin',
            position: 'Member',
            role: 'Member',
            status: 'Pending', // Pending admin approval
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=3b82f6&color=fff`,
            joinDate: new Date().toISOString().split('T')[0],
            teamIds: []
        };

        addEmployee(newUser);
        login(newUser.id);

        setIsSuccess(true);
        setIsLoading(false);

        setTimeout(() => {
            navigate('/tong-quan/');
        }, 2000);
    };

    const handleGoogleSignIn = () => {
        // Placeholder for Google Sign-in
        alert('Tính năng đăng ký bằng Google sẽ được tích hợp sau.');
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl -top-48 -right-48 animate-pulse"></div>
                    <div className="absolute w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-3xl bottom-0 -left-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>

                <div className="relative z-10 w-full max-w-md">
                    <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500 rounded-full mb-4">
                            <CheckCircle className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-2">Đăng ký thành công!</h1>
                        <p className="text-slate-400 text-sm mb-4">Đang chuyển đến dashboard...</p>
                        <p className="text-amber-300 text-sm">
                            Lưu ý: Tài khoản cần được Admin duyệt (Whitelist) mới có thể truy cập đầy đủ dữ liệu.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl -top-48 -right-48 animate-pulse"></div>
                <div className="absolute w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-3xl bottom-0 -left-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Register Card */}
            <div className="relative z-10 w-full max-w-md">
                <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl">
                    {/* Logo */}
                    <div className="text-center mb-6">
                        <Link to="/" className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl shadow-lg shadow-blue-500/30 mb-4">
                            <Sparkles className="w-7 h-7 text-white" />
                        </Link>
                        <h1 className="text-2xl font-bold text-white mb-2">Đăng ký tài khoản</h1>
                        <p className="text-slate-400 text-sm">Tạo tài khoản mới trên {COMPANY.name}</p>
                    </div>

                    {/* Warning Note */}
                    <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-amber-200">
                            <strong className="text-amber-300">Lưu ý:</strong> Tài khoản cần được Admin duyệt (Whitelist) mới có thể truy cập dữ liệu Dashboard.
                        </p>
                    </div>

                    {/* Google Sign-in Button */}
                    <button
                        type="button"
                        onClick={handleGoogleSignIn}
                        className="w-full py-3 px-4 bg-white/10 border border-white/20 rounded-xl font-medium text-white hover:bg-white/20 transition-colors flex items-center justify-center gap-3 mb-6"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Đăng ký với Google
                    </button>

                    {/* Divider */}
                    <div className="relative mb-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-slate-800/50 text-slate-400">hoặc</span>
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-sm text-center">
                            {error}
                        </div>
                    )}

                    {/* Register Form */}
                    <form onSubmit={handleRegister} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                                    placeholder="email@gtvseo.com"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Mật khẩu
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-12 pr-12 py-3.5 text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                                    placeholder="Tối thiểu 6 ký tự"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Xác nhận mật khẩu
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full bg-slate-700/50 border border-slate-600 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
                                    placeholder="Nhập lại mật khẩu"
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full py-4 rounded-xl font-medium transition-all ${isLoading
                                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 shadow-lg shadow-blue-500/30'
                                }`}
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Đang đăng ký...
                                </span>
                            ) : (
                                'Đăng ký'
                            )}
                        </button>
                    </form>

                    {/* Terms */}
                    <p className="text-center text-xs text-slate-500 mt-4">
                        Bằng việc đăng ký, bạn đồng ý với{' '}
                        <Link to="/dieu-khoan/" className="text-cyan-400 hover:underline">Điều khoản sử dụng</Link>
                        {' '}và{' '}
                        <Link to="/bao-mat/" className="text-cyan-400 hover:underline">Chính sách bảo mật</Link>
                    </p>

                    {/* Login Link */}
                    <p className="text-center text-sm text-slate-400 mt-6">
                        Đã có tài khoản?{' '}
                        <Link to="/dang-nhap/" className="text-cyan-400 hover:underline font-medium">
                            Đăng nhập
                        </Link>
                    </p>
                </div>

                {/* Footer */}
                <p className="text-center text-slate-500 text-xs mt-6">
                    {COMPANY.copyright}
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
