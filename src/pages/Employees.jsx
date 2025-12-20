import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import EditEmployeeModal from '../components/common/EditEmployeeModal';
import { Search, Plus, Trash2, Pencil } from 'lucide-react';

const Employees = () => {
    const { employees, addEmployee, deleteEmployee, currentUser, checkPermission, teams } = useStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Helper function to get team names
    const getTeamNames = (teamIds) => {
        if (!teamIds || !Array.isArray(teamIds) || teamIds.length === 0) return '-';
        return teamIds.map(id => {
            const team = teams?.find(t => t.id === id);
            return team ? team.name : null;
        }).filter(Boolean).join(', ') || '-';
    };

    const filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        addEmployee({
            name: formData.get('name'),
            position: formData.get('position'),
            department: formData.get('department'),
            role: formData.get('role'),
            email: formData.get('email'),
            status: 'Active',
        });
        setIsModalOpen(false);
    };

    const isAdminOrLeader = currentUser.role === 'Admin' || currentUser.role === 'Leader';

    return (
        <div className="space-y-6 fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Tìm kiếm nhân sự..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64 text-sm"
                    />
                </div>
                {isAdminOrLeader && (
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium transition-colors shadow-lg shadow-blue-600/30"
                    >
                        <Plus className="w-4 h-4" />
                        Thêm nhân viên
                    </button>
                )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 border-b border-slate-100 text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Nhân viên</th>
                                <th className="px-6 py-4 font-semibold">Chức vụ</th>
                                <th className="px-6 py-4 font-semibold">Phòng ban</th>
                                <th className="px-6 py-4 font-semibold">Team</th>
                                <th className="px-6 py-4 font-semibold">Quyền</th>
                                <th className="px-6 py-4 font-semibold">Trạng thái</th>
                                <th className="px-6 py-4 font-semibold text-right">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredEmployees.map(emp => (
                                <tr key={emp.id} className="hover:bg-slate-50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={emp.avatar} className="w-10 h-10 rounded-full border border-slate-200" alt={emp.name} />
                                            <div>
                                                <p className="font-bold text-slate-800">{emp.name}</p>
                                                <p className="text-xs text-slate-500">{emp.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-slate-700">{emp.position}</td>
                                    <td className="px-6 py-4 text-slate-500">{emp.department}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-xs font-medium rounded-lg">
                                            {getTeamNames(emp.teamIds)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-xs font-mono text-slate-500">{emp.role}</td>
                                    <td className="px-6 py-4"><Badge status={emp.status} /></td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            {checkPermission('edit', 'employee', emp) && (
                                                <button
                                                    onClick={() => setEditingEmployee(emp)}
                                                    className="text-slate-400 hover:text-blue-500 p-2 hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="Chỉnh sửa"
                                                >
                                                    <Pencil className="w-4 h-4" />
                                                </button>
                                            )}
                                            {checkPermission('delete', 'employee', emp) && (
                                                <button
                                                    onClick={() => deleteEmployee(emp.id)}
                                                    className="text-slate-400 hover:text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Xóa"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredEmployees.length === 0 && <div className="p-8 text-center text-slate-500">Chưa có nhân viên nào.</div>}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Thêm nhân viên mới">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Họ và tên</label>
                        <input type="text" name="name" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Chức vụ</label>
                            <input type="text" name="position" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Phòng ban</label>
                            <select name="department" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                                <option value="SEO">SEO</option>
                                <option value="Content">Content</option>
                                <option value="Account">Account/BD</option>
                                <option value="Kế toán">Kế toán</option>
                                <option value="HR">HR</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Phân quyền</label>
                        <select name="role" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="Staff">Staff (Nhân viên)</option>
                            <option value="Leader">Leader (Trưởng nhóm)</option>
                            <option value="Admin">Admin (Quản trị)</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <input type="email" name="email" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Lưu nhân sự</button>
                    </div>
                </form>
            </Modal>

            <EditEmployeeModal
                isOpen={!!editingEmployee}
                onClose={() => setEditingEmployee(null)}
                employee={editingEmployee}
            />
        </div>
    );
};

export default Employees;
