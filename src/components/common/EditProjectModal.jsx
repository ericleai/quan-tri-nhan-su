import React, { useEffect, useState } from 'react';
import Modal from './Modal';
import { useStore } from '../../context/StoreContext';

const EditProjectModal = ({ isOpen, onClose, project }) => {
    const { updateProject, teams, employees } = useStore();

    // Internal state for form feedback if needed, but direct submission works too.
    // Using defaultValues directly in form.

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        // Handle implementation team multi-select
        const implementationTeam = [];
        employees.forEach(emp => {
            if (formData.get(`impl_${emp.id}`)) {
                implementationTeam.push(emp.id);
            }
        });

        const updatedData = {
            name: formData.get('name'),
            client: formData.get('client'),
            status: formData.get('status'),
            startDate: formData.get('startDate'),
            duration: parseInt(formData.get('duration')),
            progress: parseInt(formData.get('progress')),
            pendingReason: formData.get('pendingReason'),
            teamId: formData.get('teamId') || null,
            roles: {
                projectManager: formData.get('projectManager') || null,
                leadSEO: formData.get('leadSEO') || null,
                leadContent: formData.get('leadContent') || null,
                implementationTeam: implementationTeam
            },
            kpiDashboard: {
                top3: parseInt(formData.get('kpiTop3') || 0),
                top5: parseInt(formData.get('kpiTop5') || 0),
                top10: parseInt(formData.get('kpiTop10') || 0),
                traffic: parseInt(formData.get('kpiTraffic') || 0)
            }
        };

        updateProject(project.id, updatedData);
        onClose();
    };

    if (!project) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Chỉnh sửa dự án: ${project.name}`}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Tên dự án</label>
                    <input type="text" name="name" defaultValue={project.name} required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Khách hàng</label>
                    <input type="text" name="client" defaultValue={project.client} required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Ngày bắt đầu</label>
                        <input type="date" name="startDate" defaultValue={project.startDate} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Thời hạn (Tháng)</label>
                        <input type="number" name="duration" defaultValue={project.duration} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Trạng thái</label>
                        <select name="status" defaultValue={project.status} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                            <option value="Planning">Planning</option>
                            <option value="Active">Active</option>
                            <option value="Pending">Pending (Bị kẹt)</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Tiến độ (%)</label>
                        <input type="number" name="progress" min="0" max="100" defaultValue={project.progress} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                    </div>
                </div>

                {/* Conditional Pending Reason (Always customizable but highlighted if pending) */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Lý do Pending (Nếu có)</label>
                    <input type="text" name="pendingReason" defaultValue={project.pendingReason || ''} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-500 outline-none" placeholder="VD: Đợi khách hàng duyệt..." />
                </div>

                {/* Team Selection */}
                <div className="pt-4 border-t border-slate-100">
                    <label className="block text-sm font-bold text-slate-800 mb-2">Team phụ trách</label>
                    <select name="teamId" defaultValue={project.teamId || ''} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
                        <option value="">-- Chọn Team --</option>
                        {teams?.map(team => (
                            <option key={team.id} value={team.id}>{team.name}</option>
                        ))}
                    </select>
                </div>

                {/* Project Roles Assignment */}
                <div className="pt-4 border-t border-slate-100">
                    <label className="block text-sm font-bold text-slate-800 mb-3">Phân công vai trò</label>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Quản lý tổng thể (PM)</label>
                            <select name="projectManager" defaultValue={project.roles?.projectManager || ''} className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm bg-white">
                                <option value="">-- Chọn --</option>
                                {employees?.map(emp => (
                                    <option key={emp.id} value={emp.id}>{emp.name} ({emp.position})</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Lead SEO</label>
                            <select name="leadSEO" defaultValue={project.roles?.leadSEO || ''} className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm bg-white">
                                <option value="">-- Chọn --</option>
                                {employees?.filter(e => e.department === 'SEO' || e.role === 'Leader').map(emp => (
                                    <option key={emp.id} value={emp.id}>{emp.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Lead Content</label>
                            <select name="leadContent" defaultValue={project.roles?.leadContent || ''} className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm bg-white">
                                <option value="">-- Chọn --</option>
                                {employees?.filter(e => e.department === 'Content' || e.role === 'Leader').map(emp => (
                                    <option key={emp.id} value={emp.id}>{emp.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Implementation Team */}
                    <div className="mt-3">
                        <label className="block text-xs font-medium text-slate-600 mb-2">Team Triển khai (Chọn nhiều)</label>
                        <div className="border border-slate-300 rounded-lg p-2 max-h-32 overflow-y-auto space-y-1">
                            {employees?.filter(e => e.department === 'SEO' || e.department === 'Content').map(emp => (
                                <label key={emp.id} className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 p-1 rounded text-xs">
                                    <input
                                        type="checkbox"
                                        name={`impl_${emp.id}`}
                                        defaultChecked={project.roles?.implementationTeam?.includes(emp.id)}
                                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <span className="text-slate-700">{emp.name}</span>
                                    <span className="text-slate-400">({emp.department})</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* KPI Dashboard Quick View */}
                <div className="pt-4 border-t border-slate-100">
                    <label className="block text-sm font-bold text-slate-800 mb-3">KPI Dashboard (Hiển thị bên ngoài)</label>
                    <div className="grid grid-cols-4 gap-3">
                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-1">TOP 3 (%)</label>
                            <input type="number" name="kpiTop3" defaultValue={project.kpiDashboard?.top3 || 0} className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm text-center font-bold text-blue-600" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-1">TOP 5 (%)</label>
                            <input type="number" name="kpiTop5" defaultValue={project.kpiDashboard?.top5 || 0} className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm text-center font-bold text-blue-600" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-1">TOP 10 (%)</label>
                            <input type="number" name="kpiTop10" defaultValue={project.kpiDashboard?.top10 || 0} className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm text-center font-bold text-blue-600" />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-1">TRAFFIC</label>
                            <input type="number" name="kpiTraffic" defaultValue={project.kpiDashboard?.traffic || 0} className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm text-center font-bold text-orange-600" />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Lưu thay đổi</button>
                </div>
            </form>
        </Modal>
    );
};

export default EditProjectModal;
