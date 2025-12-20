import React from 'react';
import clsx from 'clsx';
import Badge from './Badge';
import { Trash2, AlertCircle } from 'lucide-react';

const TaskGrid = ({ tasks, employees, onStatusChange, onDelete, onEdit }) => {
    // Helper to find employee name
    const getEmpName = (id) => employees.find(e => e.id === id)?.name || 'N/A';

    return (
        <div className="overflow-x-auto border border-slate-200 rounded-lg shadow-sm">
            <table className="min-w-full text-sm text-left divide-y divide-slate-200">
                <thead className="bg-slate-50 text-slate-700 font-semibold">
                    <tr>
                        <th className="px-3 py-3 min-w-[200px]">Tên công việc</th>
                        <th className="px-3 py-3 min-w-[100px]">Thời gian</th>
                        <th className="px-3 py-3 min-w-[80px]">Số lượng</th>
                        <th className="px-3 py-3 min-w-[120px]">Người giao</th>
                        <th className="px-3 py-3 min-w-[120px]">Người thực hiện</th>
                        <th className="px-3 py-3 min-w-[100px] text-center">Độ ưu tiên</th>
                        <th className="px-3 py-3 min-w-[150px]">Danh sách nhận</th>
                        <th className="px-3 py-3">Trạng thái</th>
                        <th className="px-3 py-3 w-[80px] text-center">Thao tác</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                    {tasks.map((task) => (
                        <tr key={task.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-3 py-3">
                                <button
                                    onClick={() => onEdit && onEdit(task)}
                                    className="font-medium text-slate-800 hover:text-blue-600 text-left w-full"
                                >
                                    {task.title}
                                </button>
                                {task.okr_goal && (
                                    <span className="text-xs text-slate-500 italic mt-1 block">OKR: {task.okr_goal}</span>
                                )}
                            </td>

                            {/* Date Range */}
                            <td className="px-3 py-3 text-xs text-slate-600">
                                {task.startDate && task.endDate ? (
                                    <div className="flex flex-col">
                                        <span>{task.startDate}</span>
                                        <span className="text-slate-400">đến</span>
                                        <span>{task.endDate}</span>
                                    </div>
                                ) : '-'}
                            </td>

                            {/* Quantity / KPI */}
                            <td className="px-3 py-3 text-xs">
                                {task.quantityTarget > 0 ? (
                                    <div>
                                        <div className="font-semibold text-slate-700">
                                            {task.quantityActual}/{task.quantityTarget} <span className="font-normal text-slate-500">{task.unit}</span>
                                        </div>
                                        <div className="w-16 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                                            <div
                                                className="h-full bg-blue-500 rounded-full"
                                                style={{ width: `${Math.min((task.quantityActual / task.quantityTarget) * 100, 100)}%` }}
                                            />
                                        </div>
                                    </div>
                                ) : '-'}
                            </td>

                            <td className="px-3 py-3 text-slate-600">{getEmpName(task.assignerId)}</td>
                            <td className="px-3 py-3 text-slate-600">{getEmpName(task.assigneeId)}</td>

                            <td className="px-3 py-3 text-center">
                                <span className={clsx(
                                    "px-2 py-1 rounded text-[10px] font-bold uppercase",
                                    task.priority === 'Urgent' ? 'bg-red-100 text-red-700' :
                                        task.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                                            task.priority === 'Medium' ? 'bg-blue-100 text-blue-700' :
                                                'bg-slate-100 text-slate-600'
                                )}>
                                    {task.priority === 'Urgent' ? 'Khẩn cấp' :
                                        task.priority === 'High' ? 'Quan trọng' :
                                            task.priority === 'Medium' ? 'Bình thường' : 'Ưu tiên sau'}
                                </span>
                            </td>

                            <td className="px-3 py-3 text-slate-500 text-xs text-wrap max-w-[200px]">
                                {task.recipients?.join(', ')}
                            </td>

                            <td className="px-3 py-3">
                                <select
                                    value={task.status}
                                    onChange={(e) => onStatusChange(task.id, e.target.value)}
                                    className={clsx(
                                        "text-xs font-semibold px-2 py-1 rounded-full border-0 focus:ring-2 focus:ring-blue-500 cursor-pointer outline-none",
                                        task.status === 'Done' ? 'bg-green-100 text-green-700' :
                                            task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                                                task.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-slate-100 text-slate-600'
                                    )}
                                >
                                    <option value="To Do">To Do</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Done">Done</option>
                                </select>
                            </td>

                            <td className="px-3 py-3">
                                <div className="flex items-center gap-1 justify-end">
                                    <button
                                        onClick={() => onEdit && onEdit(task)}
                                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        title="Chỉnh sửa công việc"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                                            <path d="m15 5 4 4" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={() => onDelete(task.id)}
                                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                        title="Xóa công việc"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {tasks.length === 0 && (
                        <tr>
                            <td colSpan="10" className="px-4 py-8 text-center text-slate-400 italic">Chưa có công việc nào trong tháng này.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default TaskGrid;
