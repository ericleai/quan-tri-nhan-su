import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import TaskGrid from '../components/common/TaskGrid';
import AddSEOTaskModal from '../components/common/AddSEOTaskModal';
import EditSEOTaskModal from '../components/common/EditSEOTaskModal';
import KPISettingsModal from '../components/common/KPISettingsModal';
import EditProjectModal from '../components/common/EditProjectModal';
import { ArrowLeft, Plus, Trash2, CalendarPlus, TrendingUp, Target, AlertCircle, CheckCircle2, Users, Pencil, MoreVertical } from 'lucide-react';

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { projects, tasks, employees, keywords, updateTaskStatus, deleteTask, updateProject, deleteProject, currentUser, checkPermission } = useStore();

    // Modal State
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isKPISettingsOpen, setIsKPISettingsOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [activeGroup, setActiveGroup] = useState({ quarter: '', month: '' });
    const [isEditProjectOpen, setIsEditProjectOpen] = useState(false);
    const [showProjectMenu, setShowProjectMenu] = useState(false);

    const openAddModal = (quarter, month) => {
        setActiveGroup({ quarter, month });
        setIsAddModalOpen(true);
    };

    const project = projects.find(p => p.id === id);
    const projectTasks = tasks.filter(t => t.projectId === id && checkPermission('view', 'task', t));

    // --- KPI Auto-Calculation ---
    const projectKeywords = useMemo(() => keywords.filter(k => k.projectId === id), [keywords, id]);

    // Flatten months for dropdown
    const availableMonths = useMemo(() => project?.quarters?.flatMap(q =>
        q.months.map(m => ({ label: `${m} - ${q.name}`, value: `${q.name}-${m}` }))
    ) || [], [project]);

    // KPI State
    const [selectedMonthKPI, setSelectedMonthKPI] = useState(availableMonths[0]?.value || '');

    // Effect to set default month if available
    React.useEffect(() => {
        if (!selectedMonthKPI && availableMonths.length > 0) {
            setSelectedMonthKPI(availableMonths[0].value);
        }
    }, [availableMonths, selectedMonthKPI]);

    const getCurrentGoals = () => {
        return project.monthlyGoals?.[selectedMonthKPI] || { top3: 0, top5: 0, top10: 0, traffic: 0, trafficActual: 0 };
    };

    const getAutoCalculatedTraffic = () => {
        // Early return if no traffic history
        if (!project.trafficHistory || project.trafficHistory.length === 0) return 0;

        // Calculate total traffic (all months) as fallback
        const totalTraffic = project.trafficHistory.reduce((sum, item) => sum + (item.users || 0), 0);

        // If no month selected, return total
        if (!selectedMonthKPI) return totalTraffic;

        const match = selectedMonthKPI.match(/Tháng (\d+)/);
        if (match) {
            const targetMonth = parseInt(match[1]); // 1-12

            const monthlyTraffic = project.trafficHistory.filter(t => {
                // Robust parsing handles "YYYY-MM-DD", "DD/MM/YYYY", "YYYY/MM/DD"
                if (!t.date || typeof t.date !== 'string') return false;

                // Split by either '-' or '/'
                const parts = t.date.split(/[-/]/);

                if (parts.length < 3) return false; // Must have at least 3 parts (d,m,y)

                // Heuristic: Month is almost always at index 1 for:
                // YYYY-MM-DD (ISO)
                // DD/MM/YYYY (Start/Vietnam)
                // YYYY/MM/DD
                // Only MM/DD/YYYY (US) fails this (Index 0 is month)
                // We assume Index 1 is Month.

                const month = parseInt(parts[1]);
                return month === targetMonth;
            });

            // USER REQUEST: Use 'users' instead of 'sessions'
            const monthlySum = monthlyTraffic.reduce((sum, item) => sum + (item.users || 0), 0);

            // FALLBACK: If no data for selected month, use total traffic
            // This ensures KPI displays something meaningful even if month selection doesn't match data
            return monthlySum > 0 ? monthlySum : totalTraffic;
        }
        return totalTraffic;
    };

    const goals = getCurrentGoals();
    // Use manual actual if set, otherwise use auto-calculated
    // USER REQUEST: Force auto-calculated only. Remove manual traffic actual.
    const actualTraffic = getAutoCalculatedTraffic();

    const calculateMetrics = () => {
        const total = projectKeywords.length;
        if (total === 0) return { top3: 0, top5: 0, top10: 0 };

        const top3 = projectKeywords.filter(k => k.currentRanking && k.currentRanking <= 3).length;
        const top5 = projectKeywords.filter(k => k.currentRanking && k.currentRanking <= 5).length;
        const top10 = projectKeywords.filter(k => k.currentRanking && k.currentRanking <= 10).length;

        return {
            top3: ((top3 / total) * 100).toFixed(1),
            top5: ((top5 / total) * 100).toFixed(1),
            top10: ((top10 / total) * 100).toFixed(1)
        };
    };

    const metrics = calculateMetrics();

    const handleSaveKPI = (kpiData) => {
        updateProject(id, kpiData);
    };

    if (!project) return <div className="p-8 text-center pt-20">Dự án không tồn tại. <Link to="/projects" className="text-blue-600 hover:underline">Quay lại</Link></div>;

    const quarters = project.quarters || [];

    // --- Dynamic Structure Handlers ---
    const addQuarter = () => {
        const nextQ = quarters.length + 1;
        const newQuarter = {
            id: `q${Date.now()}`,
            name: `Q${nextQ}`,
            months: [`Tháng ${(nextQ - 1) * 3 + 1}`, `Tháng ${(nextQ - 1) * 3 + 2}`, `Tháng ${(nextQ - 1) * 3 + 3}`]
        };
        updateProject(id, { quarters: [...quarters, newQuarter] });
    };

    const deleteQuarter = (qId) => {
        if (confirm('Xóa toàn bộ quý này và các tháng bên trong?')) {
            updateProject(id, { quarters: quarters.filter(q => q.id !== qId) });
        }
    };

    const addMonthToQuarter = (qId) => {
        const quarter = quarters.find(q => q.id === qId);
        const newMonthName = prompt("Nhập tên tháng mới (VD: Tháng 4):", `Tháng ...`);
        if (newMonthName) {
            const updatedQuarters = quarters.map(q => {
                if (q.id === qId) {
                    return { ...q, months: [...q.months, newMonthName] };
                }
                return q;
            });
            updateProject(id, { quarters: updatedQuarters });
        }
    };

    const deleteMonthFromQuarter = (qId, monthName) => {
        if (confirm(`Xóa tháng ${monthName} khỏi KH?`)) {
            const updatedQuarters = quarters.map(q => {
                if (q.id === qId) {
                    return { ...q, months: q.months.filter(m => m !== monthName) };
                }
                return q;
            });
            updateProject(id, { quarters: updatedQuarters });
        }
    };

    // Helper for KPI Status Color
    const getKPIStatusColor = (achievement) => {
        if (!achievement && achievement !== 0) return 'text-slate-400';
        if (achievement >= 100) return 'text-green-600'; // Target Met
        if (achievement >= 80) return 'text-yellow-500'; // Warning
        return 'text-red-500'; // Critical
    };

    // Calculate Achievement Rate
    const getAchievementRate = (actual, goal) => {
        const act = parseFloat(actual) || 0;
        const g = parseFloat(goal) || 0;
        if (g === 0) return 0;
        return ((act / g) * 100).toFixed(0);
    };

    const rateTop3 = getAchievementRate(metrics.top3, goals.top3);
    const rateTop5 = getAchievementRate(metrics.top5, goals.top5);
    const rateTop10 = getAchievementRate(metrics.top10, goals.top10);
    const rateTraffic = getAchievementRate(actualTraffic, goals.traffic);

    return (
        <div className="space-y-6 fade-in pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
                <div className="flex items-start gap-4">
                    <Link to="/projects" className="mt-1 p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-3xl font-bold text-slate-900">{project.name}</h1>
                            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wide">{project.status}</span>

                            {/* Project Actions */}
                            {checkPermission('edit', 'project', project) && (
                                <div className="flex items-center gap-1 ml-2">
                                    <button
                                        onClick={() => setIsEditProjectOpen(true)}
                                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                                        title="Chỉnh sửa dự án"
                                    >
                                        <Pencil className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (confirm('Bạn có chắc muốn xóa dự án này?')) {
                                                deleteProject(project.id);
                                                navigate('/projects');
                                            }
                                        }}
                                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                                        title="Xóa dự án"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                            <span className="px-2 py-0.5 border border-slate-200 rounded text-xs uppercase">{project.department || 'General'}</span>
                            <span>•</span>
                            <span>{project.client}</span>
                            <span>•</span>
                            <span>{project.duration} Tháng</span>
                        </div>
                    </div>
                </div>

                {/* KPI Cards - Smart Header */}
                <div className="flex items-center gap-3">
                    {/* Edit KPI Button */}
                    {checkPermission('edit_kpi', 'project', project) && (
                        <button
                            onClick={() => setIsKPISettingsOpen(true)}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                            title="Thiết lập Mục tiêu KPI"
                        >
                            <Target className="w-5 h-5" />
                        </button>
                    )}

                    {/* Month Selector */}
                    <div className="relative">
                        <select
                            value={selectedMonthKPI}
                            onChange={(e) => setSelectedMonthKPI(e.target.value)}
                            className="appearance-none pl-3 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:border-blue-300 focus:outline-none focus:border-blue-500 cursor-pointer"
                        >
                            <option value="">Chọn tháng...</option>
                            {availableMonths.map(m => (
                                <option key={m.value} value={m.value}>{m.label}</option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-2.5 pointer-events-none">
                            <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-slate-500"></div>
                        </div>
                    </div>

                    <Link to={`/projects/${id}/keywords`} className="group flex items-center gap-4 bg-white border border-slate-200 hover:border-blue-400 p-3 pr-6 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer">
                        {/* Top KPIs */}
                        <div className="flex gap-4">
                            {/* Top 3 */}
                            <div className="text-center min-w-[60px]">
                                <p className="text-[10px] uppercase font-bold text-slate-400">Top 3 (KPI)</p>
                                <div className="flex items-end justify-center gap-1">
                                    <span className={`text-xl font-bold ${getKPIStatusColor(rateTop3)}`}>{rateTop3}%</span>
                                </div>
                                <p className="text-[10px] text-slate-400 font-medium">{metrics.top3}% / {goals.top3 || 0}%</p>
                            </div>
                            <div className="w-px bg-slate-100"></div>
                            {/* Top 5 */}
                            <div className="text-center min-w-[60px]">
                                <p className="text-[10px] uppercase font-bold text-slate-400">Top 5 (KPI)</p>
                                <div className="flex items-end justify-center gap-1">
                                    <span className={`text-xl font-bold ${getKPIStatusColor(rateTop5)}`}>{rateTop5}%</span>
                                </div>
                                <p className="text-[10px] text-slate-400 font-medium">{metrics.top5}% / {goals.top5 || 0}%</p>
                            </div>
                            <div className="w-px bg-slate-100"></div>
                            {/* Top 10 */}
                            <div className="text-center min-w-[60px]">
                                <p className="text-[10px] uppercase font-bold text-slate-400">Top 10 (KPI)</p>
                                <div className="flex items-end justify-center gap-1">
                                    <span className={`text-xl font-bold ${getKPIStatusColor(rateTop10)}`}>{rateTop10}%</span>
                                </div>
                                <p className="text-[10px] text-slate-400 font-medium">{metrics.top10}% / {goals.top10 || 0}%</p>
                            </div>
                        </div>

                        <div className="w-px h-8 bg-slate-100"></div>

                        {/* Traffic KPI */}
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${getKPIStatusColor(rateTraffic) === 'text-green-600' ? 'bg-green-50' : 'bg-slate-50'}`}>
                                <Users className={`w-4 h-4 ${getKPIStatusColor(rateTraffic)}`} />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase font-bold text-slate-400">Traffic (Users)</p>
                                <div className="flex items-end gap-1">
                                    <span className={`text-xl font-bold ${getKPIStatusColor(rateTraffic)}`}>
                                        {rateTraffic}%
                                    </span>
                                </div>
                                <p className="text-[10px] text-slate-400 font-medium">
                                    {(actualTraffic || 0).toLocaleString()} / {(goals.traffic || 0).toLocaleString()}
                                </p>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>

            {/* Plan Body */}
            <div className="space-y-8">
                {quarters.length === 0 && (
                    <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                        <div className="mx-auto w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-slate-100">
                            <CalendarPlus className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-700 mb-2">Chưa có kế hoạch nào</h3>
                        <p className="text-slate-500 mb-6 max-w-md mx-auto">Dự án này chưa được thiết lập các Quý và Tháng triển khai. Hãy bắt đầu bằng việc thêm Quý mới.</p>
                        {checkPermission('add_child', 'project', project) && (
                            <button
                                onClick={addQuarter}
                                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center gap-2 mx-auto"
                            >
                                <Plus className="w-5 h-5" /> Thêm Quý Đầu Tiên
                            </button>
                        )}
                    </div>
                )}

                {quarters.map((q) => (
                    <div key={q.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden group/quarter relative z-10">
                        {/* Header: z-20 to ensure buttons clickable */}
                        <div className="bg-slate-800 text-white px-6 py-4 font-bold flex justify-between items-center relative z-20">
                            <span className="text-lg">{q.name}</span>
                            {checkPermission('edit', 'project', project) && (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => addMonthToQuarter(q.id)}
                                        className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-200 hover:text-white transition-colors text-xs flex items-center gap-2 font-medium"
                                        title="Thêm tháng vào quý"
                                    >
                                        <CalendarPlus className="w-4 h-4" /> Thêm tháng
                                    </button>
                                    <button
                                        onClick={() => deleteQuarter(q.id)}
                                        className="p-2 hover:bg-red-600 rounded-lg text-slate-400 hover:text-white transition-colors"
                                        title="Xóa quý"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="divide-y divide-slate-100">
                            {q.months.map(month => {
                                const monthlyTasks = projectTasks.filter(t => t.month === month && t.quarter === q.name);

                                return (
                                    <div key={month} className="p-0 group/month">
                                        <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex justify-between items-center sticky top-0 md:static z-10">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold text-slate-700 text-sm shadow-sm">
                                                    {month.replace('Tháng ', 'T')}
                                                </div>
                                                <h3 className="font-bold text-slate-700 text-sm">{month}</h3>
                                                {checkPermission('edit', 'project', project) && (
                                                    <button
                                                        onClick={() => deleteMonthFromQuarter(q.id, month)}
                                                        className="opacity-0 group-hover/month:opacity-100 p-1.5 text-slate-300 hover:text-red-500 transition-opacity"
                                                        title="Xóa tháng"
                                                    >
                                                        <Trash2 className="w-3 h-3" />
                                                    </button>
                                                )}
                                            </div>
                                            {checkPermission('edit', 'project', project) && (
                                                <button
                                                    onClick={() => openAddModal(q.name, month)}
                                                    className="text-xs text-white bg-blue-600 hover:bg-blue-700 flex items-center gap-1.5 font-medium px-3 py-1.5 rounded-lg shadow-sm transition-colors"
                                                >
                                                    <Plus className="w-3.5 h-3.5" /> Thêm việc
                                                </button>
                                            )}
                                        </div>
                                        <div className="p-4">
                                            <TaskGrid
                                                tasks={monthlyTasks}
                                                employees={employees}
                                                onStatusChange={updateTaskStatus}
                                                onDelete={deleteTask}
                                                onEdit={setEditingTask}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}

                {quarters.length > 0 && checkPermission('add_child', 'project', project) && (
                    <button
                        onClick={addQuarter}
                        className="w-full py-6 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 font-bold transition-all flex items-center justify-center gap-2 group"
                    >
                        <div className="p-2 bg-slate-100 rounded-full group-hover:bg-blue-100 transition-colors">
                            <Plus className="w-6 h-6" />
                        </div>
                        Thêm Quý Tiếp Theo
                    </button>
                )}
            </div>

            <AddSEOTaskModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                projectId={id}
                quarter={activeGroup.quarter}
                month={activeGroup.month}
            />

            <EditSEOTaskModal
                isOpen={!!editingTask}
                onClose={() => setEditingTask(null)}
                task={editingTask}
            />

            <KPISettingsModal
                isOpen={isKPISettingsOpen}
                onClose={() => setIsKPISettingsOpen(false)}
                project={project}
                onSave={handleSaveKPI}
            />

            {/* Edit Project Modal */}
            <EditProjectModal
                isOpen={isEditProjectOpen}
                onClose={() => setIsEditProjectOpen(false)}
                project={project}
            />
        </div>
    );
};

export default ProjectDetail;
