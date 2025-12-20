import React from 'react';
import Modal from './Modal';
import { Users, FolderKanban, CheckCircle, Clock, Target, TrendingUp, Award } from 'lucide-react';
import clsx from 'clsx';

const TeamPerformanceModal = ({ isOpen, onClose, team, employees, tasks, projects }) => {
    if (!team) return null;

    // Get team members
    const teamMembers = employees?.filter(e => e.teamIds?.includes(team.id)) || [];
    const teamLeader = employees?.find(e => e.id === team.leaderId);

    // Get team projects
    const teamProjects = projects?.filter(p => p.teamId === team.id) || [];

    // Get team tasks (tasks assigned to team members)
    const teamTasks = tasks?.filter(t => teamMembers.some(m => m.id === t.assigneeId)) || [];
    const completedTasks = teamTasks.filter(t => t.status === 'Done');
    const inProgressTasks = teamTasks.filter(t => t.status === 'In Progress');
    const pendingTasks = teamTasks.filter(t => t.status === 'Pending' || t.status === 'To Do');

    const completionRate = teamTasks.length > 0
        ? Math.round((completedTasks.length / teamTasks.length) * 100)
        : 0;

    // On-time rate
    const tasksWithDeadline = completedTasks.filter(t => t.dueDate && t.endDate);
    const onTimeTasks = tasksWithDeadline.filter(t => new Date(t.endDate) <= new Date(t.dueDate));
    const onTimeRate = tasksWithDeadline.length > 0
        ? Math.round((onTimeTasks.length / tasksWithDeadline.length) * 100)
        : 100;

    // Member performance
    const memberStats = teamMembers.map(member => {
        const memberTasks = tasks?.filter(t => t.assigneeId === member.id) || [];
        const memberDone = memberTasks.filter(t => t.status === 'Done').length;
        return {
            ...member,
            total: memberTasks.length,
            done: memberDone,
            rate: memberTasks.length > 0 ? Math.round((memberDone / memberTasks.length) * 100) : 0
        };
    }).sort((a, b) => b.rate - a.rate);

    const getGrade = (rate) => {
        if (rate >= 80) return { grade: 'A', color: 'text-emerald-600', bg: 'bg-emerald-100' };
        if (rate >= 60) return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-100' };
        if (rate >= 40) return { grade: 'C', color: 'text-amber-600', bg: 'bg-amber-100' };
        return { grade: 'D', color: 'text-red-600', bg: 'bg-red-100' };
    };

    const gradeInfo = getGrade(completionRate);

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Chi tiết Hiệu suất Team">
            <div className="space-y-5">
                {/* Team Header */}
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center">
                        <Users className="w-8 h-8 text-violet-600" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-slate-800">{team.name}</h3>
                        <p className="text-sm text-slate-500">{team.description || team.descriptions || 'Team'}</p>
                        {teamLeader && (
                            <p className="text-xs text-violet-600 mt-1">Leader: {teamLeader.name}</p>
                        )}
                    </div>
                    <div className={clsx("text-center px-4 py-2 rounded-xl", gradeInfo.bg)}>
                        <div className={clsx("text-2xl font-bold", gradeInfo.color)}>{gradeInfo.grade}</div>
                        <div className="text-xs text-slate-500">{completionRate}%</div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-4 gap-2">
                    <div className="bg-violet-50 rounded-xl p-3 text-center">
                        <div className="text-xl font-bold text-violet-600">{teamMembers.length}</div>
                        <div className="text-[10px] text-slate-500">Thành viên</div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-3 text-center">
                        <div className="text-xl font-bold text-blue-600">{teamTasks.length}</div>
                        <div className="text-[10px] text-slate-500">Tổng task</div>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-3 text-center">
                        <div className="text-xl font-bold text-emerald-600">{completedTasks.length}</div>
                        <div className="text-[10px] text-slate-500">Hoàn thành</div>
                    </div>
                    <div className="bg-amber-50 rounded-xl p-3 text-center">
                        <div className="text-xl font-bold text-amber-600">{onTimeRate}%</div>
                        <div className="text-[10px] text-slate-500">Đúng hạn</div>
                    </div>
                </div>

                {/* Performance Metrics */}
                <div className="border-t border-slate-100 pt-4">
                    <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                        <Target className="w-4 h-4 text-blue-500" /> Hiệu suất Team
                    </h4>

                    {/* Completion Rate */}
                    <div className="mb-3">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-600">Tỷ lệ hoàn thành</span>
                            <span className="font-bold text-blue-600">{completionRate}%</span>
                        </div>
                        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full" style={{ width: `${completionRate}%` }} />
                        </div>
                    </div>

                    {/* On-time Rate */}
                    <div className="mb-3">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-600">Đúng deadline</span>
                            <span className={clsx("font-bold", onTimeRate >= 70 ? "text-emerald-600" : "text-amber-600")}>{onTimeRate}%</span>
                        </div>
                        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className={clsx("h-full rounded-full", onTimeRate >= 70 ? "bg-gradient-to-r from-emerald-400 to-emerald-600" : "bg-gradient-to-r from-amber-400 to-amber-600")} style={{ width: `${onTimeRate}%` }} />
                        </div>
                    </div>
                </div>

                {/* Member Rankings */}
                <div className="border-t border-slate-100 pt-4">
                    <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-500" /> Xếp hạng Thành viên
                    </h4>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                        {memberStats.map((member, idx) => (
                            <div key={member.id} className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg">
                                <span className={clsx(
                                    "w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center",
                                    idx === 0 ? "bg-yellow-400 text-yellow-900" :
                                        idx === 1 ? "bg-slate-300 text-slate-700" :
                                            idx === 2 ? "bg-amber-600 text-white" : "bg-slate-200 text-slate-500"
                                )}>{idx + 1}</span>
                                <img src={member.avatar} className="w-7 h-7 rounded-full" alt={member.name} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-slate-700 truncate">{member.name}</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs font-bold text-slate-600">{member.done}/{member.total}</span>
                                    <span className={clsx(
                                        "ml-2 px-1.5 py-0.5 rounded text-[10px] font-bold",
                                        member.rate >= 70 ? "bg-emerald-100 text-emerald-600" :
                                            member.rate >= 40 ? "bg-amber-100 text-amber-600" : "bg-red-100 text-red-600"
                                    )}>{member.rate}%</span>
                                </div>
                            </div>
                        ))}
                        {memberStats.length === 0 && (
                            <p className="text-sm text-slate-400 text-center py-2">Chưa có thành viên</p>
                        )}
                    </div>
                </div>

                {/* Projects */}
                {teamProjects.length > 0 && (
                    <div className="border-t border-slate-100 pt-4">
                        <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                            <FolderKanban className="w-4 h-4 text-indigo-500" /> Dự án ({teamProjects.length})
                        </h4>
                        <div className="space-y-2">
                            {teamProjects.slice(0, 3).map(project => (
                                <div key={project.id} className="flex items-center justify-between p-2 bg-indigo-50 rounded-lg">
                                    <span className="text-sm font-medium text-indigo-700 truncate">{project.name}</span>
                                    <span className="text-xs font-bold text-indigo-600">{project.progress || 0}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default TeamPerformanceModal;
