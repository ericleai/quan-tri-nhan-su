import React, { useEffect } from 'react';
import Modal from './Modal';
import { useStore } from '../../context/StoreContext';

const EditSEOTaskModal = ({ isOpen, onClose, task }) => {
    const { updateTask, employees } = useStore();

    if (!task) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        const updates = {
            title: formData.get('title'),
            assignerId: formData.get('assignerId'),
            assigneeId: formData.get('assigneeId'),
            recipients: formData.get('recipients').split(',').map(s => s.trim()),
            priority: formData.get('priority'),
            status: formData.get('status'),
            startDate: formData.get('startDate'),
            endDate: formData.get('endDate'),
            quantityTarget: parseInt(formData.get('quantityTarget') || 0),
            quantityActual: parseInt(formData.get('quantityActual') || 0),
            unit: formData.get('unit'),
            okr_goal: formData.get('okr_goal'),
            cost: parseInt(formData.get('cost') || 0),
            approvalStatus: formData.get('approvalStatus'),
            isPaid: formData.get('isPaid') === 'true'
        };

        updateTask(task.id, updates);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Cập nhật công việc: ${task.title}`}>
            <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
                {/* Core Info */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Tên công việc <span className="text-red-500">*</span></label>
                    <input type="text" name="title" defaultValue={task.title} required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>

                {/* OKR & KPI - Update Actual Here */}
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 space-y-3">
                    <h4 className="text-xs font-bold text-blue-800 uppercase flex justify-between">
                        <span>Cập nhật tiến độ</span>
                        <span className="text-xs font-normal normal-case text-blue-600">
                            {task.quantityTarget > 0 ? `Tiến độ hiện tại: ${Math.round((task.quantityActual / task.quantityTarget) * 100)}%` : 'Chưa đặt KPI'}
                        </span>
                    </h4>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Đã hoàn thành (Actual)</label>
                            <input type="number" name="quantityActual" min="0" defaultValue={task.quantityActual} className="w-full border border-blue-300 ring-2 ring-blue-100 rounded-lg px-3 py-2 text-sm font-bold text-blue-800" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Mục tiêu (Target)</label>
                            <input type="number" name="quantityTarget" min="0" defaultValue={task.quantityTarget} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Đơn vị tính</label>
                        <input type="text" name="unit" defaultValue={task.unit} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Mục tiêu OKR</label>
                        <input type="text" name="okr_goal" defaultValue={task.okr_goal} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                    </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Ngày bắt đầu</label>
                        <input type="date" name="startDate" defaultValue={task.startDate} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Ngày kết thúc</label>
                        <input type="date" name="endDate" defaultValue={task.endDate} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                    </div>
                </div>

                {/* People */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Người giao</label>
                        <select name="assignerId" defaultValue={task.assignerId} required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                            <option value="">-- Chọn --</option>
                            {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Người thực hiện</label>
                        <select name="assigneeId" defaultValue={task.assigneeId} required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                            <option value="">-- Chọn --</option>
                            {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Bộ phận nhận tin</label>
                    <input type="text" name="recipients" defaultValue={task.recipients?.join(', ')} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Độ ưu tiên</label>
                        <select name="priority" defaultValue={task.priority} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                            <option value="Medium">Bình thường (Medium)</option>
                            <option value="High">Quan trọng (High)</option>
                            <option value="Urgent">Khẩn cấp (Urgent)</option>
                            <option value="Low">Ưu tiên sau (Backlog)</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Trạng thái</label>
                        <select name="status" defaultValue={task.status} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                            <option value="To Do">To Do</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Pending">Pending</option>
                            <option value="Done">Done</option>
                        </select>
                    </div>
                </div>

                {/* Accounting Section */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-3">
                    <h4 className="text-xs font-bold text-slate-500 uppercase">Kế toán & Thanh toán</h4>
                    <div className="grid grid-cols-3 gap-3">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Chi phí</label>
                            <input type="number" name="cost" defaultValue={task.cost} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Duyệt chi</label>
                            <select name="approvalStatus" defaultValue={task.approvalStatus} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                                <option value="Pending">Chờ duyệt</option>
                                <option value="Approved">Đã duyệt</option>
                                <option value="Rejected">Từ chối</option>
                                <option value="N/A">N/A</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Thanh toán</label>
                            <select name="isPaid" defaultValue={task.isPaid ? 'true' : 'false'} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                                <option value="false">Chưa TT</option>
                                <option value="true">Đã TT</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 pt-4">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Cập nhật</button>
                </div>
            </form>
        </Modal>
    );
};

export default EditSEOTaskModal;
