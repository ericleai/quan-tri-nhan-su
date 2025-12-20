import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, CheckSquare, FolderKanban, Briefcase, Coffee } from 'lucide-react';
import clsx from 'clsx';

import { useStore } from '../../context/StoreContext';

const Sidebar = ({ isOpen, onClose }) => {
    const { currentUser, employees, login } = useStore();
    const navItems = [
        { path: '/tong-quan/', label: 'Tổng quan', icon: LayoutDashboard },
        { path: '/du-an/', label: 'Dự án SEO', icon: FolderKanban },
        { path: '/nhan-su/', label: 'Nhân sự', icon: Users },
        { path: '/cong-viec/', label: 'Công việc', icon: CheckSquare },
        { path: '/quan-ly-team/', label: 'Quản lý Team', icon: Briefcase },
        { path: '/vinh-danh/', label: 'Vinh Danh', icon: Coffee },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={clsx("fixed inset-0 bg-black/50 z-20 md:hidden transition-opacity",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none")}
                onClick={onClose}
            />

            <aside className={clsx(
                "w-64 bg-slate-900 text-white min-h-screen fixed left-0 top-0 z-30 transition-transform duration-300 md:translate-x-0 pt-0",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="p-6 border-b border-slate-800">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">HR Pro</h1>
                    <p className="text-slate-400 text-xs mt-1">Quản trị hiệu quả</p>
                </div>

                <nav className="mt-6 px-4 space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
                            className={({ isActive }) => clsx(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                                isActive
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                            )}
                        >
                            <item.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                            <span className="font-medium">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="absolute bottom-6 left-0 w-full px-6">
                    <div className="bg-slate-800 rounded-xl p-4">
                        <div className="flex items-center gap-3 mb-3">
                            <img src={currentUser?.avatar} className="w-10 h-10 rounded-full border-2 border-slate-700" alt="Avatar" />
                            <div className="overflow-hidden">
                                <p className="text-sm font-bold text-white truncate">{currentUser?.name}</p>
                                <p className="text-xs text-blue-400 font-medium">{currentUser?.role} - {currentUser?.department}</p>
                            </div>
                        </div>

                        <div className="pt-3 border-t border-slate-700">
                            <label className="text-[10px] uppercase font-bold text-slate-500 mb-2 block tracking-wider">Switch User (Test)</label>
                            <select
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-300 p-2 outline-none focus:border-blue-500"
                                value={currentUser?.id}
                                onChange={(e) => login(e.target.value)}
                            >
                                {employees.map(emp => (
                                    <option key={emp.id} value={emp.id}>
                                        {emp.role === 'Admin' ? '👑' : emp.role === 'Leader' ? '⭐' : '👤'} {emp.name} ({emp.department})
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
