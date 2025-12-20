import React, { useEffect } from 'react';
import Modal from './Modal';
import { useStore } from '../../context/StoreContext';

const EditEmployeeModal = ({ isOpen, onClose, employee }) => {
    const { updateEmployee, teams } = useStore();

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        // Handle multiple team selection
        const selectedTeams = [];
        teams.forEach(team => {
            if (formData.get(`team_${team.id}`)) {
                selectedTeams.push(team.id);
            }
        });

        const updatedData = {
            name: formData.get('name'),
            position: formData.get('position'),
            department: formData.get('department'),
            role: formData.get('role'),
            email: formData.get('email'),
            status: formData.get('status'),
            teamIds: selectedTeams,
        };

        updateEmployee(employee.id, updatedData);
        onClose();
    };

    if (!employee) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Chỉnh sửa nhân sự: ${employee.name}`}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Họ và tên</label>
                    <input type="text" name="name" defaultValue={employee.name} required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Chức vụ</label>
                        <input type="text" name="position" defaultValue={employee.position} required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Phòng ban</label>
                        <select name="department" defaultValue={employee.department} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="SEO">SEO</option>
                            <option value="Content">Content</option>
                            <option value="Account">Account/BD</option>
                            <option value="Kế toán">Kế toán</option>
                            <option value="HR">HR</option>
                            <option value="Management">Management</option>
                        </select>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Quyền hạn</label>
                        <select name="role" defaultValue={employee.role} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="Staff">Staff (Nhân viên)</option>
                            <option value="Leader">Leader (Trưởng nhóm)</option>
                            <option value="Admin">Admin (Quản trị)</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Trạng thái</label>
                        <select name="status" defaultValue={employee.status} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="On Leave">On Leave</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Team (Có thể chọn nhiều)</label>
                    <div className="space-y-2 border border-slate-300 rounded-lg p-3 max-h-40 overflow-y-auto">
                        {teams?.map(team => (
                            <label key={team.id} className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 p-1 rounded">
                                <input
                                    type="checkbox"
                                    name={`team_${team.id}`}
                                    defaultChecked={employee.teamIds?.includes(team.id)}
                                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                />
                                <span className="text-sm text-slate-700">{team.name}</span>
                            </label>
                        ))}
                        {teams?.length === 0 && <p className="text-sm text-slate-400 italic">Chưa có team nào.</p>}
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input type="email" name="email" defaultValue={employee.email} required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Lưu thay đổi</button>
                </div>
            </form>
        </Modal>
    );
};

export default EditEmployeeModal;
