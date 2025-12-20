import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import {
    User, Mail, Phone, Building, MapPin, Camera, Save, LogOut,
    Shield, Bell, Key, ChevronRight, CheckCircle
} from 'lucide-react';
import clsx from 'clsx';

const AccountSettings = () => {
    const navigate = useNavigate();
    const { currentUser, updateEmployee, login } = useStore();
    const [activeTab, setActiveTab] = useState('profile');
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const [formData, setFormData] = useState({
        name: currentUser?.name || '',
        email: currentUser?.email || '',
        phone: currentUser?.phone || '',
        position: currentUser?.position || '',
        department: currentUser?.department || '',
        address: currentUser?.address || ''
    });

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setIsSaving(true);

        await new Promise(resolve => setTimeout(resolve, 800));

        updateEmployee(currentUser.id, formData);

        setIsSaving(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    const handleLogout = () => {
        // Clear session and redirect to landing
        login(null);
        navigate('/');
    };

    const tabs = [
        { id: 'profile', label: 'Thông tin cá nhân', icon: User },
        { id: 'security', label: 'Bảo mật', icon: Shield },
        { id: 'notifications', label: 'Thông báo', icon: Bell }
    ];

    return (
        <div className="max-w-4xl mx-auto fade-in">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800">Cài đặt Tài khoản</h1>
                <p className="text-slate-500 text-sm">Quản lý thông tin cá nhân và cài đặt bảo mật</p>
            </div>

            <div className="grid lg:grid-cols-4 gap-6">
                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        {/* User Card */}
                        <div className="p-6 text-center border-b border-slate-100">
                            <div className="relative inline-block">
                                <img
                                    src={currentUser?.avatar}
                                    className="w-20 h-20 rounded-full border-4 border-slate-100"
                                    alt={currentUser?.name}
                                />
                                <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors">
                                    <Camera className="w-4 h-4" />
                                </button>
                            </div>
                            <h3 className="font-bold text-slate-800 mt-3">{currentUser?.name}</h3>
                            <p className="text-sm text-slate-500">{currentUser?.position}</p>
                            <span className={clsx(
                                "inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium",
                                currentUser?.role === 'Admin' ? "bg-violet-100 text-violet-700" :
                                    currentUser?.role === 'Leader' ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-700"
                            )}>
                                {currentUser?.role === 'Admin' ? '👑 Admin' :
                                    currentUser?.role === 'Leader' ? '⭐ Leader' : '👤 Staff'}
                            </span>
                        </div>

                        {/* Tab Navigation */}
                        <nav className="p-2">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={clsx(
                                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                                        activeTab === tab.id
                                            ? "bg-blue-50 text-blue-700"
                                            : "text-slate-600 hover:bg-slate-50"
                                    )}
                                >
                                    <tab.icon className="w-5 h-5" />
                                    <span>{tab.label}</span>
                                    <ChevronRight className={clsx("w-4 h-4 ml-auto", activeTab === tab.id && "text-blue-500")} />
                                </button>
                            ))}
                        </nav>

                        {/* Logout Button */}
                        <div className="p-4 border-t border-slate-100">
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors"
                            >
                                <LogOut className="w-5 h-5" />
                                Đăng xuất
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-3">
                    {/* Success Message */}
                    {showSuccess && (
                        <div className="mb-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3 text-emerald-700">
                            <CheckCircle className="w-5 h-5" />
                            <span className="font-medium">Đã lưu thay đổi thành công!</span>
                        </div>
                    )}

                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                            <h2 className="text-lg font-bold text-slate-800 mb-6">Thông tin cá nhân</h2>

                            <form onSubmit={handleSave} className="space-y-5">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Họ và tên</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Số điện thoại</label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">Chức vụ</label>
                                        <div className="relative">
                                            <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                            <input
                                                type="text"
                                                name="position"
                                                value={formData.position}
                                                onChange={handleChange}
                                                className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Phòng ban</label>
                                    <select
                                        name="department"
                                        value={formData.department}
                                        onChange={handleChange}
                                        className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                                    >
                                        <option value="SEO">SEO</option>
                                        <option value="Content">Content</option>
                                        <option value="Account">Account</option>
                                        <option value="HR">HR</option>
                                        <option value="Kế toán">Kế toán</option>
                                        <option value="Admin">Admin</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Địa chỉ</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-3 w-5 h-5 text-slate-400" />
                                        <textarea
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            rows={2}
                                            className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
                                            placeholder="Nhập địa chỉ..."
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button
                                        type="submit"
                                        disabled={isSaving}
                                        className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg shadow-blue-600/30"
                                    >
                                        {isSaving ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                Đang lưu...
                                            </>
                                        ) : (
                                            <>
                                                <Save className="w-5 h-5" />
                                                Lưu thay đổi
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Security Tab */}
                    {activeTab === 'security' && (
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                            <h2 className="text-lg font-bold text-slate-800 mb-6">Bảo mật</h2>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                                            <Key className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-800">Đổi mật khẩu</p>
                                            <p className="text-sm text-slate-500">Cập nhật mật khẩu định kỳ để bảo mật</p>
                                        </div>
                                    </div>
                                    <button className="px-4 py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors">
                                        Thay đổi
                                    </button>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                                            <Shield className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-800">Xác thực 2 bước (2FA)</p>
                                            <p className="text-sm text-slate-500">Thêm lớp bảo mật cho tài khoản</p>
                                        </div>
                                    </div>
                                    <button className="px-4 py-2 text-emerald-600 font-medium hover:bg-emerald-50 rounded-lg transition-colors">
                                        Bật
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Notifications Tab */}
                    {activeTab === 'notifications' && (
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                            <h2 className="text-lg font-bold text-slate-800 mb-6">Cài đặt Thông báo</h2>

                            <div className="space-y-4">
                                {[
                                    { label: 'Thông báo task mới', desc: 'Nhận thông báo khi được giao task mới', checked: true },
                                    { label: 'Nhắc nhở deadline', desc: 'Thông báo trước khi task hết hạn', checked: true },
                                    { label: 'Coffee nhận được', desc: 'Thông báo khi ai đó tặng bạn coffee', checked: true },
                                    { label: 'Cập nhật hệ thống', desc: 'Tin tức về tính năng mới và cập nhật', checked: false }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                                        <div>
                                            <p className="font-medium text-slate-800">{item.label}</p>
                                            <p className="text-sm text-slate-500">{item.desc}</p>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                                            <div className="w-11 h-6 bg-slate-300 peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AccountSettings;
