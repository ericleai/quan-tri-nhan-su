import React from 'react';
import Modal from './Modal';
import { CheckCircle, Clock, Target, TrendingUp, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';

const EmployeePerformanceModal = ({ isOpen, onClose, employee, tasks }) => {
    if (!employee) return null;

    // Calculate detailed performance metrics
    const assignedTasks = tasks?.filter(t => t.assigneeId === employee.id) || [];
    const completedTasks = assignedTasks.filter(t => t.status === 'Done');
    const inProgressTasks = assignedTasks.filter(t => t.status === 'In Progress');
    const pendingTasks = assignedTasks.filter(t => t.status === 'Pending' || t.status === 'To Do');

    const tasksWithDeadline = completedTasks.filter(t => t.dueDate && t.endDate);
    const onTimeTasks = tasksWithDeadline.filter(t => new Date(t.endDate) <= new Date(t.dueDate));
    const lateTasks = tasksWithDeadline.filter(t => new Date(t.endDate) > new Date(t.dueDate));
    const onTimePercent = tasksWithDeadline.length > 0
        ? Math.round((onTimeTasks.length / tasksWithDeadline.length) * 100)
        : 100;

    // Performance score calculation
    const completionRate = assignedTasks.length > 0
        ? Math.round((completedTasks.length / assignedTasks.length) * 100)
        : 0;
    const score = Math.round(completionRate * 0.4 + onTimePercent * 0.4 + Math.max(0, 100 - pendingTasks.length * 10) * 0.2);
    const finalScore = Math.min(100, Math.max(0, score));

    const getScoreGrade = (s) => {
        if (s >= 90) return { grade: 'A+', color: 'text-emerald-600', bg: 'bg-emerald-100' };
        if (s >= 80) return { grade: 'A', color: 'text-emerald-600', bg: 'bg-emerald-100' };
        if (s >= 70) return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-100' };
        if (s >= 60) return { grade: 'C', color: 'text-amber-600', bg: 'bg-amber-100' };
        return { grade: 'D', color: 'text-red-600', bg: 'bg-red-100' };
    };

    const gradeInfo = getScoreGrade(finalScore);

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Chi tiết Hiệu suất Nhân sự">
            <div className="space-y-5">
                {/* Employee Header */}
                <div className="flex items-center gap-4">
                    <img src={employee.avatar} className="w-16 h-16 rounded-full border-4 border-slate-100" alt={employee.name} />
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-slate-800">{employee.name}</h3>
                        <p className="text-sm text-slate-500">{employee.position} · {employee.department}</p>
                    </div>
                    <div className={clsx("text-center px-4 py-2 rounded-xl", gradeInfo.bg)}>
                        <div className={clsx("text-2xl font-bold", gradeInfo.color)}>{gradeInfo.grade}</div>
                        <div className="text-xs text-slate-500">{finalScore} điểm</div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-blue-600">{assignedTasks.length}</div>
                        <div className="text-xs text-slate-500 mt-1">Tổng được giao</div>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-emerald-600">{completedTasks.length}</div>
                        <div className="text-xs text-slate-500 mt-1">Hoàn thành</div>
                    </div>
                    <div className="bg-amber-50 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-amber-600">{inProgressTasks.length}</div>
                        <div className="text-xs text-slate-500 mt-1">Đang làm</div>
                    </div>
                    <div className="bg-slate-100 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-slate-600">{pendingTasks.length}</div>
                        <div className="text-xs text-slate-500 mt-1">Chờ xử lý</div>
                    </div>
                </div>

                {/* Performance Metrics */}
                <div className="border-t border-slate-100 pt-4">
                    <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                        <Target className="w-4 h-4 text-blue-500" /> Chỉ số Hiệu suất
                    </h4>

                    {/* Completion Rate */}
                    <div className="mb-3">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-600">Tỷ lệ hoàn thành</span>
                            <span className="font-bold text-blue-600">{completionRate}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${completionRate}%` }} />
                        </div>
                    </div>

                    {/* On-time Rate */}
                    <div className="mb-3">
                        <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-600">Đúng hạn</span>
                            <span className={clsx("font-bold", onTimePercent >= 70 ? "text-emerald-600" : "text-amber-600")}>{onTimePercent}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className={clsx("h-full rounded-full", onTimePercent >= 70 ? "bg-emerald-500" : "bg-amber-500")} style={{ width: `${onTimePercent}%` }} />
                        </div>
                    </div>
                </div>

                {/* Task Breakdown */}
                <div className="border-t border-slate-100 pt-4">
                    <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-violet-500" /> Phân tích Chi tiết
                    </h4>
                    <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between p-2 bg-emerald-50 rounded-lg">
                            <span className="flex items-center gap-2 text-emerald-700">
                                <CheckCircle className="w-4 h-4" /> Hoàn thành đúng hạn
                            </span>
                            <span className="font-bold text-emerald-600">{onTimeTasks.length} task</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-red-50 rounded-lg">
                            <span className="flex items-center gap-2 text-red-700">
                                <AlertTriangle className="w-4 h-4" /> Hoàn thành trễ hạn
                            </span>
                            <span className="font-bold text-red-600">{lateTasks.length} task</span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
                            <span className="flex items-center gap-2 text-blue-700">
                                <Clock className="w-4 h-4" /> Đang xử lý
                            </span>
                            <span className="font-bold text-blue-600">{inProgressTasks.length + pendingTasks.length} task</span>
                        </div>
                    </div>
                </div>

                {/* Score Explanation */}
                <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-500">
                    <strong>Cách tính điểm:</strong> 40% tỷ lệ hoàn thành + 40% đúng hạn + 20% khối lượng công việc hợp lý
                </div>
            </div>
        </Modal>
    );
};

export default EmployeePerformanceModal;
