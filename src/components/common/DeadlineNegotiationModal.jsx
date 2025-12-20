import React, { useState } from 'react';
import { Clock, Calendar, Send, X, AlertCircle } from 'lucide-react';

const DeadlineNegotiationModal = ({ isOpen, onClose, task, onSubmit }) => {
    const [proposedDate, setProposedDate] = useState('');
    const [reason, setReason] = useState('');

    if (!isOpen || !task) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!proposedDate || !reason.trim()) return;

        onSubmit({
            taskId: task.id,
            originalDeadline: task.dueDate,
            proposedDeadline: proposedDate,
            reason: reason.trim(),
        });

        setProposedDate('');
        setReason('');
        onClose();
    };

    // Calculate days difference
    const getDaysDiff = () => {
        if (!proposedDate || !task.dueDate) return null;
        const original = new Date(task.dueDate);
        const proposed = new Date(proposedDate);
        const diffTime = proposed - original;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const daysDiff = getDaysDiff();

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-4 text-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/20 rounded-lg">
                                <Clock className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Yêu cầu gia hạn Deadline</h3>
                                <p className="text-white/80 text-sm">Đề xuất thời gian mới</p>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    {/* Task Info */}
                    <div className="bg-slate-50 rounded-xl p-4">
                        <p className="text-xs text-slate-500 uppercase font-bold mb-1">Task</p>
                        <p className="font-semibold text-slate-800">{task.title}</p>
                    </div>

                    {/* Current vs Proposed Deadline */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-red-50 rounded-xl p-4 border border-red-100">
                            <p className="text-xs text-red-600 uppercase font-bold mb-1 flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> Deadline hiện tại
                            </p>
                            <p className="font-bold text-red-700">{task.dueDate}</p>
                        </div>
                        <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                            <p className="text-xs text-green-600 uppercase font-bold mb-1 flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> Đề xuất mới
                            </p>
                            <input
                                type="date"
                                value={proposedDate}
                                onChange={(e) => setProposedDate(e.target.value)}
                                min={task.dueDate}
                                required
                                className="w-full bg-transparent font-bold text-green-700 border-none outline-none"
                            />
                        </div>
                    </div>

                    {/* Days Difference Badge */}
                    {daysDiff !== null && daysDiff > 0 && (
                        <div className="flex items-center justify-center">
                            <span className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-bold flex items-center gap-2">
                                <AlertCircle className="w-4 h-4" />
                                Gia hạn thêm {daysDiff} ngày
                            </span>
                        </div>
                    )}

                    {/* Reason */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">
                            Lý do cần gia hạn <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder="VD: Cần thêm thời gian để research kỹ hơn, khối lượng công việc nhiều hơn dự kiến..."
                            required
                            rows={3}
                            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500 resize-none"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            disabled={!proposedDate || !reason.trim()}
                            className="flex-1 px-4 py-3 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                        >
                            <Send className="w-4 h-4" />
                            Gửi yêu cầu
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DeadlineNegotiationModal;
