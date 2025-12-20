
import React, { useState, useEffect } from 'react';
import { Target, X, TrendingUp, Users, Calendar, Percent } from 'lucide-react';
import Modal from './Modal';

const KPISettingsModal = ({ isOpen, onClose, project, onSave }) => {
    // Flatten months for dropdown
    const availableMonths = project.quarters?.flatMap(q =>
        q.months.map(m => ({ label: `${m} - ${q.name}`, value: `${q.name}-${m}` }))
    ) || [];

    const [selectedMonth, setSelectedMonth] = useState(availableMonths[0]?.value || '');

    // Monthly Goals Map: { "Q1-Tháng 1": { top3: 5, top5: 10... } }
    const [monthlyGoals, setMonthlyGoals] = useState(project.monthlyGoals || {});

    // Current editing state
    const [currentGoal, setCurrentGoal] = useState({
        top3: 0, top5: 0, top10: 0, traffic: 0
    });

    // Load goals when month changes
    useEffect(() => {
        if (selectedMonth && monthlyGoals[selectedMonth]) {
            setCurrentGoal(monthlyGoals[selectedMonth]);
        } else {
            setCurrentGoal({ top3: 0, top5: 0, top10: 0, traffic: 0 });
        }
    }, [selectedMonth, monthlyGoals]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentGoal(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Save current month's data to the map
        const updatedGoals = {
            ...monthlyGoals,
            [selectedMonth]: currentGoal
        };

        onSave({ monthlyGoals: updatedGoals });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl scale-in overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                        <Target className="w-5 h-5 text-blue-600" />
                        Thiết lập KPI Tháng
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Month Selector */}
                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase">Chọn Tháng Áp Dụng</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                            <select
                                value={selectedMonth}
                                onChange={(e) => setSelectedMonth(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-700 font-bold focus:outline-none focus:border-blue-500 appearance-none"
                            >
                                {availableMonths.map(m => (
                                    <option key={m.value} value={m.value}>{m.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Ranking Goals */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wide">
                            <TrendingUp className="w-4 h-4 text-blue-500" />
                            Mục tiêu Từ khóa (%)
                        </div>
                        <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 grid grid-cols-3 gap-3">
                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 mb-1">Top 3 (%)</label>
                                <div className="relative">
                                    <input
                                        name="top3"
                                        type="number"
                                        value={currentGoal.top3}
                                        onChange={handleInputChange}
                                        className="w-full border border-slate-200 rounded-lg pl-2 pr-6 py-2 text-sm font-bold text-slate-700 focus:outline-none focus:border-blue-500"
                                    />
                                    <Percent className="absolute right-2 top-2.5 w-3 h-3 text-slate-400" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 mb-1">Top 5 (%)</label>
                                <div className="relative">
                                    <input
                                        name="top5"
                                        type="number"
                                        value={currentGoal.top5}
                                        onChange={handleInputChange}
                                        className="w-full border border-slate-200 rounded-lg pl-2 pr-6 py-2 text-sm font-bold text-slate-700 focus:outline-none focus:border-blue-500"
                                    />
                                    <Percent className="absolute right-2 top-2.5 w-3 h-3 text-slate-400" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold text-slate-500 mb-1">Top 10 (%)</label>
                                <div className="relative">
                                    <input
                                        name="top10"
                                        type="number"
                                        value={currentGoal.top10}
                                        onChange={handleInputChange}
                                        className="w-full border border-slate-200 rounded-lg pl-2 pr-6 py-2 text-sm font-bold text-slate-700 focus:outline-none focus:border-blue-500"
                                    />
                                    <Percent className="absolute right-2 top-2.5 w-3 h-3 text-slate-400" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Traffic Section */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wide">
                            <Users className="w-4 h-4 text-green-500" />
                            Mục tiêu Traffic (Users)
                        </div>
                        <div className="bg-green-50/50 p-4 rounded-xl border border-green-100">
                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 mb-1">Mục tiêu (Cam kết)</label>
                                    <input
                                        name="traffic"
                                        type="number"
                                        value={currentGoal.traffic}
                                        onChange={handleInputChange}
                                        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm font-bold text-slate-700 focus:outline-none focus:border-green-500"
                                        placeholder="VD: 5000"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button type="button" onClick={onClose} className="flex-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl transition-colors">
                            Hủy bỏ
                        </button>
                        <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-200 transition-all">
                            Lưu KPI Tháng
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default KPISettingsModal;
