import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Coffee, Trophy, Send, Heart, Gift, TrendingUp, Calendar } from 'lucide-react';
import SendCoffeeModal from '../components/common/SendCoffeeModal';
import clsx from 'clsx';

const CATEGORIES = {
    technical: { label: 'Kỹ thuật', icon: '💻', color: 'bg-blue-100 text-blue-600' },
    mentoring: { label: 'Mentoring', icon: '🎓', color: 'bg-violet-100 text-violet-600' },
    teamwork: { label: 'Teamwork', icon: '🤝', color: 'bg-emerald-100 text-emerald-600' },
    other: { label: 'Khác', icon: '✨', color: 'bg-amber-100 text-amber-600' }
};

const CoffeeWall = () => {
    const { coffees, employees, currentUser, getCoffeeLeaderboard, getCoffeeStats } = useStore();
    const [isSendModalOpen, setIsSendModalOpen] = useState(false);

    const stats = getCoffeeStats();
    const leaderboard = getCoffeeLeaderboard();

    // Get recent coffees (last 20)
    const recentCoffees = [...coffees]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 20);

    const getEmployee = (id) => employees.find(e => e.id === id);

    const formatTime = (dateStr) => {
        const diff = Date.now() - new Date(dateStr).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 60) return `${mins} phút trước`;
        const hours = Math.floor(mins / 60);
        if (hours < 24) return `${hours} giờ trước`;
        return `${Math.floor(hours / 24)} ngày trước`;
    };

    const currentMonth = new Date().toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' });

    return (
        <div className="space-y-6 fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <Coffee className="w-7 h-7 text-amber-500" />
                        Bảng Vinh Danh
                    </h1>
                    <p className="text-slate-500 text-sm">Ghi nhận và tri ân sự hỗ trợ lẫn nhau</p>
                </div>
                <button
                    onClick={() => setIsSendModalOpen(true)}
                    className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-medium flex items-center gap-2 hover:from-amber-600 hover:to-orange-600 shadow-lg shadow-amber-500/30 transition-all"
                >
                    <Gift className="w-4 h-4" />
                    Tặng Coffee
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-amber-500 to-orange-500 text-white p-5 rounded-2xl shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/20 rounded-xl">
                            <Heart className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold">{stats.myReceived}</div>
                            <div className="text-amber-100 text-xs">Bạn nhận được</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-100 rounded-xl">
                            <Send className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-slate-800">{stats.mySent}</div>
                            <div className="text-slate-400 text-xs">Bạn đã tặng</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-xl">
                            <Gift className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-slate-800">{stats.remainingToGive}</div>
                            <div className="text-slate-400 text-xs">Còn lại tháng này</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-violet-100 rounded-xl">
                            <TrendingUp className="w-5 h-5 text-violet-600" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-slate-800">{stats.totalThisMonth}</div>
                            <div className="text-slate-400 text-xs">Tổng tháng này</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Leaderboard */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-amber-50 to-orange-50">
                        <div className="flex items-center gap-2">
                            <Trophy className="w-5 h-5 text-amber-500" />
                            <h3 className="font-bold text-slate-800">Top Helpers</h3>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {currentMonth}
                        </p>
                    </div>
                    <div className="p-4 space-y-3">
                        {leaderboard.length > 0 ? leaderboard.map((item, idx) => (
                            <div key={item.employee.id} className="flex items-center gap-3">
                                <span className={clsx(
                                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                                    idx === 0 ? "bg-yellow-400 text-yellow-900" :
                                        idx === 1 ? "bg-slate-300 text-slate-700" :
                                            idx === 2 ? "bg-amber-600 text-white" : "bg-slate-100 text-slate-500"
                                )}>
                                    {idx < 3 ? ['🥇', '🥈', '🥉'][idx] : idx + 1}
                                </span>
                                <img
                                    src={item.employee.avatar}
                                    className="w-10 h-10 rounded-full border-2 border-slate-100"
                                    alt={item.employee.name}
                                />
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium text-slate-800 truncate">{item.employee.name}</p>
                                    <p className="text-xs text-slate-400">{item.employee.position}</p>
                                </div>
                                <div className="text-right">
                                    <div className="flex items-center gap-1 text-amber-600 font-bold">
                                        <span>☕</span>
                                        <span>{item.count}</span>
                                    </div>
                                    <p className="text-[10px] text-slate-400">
                                        {(item.value / 1000).toFixed(0)}k VND
                                    </p>
                                </div>
                            </div>
                        )) : (
                            <p className="text-sm text-slate-400 text-center py-8">
                                Chưa có ai nhận coffee tháng này
                            </p>
                        )}
                    </div>
                </div>

                {/* Recognition Feed */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                            <Heart className="w-5 h-5 text-rose-500" />
                            <h3 className="font-bold text-slate-800">Lời Cảm Ơn</h3>
                        </div>
                    </div>
                    <div className="p-4 space-y-4 max-h-[500px] overflow-y-auto">
                        {recentCoffees.length > 0 ? recentCoffees.map(coffee => {
                            const sender = getEmployee(coffee.fromId);
                            const receiver = getEmployee(coffee.toId);
                            const cat = CATEGORIES[coffee.category] || CATEGORIES.other;

                            return (
                                <div key={coffee.id} className="bg-slate-50 rounded-xl p-4 hover:bg-slate-100 transition-colors">
                                    <div className="flex items-start gap-3">
                                        <div className="flex -space-x-2">
                                            <img
                                                src={sender?.avatar}
                                                className="w-10 h-10 rounded-full border-2 border-white z-10"
                                                alt={sender?.name}
                                            />
                                            <img
                                                src={receiver?.avatar}
                                                className="w-10 h-10 rounded-full border-2 border-white"
                                                alt={receiver?.name}
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-slate-700">
                                                <span className="font-bold text-slate-800">{sender?.name}</span>
                                                <span className="mx-1">tặng</span>
                                                <span className="font-bold text-amber-600">{receiver?.name}</span>
                                                <span className="mx-1">1 ☕</span>
                                            </p>
                                            <p className="text-sm text-slate-600 mt-1 italic">"{coffee.message}"</p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className={clsx("text-xs px-2 py-0.5 rounded-full", cat.color)}>
                                                    {cat.icon} {cat.label}
                                                </span>
                                                <span className="text-xs text-slate-400">{formatTime(coffee.createdAt)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        }) : (
                            <div className="text-center py-12">
                                <div className="text-5xl mb-3">☕</div>
                                <p className="text-slate-400">Chưa có lời cảm ơn nào</p>
                                <p className="text-sm text-slate-400 mt-1">Hãy là người đầu tiên tặng coffee!</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Info Card */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-6">
                <h4 className="font-bold text-amber-800 flex items-center gap-2 mb-3">
                    <Coffee className="w-5 h-5" /> Quy đổi Coffee
                </h4>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                        <p className="text-amber-600 font-bold">1 Coffee = {(stats.coffeeValue / 1000).toFixed(0)}k VND</p>
                        <p className="text-amber-700 text-xs">Giá trị quy đổi</p>
                    </div>
                    <div>
                        <p className="text-amber-600 font-bold">{stats.monthlyLimit} Coffee/tháng</p>
                        <p className="text-amber-700 text-xs">Giới hạn tặng</p>
                    </div>
                    <div>
                        <p className="text-amber-600 font-bold">Cuối tháng</p>
                        <p className="text-amber-700 text-xs">Thời điểm quy đổi</p>
                    </div>
                    <div>
                        <p className="text-amber-600 font-bold">Tiền mặt</p>
                        <p className="text-amber-700 text-xs">Hình thức nhận</p>
                    </div>
                </div>
            </div>

            {/* Send Coffee Modal */}
            <SendCoffeeModal
                isOpen={isSendModalOpen}
                onClose={() => setIsSendModalOpen(false)}
            />
        </div>
    );
};

export default CoffeeWall;
