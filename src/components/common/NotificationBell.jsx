import React, { useState, useRef, useEffect } from 'react';
import { Bell, Check, CheckCheck, Clock, User, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const NotificationBell = () => {
    const { getMyNotifications, markNotificationRead, markAllNotificationsRead, employees } = useStore();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const myNotifications = getMyNotifications();
    const unreadCount = myNotifications.filter(n => !n.isRead).length;

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'task_assigned':
                return <User className="w-4 h-4 text-blue-500" />;
            case 'status_changed':
                return <Check className="w-4 h-4 text-green-500" />;
            case 'deadline_request':
                return <Clock className="w-4 h-4 text-orange-500" />;
            default:
                return <Bell className="w-4 h-4 text-slate-400" />;
        }
    };

    const getTimeAgo = (dateString) => {
        const now = new Date();
        const date = new Date(dateString);
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Vừa xong';
        if (diffMins < 60) return `${diffMins} phút trước`;
        if (diffHours < 24) return `${diffHours} giờ trước`;
        return `${diffDays} ngày trước`;
    };

    const getSenderName = (userId) => {
        const emp = employees.find(e => e.id === userId);
        return emp ? emp.name : 'Ai đó';
    };

    const handleNotificationClick = (notif) => {
        if (!notif.isRead) {
            markNotificationRead(notif.id);
        }
        // TODO: Navigate to task detail or open modal
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Bell Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
                <Bell className="w-5 h-5 text-slate-500" />
                {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            {/* Dropdown */}
            {isOpen && (
                <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <Bell className="w-4 h-4" />
                            Thông báo
                            {unreadCount > 0 && (
                                <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                                    {unreadCount} mới
                                </span>
                            )}
                        </h3>
                        {unreadCount > 0 && (
                            <button
                                onClick={markAllNotificationsRead}
                                className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                            >
                                <CheckCheck className="w-3 h-3" />
                                Đọc tất cả
                            </button>
                        )}
                    </div>

                    {/* Notification List */}
                    <div className="max-h-80 overflow-y-auto">
                        {myNotifications.length === 0 ? (
                            <div className="p-8 text-center text-slate-400">
                                <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">Không có thông báo</p>
                            </div>
                        ) : (
                            myNotifications.slice(0, 10).map(notif => (
                                <div
                                    key={notif.id}
                                    onClick={() => handleNotificationClick(notif)}
                                    className={`px-4 py-3 border-b border-slate-50 cursor-pointer hover:bg-blue-50 transition-colors ${!notif.isRead ? 'bg-blue-50/50' : ''
                                        }`}
                                >
                                    <div className="flex gap-3">
                                        <div className={`p-2 rounded-full ${!notif.isRead ? 'bg-blue-100' : 'bg-slate-100'}`}>
                                            {getNotificationIcon(notif.type)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className={`text-sm ${!notif.isRead ? 'font-semibold text-slate-800' : 'text-slate-600'}`}>
                                                {notif.message}
                                            </p>
                                            <p className="text-xs text-slate-400 mt-1">
                                                {getTimeAgo(notif.createdAt)}
                                            </p>
                                        </div>
                                        {!notif.isRead && (
                                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {myNotifications.length > 10 && (
                        <div className="px-4 py-2 border-t border-slate-100 bg-slate-50 text-center">
                            <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                                Xem tất cả ({myNotifications.length})
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default NotificationBell;
