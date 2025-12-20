import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import Modal from '../components/common/Modal';
import { Plus, Users, Pencil, Trash2, FolderKanban, UserCircle, Eye } from 'lucide-react';
import TeamDetailModal from '../components/common/TeamDetailModal';

const TeamManagement = () => {
    const { teams, addTeam, updateTeam, deleteTeam, checkPermission, employees, projects, currentUser } = useStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTeam, setEditingTeam] = useState(null);
    const [viewingTeam, setViewingTeam] = useState(null);

    // Permission check: Only Admin and optionally Managers
    // Simplified: check if user can 'edit' 'team' (not resource specific currently, just role check)
    // For now assume Admin only or Leaders
    // We'll use a simple role check here for access to the page content
    if (currentUser.role !== 'Admin' && currentUser.role !== 'Leader') {
        return <div className="p-6 text-center text-slate-500">Bạn không có quyền truy cập trang này.</div>;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const descriptions = formData.get('description');

        if (editingTeam) {
            updateTeam(editingTeam.id, { name, descriptions });
        } else {
            addTeam({ name, descriptions, members: [] });
        }
        handleCloseModal();
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingTeam(null);
    };

    const openEditModal = (team) => {
        setEditingTeam(team);
        setIsModalOpen(true);
    };

    const getMemberCount = (teamId) => {
        return employees.filter(e => e.teamIds?.includes(teamId)).length;
    };

    // Helper to get projects for a team
    const getTeamProjects = (teamId) => {
        return projects.filter(p => p.teamId === teamId);
    };

    // Helper to get employee name
    const getEmployeeName = (id) => {
        if (!id) return 'Chưa chọn';
        const emp = employees?.find(e => e.id === id);
        return emp ? emp.name : 'Không rõ';
    };

    return (
        <div className="space-y-6 fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Quản lý Team</h1>
                    <p className="text-slate-500 text-sm">Tạo và quản lý các đội nhóm làm việc</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium shadow-lg shadow-blue-600/30 transition-all"
                >
                    <Plus className="w-4 h-4" />
                    Tạo Team mới
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teams.map(team => (
                    <div key={team.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                                <Users className="w-6 h-6" />
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setViewingTeam(team)}
                                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                    title="Xem chi tiết"
                                >
                                    <Eye className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => openEditModal(team)}
                                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                    <Pencil className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => deleteTeam(team.id)}
                                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1">{team.name}</h3>
                        <p className="text-slate-500 text-sm mb-3">{team.descriptions || team.description || 'Chưa có mô tả'}</p>

                        {/* Team Leader */}
                        {team.leaderId && (
                            <div className="flex items-center gap-2 text-xs text-slate-600 mb-2">
                                <UserCircle className="w-4 h-4 text-blue-500" />
                                <span className="font-medium">Leader: {getEmployeeName(team.leaderId)}</span>
                            </div>
                        )}

                        <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-lg mb-3">
                            <Users className="w-4 h-4" />
                            <span>{getMemberCount(team.id)} thành viên</span>
                        </div>

                        {/* Projects of this team */}
                        {(() => {
                            const teamProjects = getTeamProjects(team.id);
                            return teamProjects.length > 0 ? (
                                <div className="border-t border-slate-100 pt-3">
                                    <div className="text-[10px] font-bold text-slate-400 uppercase mb-2 flex items-center gap-1">
                                        <FolderKanban className="w-3 h-3" /> DỰ ÁN
                                    </div>
                                    <div className="space-y-1">
                                        {teamProjects.slice(0, 3).map(p => (
                                            <div key={p.id} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md truncate">
                                                {p.name}
                                            </div>
                                        ))}
                                        {teamProjects.length > 3 && (
                                            <div className="text-xs text-slate-400">+{teamProjects.length - 3} dự án khác</div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-xs text-slate-400 italic">Chưa có dự án</div>
                            );
                        })()}
                    </div>
                ))}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingTeam ? 'Chỉnh sửa Team' : 'Tạo Team mới'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Tên Team</label>
                        <input
                            type="text"
                            name="name"
                            defaultValue={editingTeam?.name}
                            required
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Ví dụ: Team SEO, Team Dev..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Mô tả</label>
                        <textarea
                            name="description"
                            defaultValue={editingTeam?.descriptions}
                            rows="3"
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Mô tả ngắn về nhiệm vụ của team..."
                        />
                    </div>
                    <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                        <button type="button" onClick={handleCloseModal} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">
                            {editingTeam ? 'Lưu thay đổi' : 'Tạo Team'}
                        </button>
                    </div>
                </form>
            </Modal>

            <TeamDetailModal
                isOpen={!!viewingTeam}
                onClose={() => setViewingTeam(null)}
                team={viewingTeam}
                employees={employees}
                projects={projects}
            />
        </div>
    );
};

export default TeamManagement;
