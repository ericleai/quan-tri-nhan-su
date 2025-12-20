import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, User, Settings, LogOut, ChevronDown } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import NotificationBell from '../common/NotificationBell';
import clsx from 'clsx';

const Header = ({ title, onMenuClick }) => {
    const navigate = useNavigate();
    const { currentUser, login } = useStore();
    const [showUserMenu, setShowUserMenu] = useState(false);
    const menuRef = useRef(null);

    // Close menu on click outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setShowUserMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        login(null);
        navigate('/');
    };

    return (
        <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <button onClick={onMenuClick} className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
                    <Menu className="w-6 h-6" />
                </button>
                <h2 className="text-xl font-bold text-slate-800">{title}</h2>
            </div>

            <div className="flex items-center gap-4 relative">
                <NotificationBell />

                {/* User Menu */}
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={() => setShowUserMenu(!showUserMenu)}
                        className="flex items-center gap-2 p-1.5 pr-3 hover:bg-slate-100 rounded-xl transition-colors"
                    >
                        <img
                            src={currentUser?.avatar}
                            className="w-8 h-8 rounded-lg border border-slate-200"
                            alt={currentUser?.name}
                        />
                        <span className="hidden sm:block text-sm font-medium text-slate-700 max-w-[120px] truncate">
                            {currentUser?.name}
                        </span>
                        <ChevronDown className={clsx("w-4 h-4 text-slate-400 transition-transform", showUserMenu && "rotate-180")} />
                    </button>

                    {/* Dropdown */}
                    {showUserMenu && (
                        <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50">
                            {/* User Info */}
                            <div className="p-4 border-b border-slate-100 bg-slate-50">
                                <p className="font-medium text-slate-800 truncate">{currentUser?.name}</p>
                                <p className="text-xs text-slate-500 truncate">{currentUser?.email || currentUser?.position}</p>
                                <span className={clsx(
                                    "inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] font-medium",
                                    currentUser?.role === 'Admin' ? "bg-violet-100 text-violet-700" :
                                        currentUser?.role === 'Leader' ? "bg-blue-100 text-blue-700" : "bg-slate-200 text-slate-700"
                                )}>
                                    {currentUser?.role === 'Admin' ? '👑 Admin' :
                                        currentUser?.role === 'Leader' ? '⭐ Leader' : '👤 Staff'}
                                </span>
                            </div>

                            {/* Menu Items */}
                            <div className="p-2">
                                <Link
                                    to="/tai-khoan/"
                                    onClick={() => setShowUserMenu(false)}
                                    className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                                >
                                    <User className="w-4 h-4 text-slate-400" />
                                    Thông tin cá nhân
                                </Link>
                                <Link
                                    to="/tai-khoan/"
                                    onClick={() => setShowUserMenu(false)}
                                    className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                                >
                                    <Settings className="w-4 h-4 text-slate-400" />
                                    Cài đặt tài khoản
                                </Link>
                            </div>

                            {/* Logout */}
                            <div className="p-2 border-t border-slate-100">
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Đăng xuất
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
