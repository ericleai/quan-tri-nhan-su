import React from 'react';
import Modal from './Modal';
import { useStore } from '../../context/StoreContext';

const AddSEOTaskModal = ({ isOpen, onClose, projectId, quarter, month }) => {
    const { addTask, employees } = useStore();

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        const newTask = {
            title: formData.get('title'),
            projectId,
            quarter,
            month,
            assignerId: formData.get('assignerId'),
            assigneeId: formData.get('assigneeId'),
            recipients: formData.get('recipients').split(',').map(s => s.trim()), // Simple CSV parsing
            priority: formData.get('priority'),
            status: 'To Do',
            // SEO Fields
            startDate: formData.get('startDate'),
            endDate: formData.get('endDate'),
            quantityTarget: parseInt(formData.get('quantityTarget') || 0),
            quantityActual: 0,
            unit: formData.get('unit'),
            okr_goal: formData.get('okr_goal'),
            cost: parseInt(formData.get('cost') || 0),
            isPaid: false,
            approvalStatus: 'Pending'
        };

        addTask(newTask);
        onClose();
        e.target.reset();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Thêm việc mới - ${month} (${quarter})`}>
            <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
                {/* Core Info */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Tên công việc <span className="text-red-500">*</span></label>
                    <input type="text" name="title" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="VD: Viết bài SEO..." />
                </div>

                {/* OKR & KPI */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-3">
                    <h4 className="text-xs font-bold text-slate-500 uppercase">Mục tiêu & KPIs</h4>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Mục tiêu OKR liên quan</label>
                        <input type="text" name="okr_goal" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" placeholder="VD: Tăng traffic Organic lên 20%" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">KPI / Số lượng</label>
                            <input type="number" name="quantityTarget" min="0" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Đơn vị tính</label>
                            <input type="text" name="unit" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" placeholder="VD: bài, link..." />
                        </div>
                    </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Ngày bắt đầu</label>
                        <input type="date" name="startDate" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Ngày kết thúc</label>
                        <input type="date" name="endDate" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                    </div>
                </div>

                {/* People */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Người giao</label>
                        <select name="assignerId" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                            <option value="">-- Chọn --</option>
                            {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Người thực hiện</label>
                        <select name="assigneeId" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                            <option value="">-- Chọn --</option>
                            {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Bộ phận nhận tin (ngăn cách bởi dấu phẩy)</label>
                    <input type="text" name="recipients" defaultValue="SEO, Content" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Độ ưu tiên</label>
                        <select name="priority" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                            <option value="Medium">Bình thường (Medium)</option>
                            <option value="High">Quan trọng (High)</option>
                            <option value="Urgent">Khẩn cấp (Urgent)</option>
                            <option value="Low">Ưu tiên sau (Backlog)</option>
                        </select>
                    </div>
                    {/* Cost Field - Accounting/Leader Only */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Chi phí (VND) - (Tùy chọn)</label>
                        <input type="number" name="cost" min="0" defaultValue="0" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" placeholder="Nhập số tiền..." />
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 pt-4">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Lưu công việc</button>
                </div>
            </form>
        </Modal>
    );
};

export default AddSEOTaskModal;
