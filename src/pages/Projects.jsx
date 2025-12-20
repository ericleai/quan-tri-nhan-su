import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Plus, FolderKanban, Calendar, BarChart3, Trash2, AlertCircle, Pencil, UserCircle, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Modal from '../components/common/Modal';
import EditProjectModal from '../components/common/EditProjectModal';
import clsx from 'clsx';

const Projects = () => {
    const { projects, tasks, addProject, deleteProject, currentUser, checkPermission, teams, employees } = useStore();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);

    // Helper to get employee name by ID
    const getEmployeeName = (id) => {
        if (!id) return 'Chưa chọn';
        const emp = employees?.find(e => e.id === id);
        return emp ? emp.name : 'Không rõ';
    };

    // Filter projects based on Permissions
    const visibleProjects = projects.filter(project => checkPermission('view', 'project', project));

    const handleCreateSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        addProject({
            name: formData.get('name'),
            client: formData.get('client'),
            startDate: formData.get('startDate'),
            duration: parseInt(formData.get('duration')),
        });
        setIsCreateModalOpen(false);
    };

    return (
        <div className="space-y-6 fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Dự án SEO</h1>
                    <p className="text-slate-500 text-sm">Quản lý các chiến dịch và tiến độ</p>
                </div>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium shadow-lg shadow-blue-600/30 transition-all"
                >
                    <Plus className="w-4 h-4" />
                    Tạo dự án mới
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleProjects.map(project => (
                    <div key={project.id} className="group relative bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all h-full flex flex-col">


                        <Link to={`/projects/${project.id}`} className="block h-full pt-2">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-start gap-3">
                                    <div className={clsx(
                                        "p-3 rounded-xl transition-transform group-hover:scale-105",
                                        project.status === 'Pending' ? 'bg-yellow-50 text-yellow-600' : 'bg-blue-50 text-blue-600'
                                    )}>
                                        {project.status === 'Pending' ? <AlertCircle className="w-6 h-6" /> : <FolderKanban className="w-6 h-6" />}
                                    </div>
                                    <div className="mt-1">
                                        <div className="flex flex-col gap-1">
                                            <span className={clsx(
                                                "w-fit px-2 py-0.5 text-[10px] font-bold rounded-full border",
                                                project.status === 'Pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' : 'bg-green-50 text-green-600 border-green-100'
                                            )}>
                                                {project.status}
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{project.department || 'General'}</span>
                                            {(() => {
                                                const team = teams?.find(t => t.id === project.teamId);
                                                return team ? (
                                                    <span className="px-1.5 py-0.5 bg-indigo-50 text-indigo-600 text-[9px] font-bold rounded-md">
                                                        {team.name}
                                                    </span>
                                                ) : null;
                                            })()}
                                        </div>
                                    </div>
                                </div>

                                {/* Actions Right Aligned */}
                                <div className="flex gap-1 z-20">
                                    {checkPermission('edit', 'project', project) && (
                                        <>
                                            <button
                                                onClick={(e) => { e.preventDefault(); setEditingProject(project); }}
                                                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="Chỉnh sửa"
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={(e) => { e.preventDefault(); deleteProject(project.id); }}
                                                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                title="Xóa dự án"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>

                            <h3 className="font-bold text-lg text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">{project.name}</h3>
                            <p className="text-slate-500 text-sm mb-4">{project.client}</p>

                            {/* KPI Dashboard Box */}
                            <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100 mb-4">
                                {(() => {
                                    // Use independent KPI Dashboard data
                                    const kpi = project.kpiDashboard || { top3: 0, top5: 0, top10: 0, traffic: 0 };

                                    return (
                                        <>
                                            <div className="text-[10px] font-bold text-slate-400 uppercase mb-2 flex items-center gap-1">
                                                <BarChart3 className="w-3 h-3" /> MỤC TIÊU
                                            </div>
                                            <div className="grid grid-cols-4 gap-2 text-center">
                                                <div className="bg-white rounded-lg p-1.5 shadow-sm border border-slate-100">
                                                    <div className="text-[10px] text-slate-400 font-bold mb-0.5">TOP 3</div>
                                                    <div className="text-xs font-bold text-blue-600">{kpi.top3}%</div>
                                                </div>
                                                <div className="bg-white rounded-lg p-1.5 shadow-sm border border-slate-100">
                                                    <div className="text-[10px] text-slate-400 font-bold mb-0.5">TOP 5</div>
                                                    <div className="text-xs font-bold text-blue-600">{kpi.top5}%</div>
                                                </div>
                                                <div className="bg-white rounded-lg p-1.5 shadow-sm border border-slate-100">
                                                    <div className="text-[10px] text-slate-400 font-bold mb-0.5">TOP 10</div>
                                                    <div className="text-xs font-bold text-blue-600">{kpi.top10}%</div>
                                                </div>
                                                <div className="bg-white rounded-lg p-1.5 shadow-sm border border-slate-100">
                                                    <div className="text-[10px] text-slate-400 font-bold mb-0.5">TRAFFIC</div>
                                                    <div className="text-xs font-bold text-orange-600">
                                                        {kpi.traffic >= 1000 ? `${(kpi.traffic / 1000).toFixed(1)}k` : kpi.traffic}
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    );
                                })()}
                            </div>

                            {project.pendingReason && (
                                <div className="mb-4 bg-yellow-50 px-3 py-2 rounded-lg text-xs text-yellow-800 border border-yellow-100">
                                    ⚠️ {project.pendingReason}
                                </div>
                            )}

                            {/* Project Roles Section */}
                            {project.roles && (
                                <div className="bg-gradient-to-r from-slate-50 to-indigo-50/30 rounded-xl p-3 border border-slate-100 mb-4">
                                    <div className="text-[10px] font-bold text-slate-400 uppercase mb-2 flex items-center gap-1">
                                        <UserCircle className="w-3 h-3" /> PHÂN CÔNG
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                                        <div className="bg-white/80 rounded-lg px-2 py-1.5 border border-slate-100">
                                            <span className="text-slate-400">PM:</span>
                                            <span className="ml-1 font-medium text-slate-700">{getEmployeeName(project.roles.projectManager)}</span>
                                        </div>
                                        <div className="bg-white/80 rounded-lg px-2 py-1.5 border border-slate-100">
                                            <span className="text-slate-400">Lead SEO:</span>
                                            <span className="ml-1 font-medium text-blue-600">{getEmployeeName(project.roles.leadSEO)}</span>
                                        </div>
                                        <div className="bg-white/80 rounded-lg px-2 py-1.5 border border-slate-100">
                                            <span className="text-slate-400">Lead Content:</span>
                                            <span className="ml-1 font-medium text-pink-600">{getEmployeeName(project.roles.leadContent)}</span>
                                        </div>
                                        <div className="bg-white/80 rounded-lg px-2 py-1.5 border border-slate-100 flex items-center gap-1">
                                            <Users className="w-3 h-3 text-slate-400" />
                                            <span className="text-slate-400">Triển khai:</span>
                                            <span className="ml-1 font-bold text-indigo-600">{project.roles.implementationTeam?.length || 0}</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="mt-auto space-y-4">
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <Calendar className="w-4 h-4" />
                                    <span>Bắt đầu: {project.startDate}</span>
                                    <span className="mx-1">•</span>
                                    <span>{project.duration} tháng</span>
                                </div>

                                <div>
                                    <div className="flex justify-between text-xs font-medium mb-1.5">
                                        <span className="text-slate-600">Tiến độ</span>
                                        <span className={clsx(project.status === 'Pending' ? 'text-yellow-600' : "text-blue-600")}>{project.progress}%</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className={clsx("h-full rounded-full", project.status === 'Pending' ? 'bg-yellow-500' : "bg-blue-500")}
                                            style={{ width: `${project.progress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>

            <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Khởi tạo dự án SEO">
                <form onSubmit={handleCreateSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Tên dự án</label>
                        <input type="text" name="name" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="VD: SEO Tổng thể Brand X" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Khách hàng / Brand</label>
                        <input type="text" name="client" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="VD: Công ty ABC" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Ngày bắt đầu</label>
                            <input type="date" name="startDate" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Thời hạn (Tháng)</label>
                            <input type="number" name="duration" defaultValue={12} min={1} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <button type="button" onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Tạo dự án</button>
                    </div>
                </form>
            </Modal>

            <EditProjectModal
                isOpen={!!editingProject}
                onClose={() => setEditingProject(null)}
                project={editingProject}
            />
        </div>
    );
};

export default Projects;
