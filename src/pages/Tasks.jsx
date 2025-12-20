import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import Modal from '../components/common/Modal';
import DeadlineNegotiationModal from '../components/common/DeadlineNegotiationModal';
import { Plus, MoreHorizontal, Calendar, Play, CheckCircle, ArrowRight, User, Clock, Check, X } from 'lucide-react';
import clsx from 'clsx';

const Tasks = () => {
    const { tasks, employees, addTask, updateTaskStatus, currentUser, requestDeadlineExtension, respondToDeadlineRequest } = useStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [defaultStatus, setDefaultStatus] = useState('To Do');
    const [deadlineModalTask, setDeadlineModalTask] = useState(null);

    const handleAddTaskClick = (status) => {
        setDefaultStatus(status);
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        addTask({
            title: formData.get('title'),
            status: formData.get('status'),
            priority: formData.get('priority'),
            dueDate: formData.get('dueDate'),
            assigneeId: null
        });
        setIsModalOpen(false);
    };

    const renderTaskCard = (task) => {
        const assignee = employees.find(e => e.id === task.assigneeId);
        const assigner = employees.find(e => e.id === task.assignerId);
        const isMyTask = currentUser && task.assigneeId === currentUser.id;
        const isAssigner = currentUser && task.assignerId === currentUser.id;

        return (
            <div
                key={task.id}
                className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all mb-3 group relative"
            >
                <div className="flex justify-between items-start mb-2">
                    <span className={clsx("text-xs font-semibold px-2 py-0.5 rounded", task.priority === 'High' ? 'bg-red-100 text-red-600' : task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-blue-50 text-blue-600')}>
                        {task.priority}
                    </span>
                    <button className="text-slate-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4" />
                    </button>
                </div>

                <h4 className="font-bold text-slate-800 mb-2 leading-tight">{task.title}</h4>

                {/* Assigner/Assignee Info */}
                <div className="flex items-center gap-2 mb-3 text-xs text-slate-500">
                    {assigner && (
                        <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            Giao: {assigner.name.split(' ').pop()}
                        </span>
                    )}
                </div>

                <div className="flex items-center justify-between border-t border-slate-50 pt-3">
                    <div className="flex -space-x-2">
                        {assignee && <img src={assignee.avatar} className="w-6 h-6 rounded-full border-2 border-white" title={assignee.name} alt={assignee.name} />}
                    </div>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {task.dueDate}
                    </span>
                </div>

                {/* Action Buttons for Assignee */}
                {isMyTask && (
                    <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
                        {task.status === 'To Do' && (
                            <button
                                onClick={() => updateTaskStatus(task.id, 'In Progress')}
                                className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors"
                            >
                                <Play className="w-4 h-4" /> Bắt đầu
                            </button>
                        )}
                        {task.status === 'In Progress' && (
                            <button
                                onClick={() => updateTaskStatus(task.id, 'Done')}
                                className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-lg transition-colors"
                            >
                                <CheckCircle className="w-4 h-4" /> Hoàn thành
                            </button>
                        )}
                        {task.status === 'Done' && (
                            <div className="text-center text-xs text-green-600 font-medium flex items-center justify-center gap-1">
                                <CheckCircle className="w-4 h-4" /> Đã hoàn thành
                            </div>
                        )}

                        {/* Deadline Extension Request Button */}
                        {task.status !== 'Done' && task.deadlineRequest?.status !== 'pending' && (
                            <button
                                onClick={() => setDeadlineModalTask(task)}
                                className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-orange-100 hover:bg-orange-200 text-orange-700 text-sm font-medium rounded-lg transition-colors"
                            >
                                <Clock className="w-4 h-4" /> Yêu cầu gia hạn
                            </button>
                        )}

                        {/* Pending Request Status */}
                        {task.deadlineRequest?.status === 'pending' && (
                            <div className="text-center text-xs text-orange-600 font-medium bg-orange-50 py-2 rounded-lg flex items-center justify-center gap-1">
                                <Clock className="w-3 h-3" /> Đang chờ duyệt gia hạn
                            </div>
                        )}
                    </div>
                )}

                {/* Deadline Request Review for Assigner */}
                {isAssigner && task.deadlineRequest?.status === 'pending' && (
                    <div className="mt-3 pt-3 border-t border-orange-200 bg-orange-50 -mx-4 -mb-4 px-4 pb-4 rounded-b-xl">
                        <div className="text-xs text-orange-700 font-bold mb-2 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Yêu cầu gia hạn deadline
                        </div>
                        <div className="text-xs text-slate-600 mb-2">
                            <span className="line-through text-red-500">{task.deadlineRequest.originalDate}</span>
                            {' → '}
                            <span className="font-bold text-green-600">{task.deadlineRequest.proposedDate}</span>
                        </div>
                        <div className="text-xs text-slate-500 italic mb-3">"{task.deadlineRequest.reason}"</div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => respondToDeadlineRequest(task.id, true)}
                                className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-bold rounded-lg"
                            >
                                <Check className="w-3 h-3" /> Duyệt
                            </button>
                            <button
                                onClick={() => respondToDeadlineRequest(task.id, false)}
                                className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-bold rounded-lg"
                            >
                                <X className="w-3 h-3" /> Từ chối
                            </button>
                        </div>
                    </div>
                )}

                {/* Quick status buttons for others (Admin/Assigner) */}
                {!isMyTask && (isAssigner || currentUser?.role === 'Admin') && (
                    <div className="mt-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {task.status !== 'To Do' && <button onClick={() => updateTaskStatus(task.id, 'To Do')} className="text-[10px] bg-slate-100 px-2 py-1 rounded hover:bg-slate-200 flex items-center gap-1"><ArrowRight className="w-3 h-3 rotate-180" />To Do</button>}
                        {task.status !== 'In Progress' && <button onClick={() => updateTaskStatus(task.id, 'In Progress')} className="text-[10px] bg-blue-100 text-blue-600 px-2 py-1 rounded hover:bg-blue-200">In Progress</button>}
                        {task.status !== 'Done' && <button onClick={() => updateTaskStatus(task.id, 'Done')} className="text-[10px] bg-green-100 text-green-600 px-2 py-1 rounded hover:bg-green-200 flex items-center gap-1">Done<CheckCircle className="w-3 h-3" /></button>}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="flex overflow-x-auto pb-4 gap-6 h-[calc(100vh-140px)] fade-in">
            {['To Do', 'In Progress', 'Done'].map(status => (
                <div key={status} className="min-w-[300px] w-full md:w-1/3 flex flex-col">
                    <div className="flex items-center justify-between mb-4 px-2">
                        <h3 className="font-bold text-slate-700 flex items-center gap-2">
                            <div className={clsx("w-2 h-2 rounded-full",
                                status === 'To Do' ? 'bg-slate-400' :
                                    status === 'In Progress' ? 'bg-blue-500' : 'bg-green-500'
                            )}></div>
                            {status}
                            <span className="text-slate-400 text-sm font-normal">({tasks.filter(t => t.status === status).length})</span>
                        </h3>
                        <button onClick={() => handleAddTaskClick(status)} className="text-slate-400 hover:text-blue-600">
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="bg-slate-100/50 p-2 rounded-2xl flex-1 overflow-y-auto">
                        {tasks.filter(t => t.status === status).map(renderTaskCard)}
                    </div>
                </div>
            ))}

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Thêm công việc">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Tiêu đề công việc</label>
                        <input type="text" name="title" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Trạng thái</label>
                            <select name="status" defaultValue={defaultStatus} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                                <option>To Do</option>
                                <option>In Progress</option>
                                <option>Done</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Mức độ ưu tiên</label>
                            <select name="priority" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Deadline</label>
                        <input type="date" name="dueDate" required className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Hủy</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Tạo việc</button>
                    </div>
                </form>
            </Modal>

            {/* Deadline Negotiation Modal */}
            <DeadlineNegotiationModal
                isOpen={!!deadlineModalTask}
                onClose={() => setDeadlineModalTask(null)}
                task={deadlineModalTask}
                onSubmit={requestDeadlineExtension}
            />
        </div>
    );
};

export default Tasks;
