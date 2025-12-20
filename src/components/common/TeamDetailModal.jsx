import React from 'react';
import Modal from './Modal';
import { Users, UserCircle, FolderKanban, X } from 'lucide-react';

const TeamDetailModal = ({ isOpen, onClose, team, employees, projects }) => {
    if (!team) return null;

    // Get team members
    const teamMembers = employees?.filter(e => e.teamIds?.includes(team.id)) || [];

    // Get team leader
    const teamLeader = employees?.find(e => e.id === team.leaderId);

    // Get team projects
    const teamProjects = projects?.filter(p => p.teamId === team.id) || [];

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Chi tiết Team: ${team.name}`}>
            <div className="space-y-4">
                {/* Description */}
                <div>
                    <h4 className="text-sm font-bold text-slate-700 mb-1">Mô tả</h4>
                    <p className="text-sm text-slate-600">{team.description || team.descriptions || 'Chưa có mô tả'}</p>
                </div>

                {/* Team Leader */}
                {teamLeader && (
                    <div className="border-t border-slate-100 pt-3">
                        <h4 className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-1">
                            <UserCircle className="w-4 h-4" /> Team Leader
                        </h4>
                        <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg">
                            <img src={teamLeader.avatar} className="w-10 h-10 rounded-full border-2 border-blue-200" alt={teamLeader.name} />
                            <div>
                                <p className="font-medium text-slate-800">{teamLeader.name}</p>
                                <p className="text-xs text-slate-500">{teamLeader.position}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Team Members */}
                <div className="border-t border-slate-100 pt-3">
                    <h4 className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-1">
                        <Users className="w-4 h-4" /> Thành viên ({teamMembers.length})
                    </h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                        {teamMembers.length > 0 ? (
                            teamMembers.map(member => (
                                <div key={member.id} className="flex items-center gap-3 bg-slate-50 p-2 rounded-lg">
                                    <img src={member.avatar} className="w-8 h-8 rounded-full border border-slate-200" alt={member.name} />
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-sm text-slate-800 truncate">{member.name}</p>
                                        <p className="text-xs text-slate-500 truncate">{member.position} · {member.department}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-slate-400 italic">Chưa có thành viên</p>
                        )}
                    </div>
                </div>

                {/* Team Projects */}
                <div className="border-t border-slate-100 pt-3">
                    <h4 className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-1">
                        <FolderKanban className="w-4 h-4" /> Dự án ({teamProjects.length})
                    </h4>
                    <div className="space-y-2">
                        {teamProjects.length > 0 ? (
                            teamProjects.map(project => (
                                <div key={project.id} className="bg-indigo-50 p-3 rounded-lg">
                                    <p className="font-medium text-sm text-indigo-900">{project.name}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-xs text-indigo-600">{project.client}</span>
                                        <span className="text-xs text-slate-400">·</span>
                                        <span className="text-xs text-slate-500">Tiến độ: {project.progress}%</span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-slate-400 italic">Chưa có dự án</p>
                        )}
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default TeamDetailModal;
