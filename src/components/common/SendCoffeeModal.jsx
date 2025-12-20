import React, { useState } from 'react';
import Modal from './Modal';
import { useStore } from '../../context/StoreContext';
import { Coffee, Send, Heart, Sparkles } from 'lucide-react';
import clsx from 'clsx';

const CATEGORIES = [
    { id: 'technical', label: 'Hỗ trợ Kỹ thuật', icon: '💻', color: 'bg-blue-100 text-blue-600' },
    { id: 'mentoring', label: 'Mentoring', icon: '🎓', color: 'bg-violet-100 text-violet-600' },
    { id: 'teamwork', label: 'Teamwork', icon: '🤝', color: 'bg-emerald-100 text-emerald-600' },
    { id: 'other', label: 'Khác', icon: '✨', color: 'bg-amber-100 text-amber-600' }
];

const SendCoffeeModal = ({ isOpen, onClose, preselectedEmployee = null }) => {
    const { employees, currentUser, sendCoffee, getCoffeeStats } = useStore();
    const [selectedEmployee, setSelectedEmployee] = useState(preselectedEmployee?.id || '');
    const [message, setMessage] = useState('');
    const [category, setCategory] = useState('teamwork');
    const [sending, setSending] = useState(false);
    const [result, setResult] = useState(null);

    const stats = getCoffeeStats();
    const availableEmployees = employees.filter(e => e.id !== currentUser?.id);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedEmployee || !message.trim()) return;

        setSending(true);
        setResult(null);

        // Simulate animation delay
        await new Promise(resolve => setTimeout(resolve, 800));

        const res = sendCoffee(selectedEmployee, message.trim(), category);

        if (res.error) {
            setResult({ type: 'error', message: res.error });
        } else {
            setResult({ type: 'success', message: 'Đã gửi coffee thành công! ☕' });
            setMessage('');
            setCategory('teamwork');
            // Close after success
            setTimeout(() => {
                onClose();
                setResult(null);
                setSelectedEmployee('');
            }, 1500);
        }
        setSending(false);
    };

    const handleClose = () => {
        setResult(null);
        setMessage('');
        setSelectedEmployee(preselectedEmployee?.id || '');
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="Tặng Coffee ☕">
            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Animated Coffee Icon */}
                <div className="text-center">
                    <div className={clsx(
                        "inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-100 transition-all",
                        sending && "animate-bounce"
                    )}>
                        <span className="text-4xl">☕</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-2">
                        Còn <span className="font-bold text-amber-600">{stats.remainingToGive}</span> lượt tặng tháng này
                    </p>
                </div>

                {/* Result Message */}
                {result && (
                    <div className={clsx(
                        "p-3 rounded-xl text-center text-sm font-medium",
                        result.type === 'success' ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    )}>
                        {result.message}
                    </div>
                )}

                {/* Select Employee */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Tặng cho ai? <span className="text-red-500">*</span>
                    </label>
                    <select
                        value={selectedEmployee}
                        onChange={(e) => setSelectedEmployee(e.target.value)}
                        className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                        required
                    >
                        <option value="">-- Chọn đồng nghiệp --</option>
                        {availableEmployees.map(emp => (
                            <option key={emp.id} value={emp.id}>
                                {emp.name} ({emp.position})
                            </option>
                        ))}
                    </select>
                </div>

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Lý do tặng
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setCategory(cat.id)}
                                className={clsx(
                                    "flex items-center gap-2 px-3 py-2 rounded-xl border-2 transition-all text-sm",
                                    category === cat.id
                                        ? "border-amber-400 bg-amber-50"
                                        : "border-slate-200 hover:border-slate-300"
                                )}
                            >
                                <span>{cat.icon}</span>
                                <span className="font-medium">{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Message */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Lời cảm ơn <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Cảm ơn bạn đã giúp mình hoàn thành báo cáo..."
                        className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none resize-none"
                        rows={3}
                        required
                        maxLength={200}
                    />
                    <p className="text-xs text-slate-400 text-right mt-1">{message.length}/200</p>
                </div>

                {/* Submit */}
                <div className="flex gap-3 pt-2">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="flex-1 px-4 py-3 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm font-medium transition-colors"
                    >
                        Hủy
                    </button>
                    <button
                        type="submit"
                        disabled={sending || !selectedEmployee || !message.trim() || stats.remainingToGive <= 0}
                        className={clsx(
                            "flex-1 px-4 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all",
                            sending || stats.remainingToGive <= 0
                                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                                : "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 shadow-lg shadow-amber-500/30"
                        )}
                    >
                        {sending ? (
                            <>
                                <Sparkles className="w-4 h-4 animate-spin" />
                                Đang gửi...
                            </>
                        ) : (
                            <>
                                <Send className="w-4 h-4" />
                                Gửi Coffee
                            </>
                        )}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default SendCoffeeModal;
