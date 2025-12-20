import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';
import {
    Users, FolderKanban, CheckCircle, TrendingUp, Clock, AlertTriangle,
    ChevronRight, BarChart3, Activity, Target, Award, Zap
} from 'lucide-react';
import clsx from 'clsx';
import EmployeePerformanceModal from '../components/common/EmployeePerformanceModal';
import TeamPerformanceModal from '../components/common/TeamPerformanceModal';
import { EmployeeBarChart, TeamPieChart, PerformanceAlerts, ImprovementSuggestions } from '../components/common/PerformanceCharts';

const Dashboard = () => {
    const { employees, tasks, projects, teams, notifications } = useStore();
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [selectedTeam, setSelectedTeam] = useState(null);

    // ========== KPI Calculations ==========
    const activeEmployees = employees.filter(e => e.status === 'Active');
    const activeProjects = projects.filter(p => p.status === 'Active' || p.status === 'Planning');
    const doneTasks = tasks.filter(t => t.status === 'Done');
    const inProgressTasks = tasks.filter(t => t.status === 'In Progress');
    const pendingTasks = tasks.filter(t => t.status === 'Pending' || t.status === 'To Do');

    // On-time completion rate
    const tasksWithDueDate = doneTasks.filter(t => t.dueDate && t.endDate);
    const onTimeTasks = tasksWithDueDate.filter(t => new Date(t.endDate) <= new Date(t.dueDate));
    const onTimeRate = tasksWithDueDate.length > 0
        ? Math.round((onTimeTasks.length / tasksWithDueDate.length) * 100)
        : 100;

    // ========== Employee Performance Data ==========
    const employeePerformance = employees.map(emp => {
        const assignedTasks = tasks.filter(t => t.assigneeId === emp.id);
        const completedTasks = assignedTasks.filter(t => t.status === 'Done');
        const pendingCount = assignedTasks.filter(t => t.status !== 'Done').length;

        const tasksWithDeadline = completedTasks.filter(t => t.dueDate && t.endDate);
        const onTimeCount = tasksWithDeadline.filter(t => new Date(t.endDate) <= new Date(t.dueDate)).length;
        const onTimePercent = tasksWithDeadline.length > 0
            ? Math.round((onTimeCount / tasksWithDeadline.length) * 100)
            : 100;

        // Performance score: 40% completion rate + 40% on-time + 20% workload balance
        const completionRate = assignedTasks.length > 0
            ? (completedTasks.length / assignedTasks.length) * 100
            : 0;
        const score = Math.round(completionRate * 0.4 + onTimePercent * 0.4 + Math.max(0, 100 - pendingCount * 10) * 0.2);

        return {
            ...emp,
            assigned: assignedTasks.length,
            completed: completedTasks.length,
            pending: pendingCount,
            onTimePercent,
            score: Math.min(100, Math.max(0, score))
        };
    }).filter(e => e.assigned > 0 || e.role === 'Staff').sort((a, b) => b.score - a.score);

    // ========== Team Performance ==========
    const teamPerformance = teams.map(team => {
        const teamMembers = employees.filter(e => e.teamIds?.includes(team.id));
        const teamTasks = tasks.filter(t => teamMembers.some(m => m.id === t.assigneeId));
        const teamDone = teamTasks.filter(t => t.status === 'Done').length;
        const completionRate = teamTasks.length > 0
            ? Math.round((teamDone / teamTasks.length) * 100)
            : 0;

        return {
            ...team,
            memberCount: teamMembers.length,
            totalTasks: teamTasks.length,
            completedTasks: teamDone,
            completionRate
        };
    }).sort((a, b) => b.completionRate - a.completionRate);

    // ========== Recent Activity (from notifications) ==========
    const recentActivity = notifications
        .slice(-5)
        .reverse()
        .map(n => ({
            ...n,
            timeAgo: getTimeAgo(n.createdAt)
        }));

    function getTimeAgo(dateStr) {
        const diff = Date.now() - new Date(dateStr).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 60) return `${mins} phút trước`;
        const hours = Math.floor(mins / 60);
        if (hours < 24) return `${hours} giờ trước`;
        return `${Math.floor(hours / 24)} ngày trước`;
    }

    const getScoreColor = (score) => {
        if (score >= 80) return 'text-emerald-600 bg-emerald-50';
        if (score >= 60) return 'text-amber-600 bg-amber-50';
        return 'text-red-600 bg-red-50';
    };

    return (
        <div className="space-y-6 fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Tổng quan Quản trị</h1>
                    <p className="text-slate-500 text-sm">Theo dõi hiệu suất và tiến độ công việc</p>
                </div>
                <div className="text-xs text-slate-400">
                    Cập nhật: {new Date().toLocaleDateString('vi-VN')}
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-5 rounded-2xl shadow-lg shadow-blue-500/30">
                    <div className="flex items-center justify-between mb-3">
                        <div className="p-2 bg-white/20 rounded-xl">
                            <Users className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">Active</span>
                    </div>
                    <div className="text-3xl font-bold">{activeEmployees.length}</div>
                    <div className="text-blue-100 text-sm">Nhân sự hoạt động</div>
                </div>

                <div className="bg-gradient-to-br from-violet-500 to-violet-600 text-white p-5 rounded-2xl shadow-lg shadow-violet-500/30">
                    <div className="flex items-center justify-between mb-3">
                        <div className="p-2 bg-white/20 rounded-xl">
                            <FolderKanban className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">Đang chạy</span>
                    </div>
                    <div className="text-3xl font-bold">{activeProjects.length}</div>
                    <div className="text-violet-100 text-sm">Dự án hoạt động</div>
                </div>

                <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-5 rounded-2xl shadow-lg shadow-emerald-500/30">
                    <div className="flex items-center justify-between mb-3">
                        <div className="p-2 bg-white/20 rounded-xl">
                            <CheckCircle className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">Done</span>
                    </div>
                    <div className="text-3xl font-bold">{doneTasks.length}</div>
                    <div className="text-emerald-100 text-sm">Task hoàn thành</div>
                </div>

                <div className="bg-gradient-to-br from-amber-500 to-orange-500 text-white p-5 rounded-2xl shadow-lg shadow-amber-500/30">
                    <div className="flex items-center justify-between mb-3">
                        <div className="p-2 bg-white/20 rounded-xl">
                            <Target className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">On-time</span>
                    </div>
                    <div className="text-3xl font-bold">{onTimeRate}%</div>
                    <div className="text-amber-100 text-sm">Hoàn thành đúng hạn</div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Employee Performance Table - Spans 2 columns */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Award className="w-5 h-5 text-blue-600" />
                            <h3 className="font-bold text-slate-800">Hiệu suất Nhân sự</h3>
                        </div>
                        <Link to="/nhan-su/" className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1">
                            Xem tất cả <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left font-semibold">Nhân sự</th>
                                    <th className="px-4 py-3 text-center font-semibold">Được giao</th>
                                    <th className="px-4 py-3 text-center font-semibold">Hoàn thành</th>
                                    <th className="px-4 py-3 text-center font-semibold">Đúng hạn</th>
                                    <th className="px-4 py-3 text-center font-semibold">Điểm</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {employeePerformance.slice(0, 6).map((emp, idx) => (
                                    <tr
                                        key={emp.id}
                                        className="hover:bg-blue-50 transition-colors cursor-pointer"
                                        onClick={() => setSelectedEmployee(emp)}
                                        title="Bấm để xem chi tiết"
                                    >
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="relative">
                                                    <img src={emp.avatar} className="w-9 h-9 rounded-full border-2 border-slate-100" alt={emp.name} />
                                                    {idx < 3 && (
                                                        <span className={clsx(
                                                            "absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center",
                                                            idx === 0 ? "bg-yellow-400 text-yellow-900" :
                                                                idx === 1 ? "bg-slate-300 text-slate-700" : "bg-amber-600 text-white"
                                                        )}>
                                                            {idx + 1}
                                                        </span>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-slate-800">{emp.name}</p>
                                                    <p className="text-xs text-slate-400">{emp.department}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-center font-medium text-slate-600">{emp.assigned}</td>
                                        <td className="px-4 py-3 text-center">
                                            <span className="text-emerald-600 font-medium">{emp.completed}</span>
                                            {emp.pending > 0 && <span className="text-slate-400 text-xs ml-1">({emp.pending} pending)</span>}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <span className={clsx(
                                                "px-2 py-1 rounded-full text-xs font-bold",
                                                emp.onTimePercent >= 80 ? "bg-emerald-50 text-emerald-600" :
                                                    emp.onTimePercent >= 50 ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"
                                            )}>{emp.onTimePercent}%</span>
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <span className={clsx(
                                                "px-2.5 py-1 rounded-full text-xs font-bold",
                                                getScoreColor(emp.score)
                                            )}>{emp.score}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Team Performance */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-violet-600" />
                            <h3 className="font-bold text-slate-800">Hiệu suất Team</h3>
                        </div>
                        <Link to="/quan-ly-team/" className="text-blue-600 text-sm font-medium hover:underline">
                            <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="p-4 space-y-4">
                        {teamPerformance.map((team, idx) => (
                            <div
                                key={team.id}
                                className="group cursor-pointer hover:bg-violet-50 rounded-lg p-2 -mx-2 transition-colors"
                                onClick={() => setSelectedTeam(team)}
                                title="Bấm để xem chi tiết"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className={clsx(
                                            "w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center",
                                            idx === 0 ? "bg-violet-100 text-violet-600" : "bg-slate-100 text-slate-500"
                                        )}>{idx + 1}</span>
                                        <span className="font-medium text-slate-700 text-sm">{team.name}</span>
                                    </div>
                                    <span className="text-xs text-slate-400">{team.completedTasks}/{team.totalTasks} tasks</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className={clsx(
                                            "h-full rounded-full transition-all",
                                            team.completionRate >= 70 ? "bg-gradient-to-r from-emerald-400 to-emerald-500" :
                                                team.completionRate >= 40 ? "bg-gradient-to-r from-amber-400 to-amber-500" :
                                                    "bg-gradient-to-r from-red-400 to-red-500"
                                        )}
                                        style={{ width: `${team.completionRate}%` }}
                                    />
                                </div>
                                <div className="flex items-center justify-between mt-1">
                                    <span className="text-xs text-slate-400">{team.memberCount} thành viên</span>
                                    <span className={clsx(
                                        "text-xs font-bold",
                                        team.completionRate >= 70 ? "text-emerald-600" :
                                            team.completionRate >= 40 ? "text-amber-600" : "text-red-600"
                                    )}>{team.completionRate}%</span>
                                </div>
                            </div>
                        ))}
                        {teamPerformance.length === 0 && (
                            <p className="text-sm text-slate-400 text-center py-4">Chưa có team nào</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Employee Bar Chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-blue-600" />
                            <h3 className="font-bold text-slate-800">Biểu đồ Công việc</h3>
                        </div>
                        <span className="text-xs text-slate-400">Hoàn thành vs Đang làm</span>
                    </div>
                    <div className="p-4">
                        <EmployeeBarChart data={employeePerformance} />
                    </div>
                </div>

                {/* Team Pie Chart */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                            <Target className="w-5 h-5 text-violet-600" />
                            <h3 className="font-bold text-slate-800">Phân bổ Team</h3>
                        </div>
                    </div>
                    <div className="p-4">
                        <TeamPieChart data={teamPerformance} />
                    </div>
                </div>
            </div>

            {/* Alerts and Suggestions Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Performance Alerts */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-amber-500" />
                            <h3 className="font-bold text-slate-800">Cảnh báo Hiệu suất</h3>
                        </div>
                    </div>
                    <div className="p-4">
                        <PerformanceAlerts employees={employees} tasks={tasks} />
                    </div>
                </div>

                {/* Improvement Suggestions */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                            <Zap className="w-5 h-5 text-emerald-500" />
                            <h3 className="font-bold text-slate-800">Đề xuất Cải thiện</h3>
                        </div>
                    </div>
                    <div className="p-4">
                        <ImprovementSuggestions employees={employees} tasks={tasks} teams={teams} />
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Project Progress */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-blue-600" />
                            <h3 className="font-bold text-slate-800">Tiến độ Dự án</h3>
                        </div>
                        <Link to="/du-an/" className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1">
                            Xem tất cả <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="p-4 space-y-4">
                        {activeProjects.slice(0, 4).map(project => (
                            <Link key={project.id} to={`/du-an/${project.id}/`} className="block group">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium text-slate-700 text-sm group-hover:text-blue-600 transition-colors">{project.name}</span>
                                    <span className={clsx(
                                        "text-xs px-2 py-0.5 rounded-full font-medium",
                                        project.status === 'Active' ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"
                                    )}>{project.status}</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"
                                        style={{ width: `${project.progress || 0}%` }}
                                    />
                                </div>
                                <div className="flex items-center justify-between mt-1">
                                    <span className="text-xs text-slate-400">{project.client}</span>
                                    <span className="text-xs font-medium text-blue-600">{project.progress || 0}%</span>
                                </div>
                            </Link>
                        ))}
                        {activeProjects.length === 0 && (
                            <p className="text-sm text-slate-400 text-center py-4">Không có dự án đang chạy</p>
                        )}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Activity className="w-5 h-5 text-rose-500" />
                            <h3 className="font-bold text-slate-800">Hoạt động Gần đây</h3>
                        </div>
                    </div>
                    <div className="p-4 space-y-3">
                        {recentActivity.length > 0 ? recentActivity.map(activity => (
                            <div key={activity.id} className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                                <div className={clsx(
                                    "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                                    activity.type === 'task_assigned' ? "bg-blue-100 text-blue-600" :
                                        activity.type === 'status_changed' ? "bg-emerald-100 text-emerald-600" :
                                            "bg-amber-100 text-amber-600"
                                )}>
                                    {activity.type === 'task_assigned' ? <Zap className="w-4 h-4" /> :
                                        activity.type === 'status_changed' ? <CheckCircle className="w-4 h-4" /> :
                                            <Clock className="w-4 h-4" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-slate-700 line-clamp-2">{activity.message}</p>
                                    <p className="text-xs text-slate-400 mt-0.5">{activity.timeAgo}</p>
                                </div>
                            </div>
                        )) : (
                            <p className="text-sm text-slate-400 text-center py-4">Chưa có hoạt động nào</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Quick Stats Footer */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-3">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                        <Clock className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-slate-800">{inProgressTasks.length}</p>
                        <p className="text-xs text-slate-500">Đang thực hiện</p>
                    </div>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-3">
                    <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                        <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-slate-800">{pendingTasks.length}</p>
                        <p className="text-xs text-slate-500">Chờ xử lý</p>
                    </div>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-3">
                    <div className="p-2 bg-violet-100 text-violet-600 rounded-lg">
                        <Users className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-slate-800">{teams.length}</p>
                        <p className="text-xs text-slate-500">Tổng Team</p>
                    </div>
                </div>
            </div>

            {/* Performance Modals */}
            <EmployeePerformanceModal
                isOpen={!!selectedEmployee}
                onClose={() => setSelectedEmployee(null)}
                employee={selectedEmployee}
                tasks={tasks}
            />
            <TeamPerformanceModal
                isOpen={!!selectedTeam}
                onClose={() => setSelectedTeam(null)}
                team={selectedTeam}
                employees={employees}
                tasks={tasks}
                projects={projects}
            />
        </div>
    );
};

export default Dashboard;
