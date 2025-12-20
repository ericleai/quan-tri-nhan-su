import React, { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

const STORAGE_KEYS = {
    EMPLOYEES: 'qtn_employees_v3',
    TASKS: 'qtn_tasks',
    PROJECTS: 'qtn_projects_v2',
    KEYWORDS: 'qtn_keywords',
    CURRENT_USER: 'qtn_current_user_v2',
    NOTIFICATIONS: 'qtn_notifications',
    TEAMS: 'qtn_teams',
    COFFEES: 'qtn_coffees'
};

// Roles: 'Admin' (CEO), 'Leader' (Manager), 'Staff'
// Departments: 'SEO', 'Content', 'Account', 'Accounting', 'HR'

const INITIAL_DATA = {
    teams: [
        { id: 'team_seo_1', name: 'SEO Team A', description: 'Team SEO chính', leaderId: 'leader_seo', memberIds: ['staff_seo_1'] },
        { id: 'team_content_1', name: 'Content Team A', description: 'Team Content chính', leaderId: 'leader_content', memberIds: ['staff_content_1'] },
    ],
    employees: [
        // CEO - Admin (no team)
        { id: 'ceo', name: 'Phạm CEO', position: 'CEO', department: 'Management', role: 'Admin', email: 'ceo@company.com', status: 'Active', teamIds: [], avatar: 'https://ui-avatars.com/api/?name=Pham+CEO&background=000&color=fff' },

        // Leaders
        { id: 'leader_seo', name: 'Nguyễn SEO Lead', position: 'SEO Leader', department: 'SEO', role: 'Leader', email: 'seo.lead@company.com', status: 'Active', teamIds: ['team_seo_1'], avatar: 'https://ui-avatars.com/api/?name=SEO+Lead&background=0D8ABC&color=fff' },
        { id: 'leader_content', name: 'Trần Content Lead', position: 'Content Leader', department: 'Content', role: 'Leader', email: 'content.lead@company.com', status: 'Active', teamIds: ['team_content_1'], avatar: 'https://ui-avatars.com/api/?name=Content+Lead&background=E5559F&color=fff' },

        // Staff - Account (no team, cross-functional)
        { id: 'staff_account', name: 'Lê Account', position: 'Account Exec', department: 'Account', role: 'Staff', email: 'account@company.com', status: 'Active', teamIds: [], avatar: 'https://ui-avatars.com/api/?name=Le+Account&background=FCBA03&color=fff' },

        // Staff - SEO
        { id: 'staff_seo_1', name: 'Hoàng SEOer', position: 'SEO Senior', department: 'SEO', role: 'Staff', email: 'hoang.seo@company.com', status: 'Active', teamIds: ['team_seo_1'], avatar: 'https://ui-avatars.com/api/?name=Hoang+SEO&background=info&color=fff' },

        // Staff - Content
        { id: 'staff_content_1', name: 'Mai Content', position: 'Content Writer', department: 'Content', role: 'Staff', email: 'mai.content@company.com', status: 'Active', teamIds: ['team_content_1'], avatar: 'https://ui-avatars.com/api/?name=Mai+Content&background=f0f&color=fff' },

        // Staff - Accounting (no team)
        { id: 'staff_acc', name: 'Vũ Kế Toán', position: 'Accountant', department: 'Kế toán', role: 'Staff', email: 'ketoan@company.com', status: 'Active', teamIds: [], avatar: 'https://ui-avatars.com/api/?name=Vu+KT&background=555&color=fff' },

        // Staff - HR (no team)
        { id: 'staff_hr', name: 'Đặng HR', position: 'HR Exec', department: 'HR', role: 'Staff', email: 'hr@company.com', status: 'Active', teamIds: [], avatar: 'https://ui-avatars.com/api/?name=Dang+HR&background=pink&color=fff' },
    ],
    projects: [
        {
            id: 'p1',
            name: 'Dự án SEO Tổng thể - Brand X',
            client: 'Brand X Corp',
            startDate: '2024-01-01',
            duration: 12,
            status: 'Active',
            progress: 35,
            memberIds: ['leader_seo', 'staff_seo_1', 'staff_account'],
            department: 'SEO',
            teamId: 'team_seo_1',
            kpiRanking: 'Top 5',
            kpiTraffic: '50.000',
            roles: {
                projectManager: 'ceo',
                leadSEO: 'leader_seo',
                leadContent: 'leader_content',
                implementationTeam: ['staff_seo_1', 'staff_content_1']
            }
        },
        {
            id: 'p2',
            name: 'Content Marketing - Ecom Y',
            client: 'Ecom Y',
            startDate: '2024-02-15',
            duration: 6,
            status: 'Planning',
            progress: 10,
            memberIds: ['leader_content', 'staff_content_1', 'staff_account'],
            department: 'Content',
            teamId: 'team_content_1',
            kpiRanking: 'N/A',
            kpiTraffic: '10.000',
            roles: {
                projectManager: 'leader_content',
                leadSEO: null,
                leadContent: 'leader_content',
                implementationTeam: ['staff_content_1']
            }
        },
    ],
    tasks: [
        {
            id: 't1', title: 'Lấy thông tin và phân tích hợp đồng',
            projectId: 'p1', quarter: 'Q1', month: 'Tháng 1',
            assignerId: 'staff_account', assigneeId: 'leader_seo', followerIds: [],
            recipients: ['Account', 'SEO', 'Content'],
            status: 'Done', priority: 'Medium', dueDate: '2024-01-05',
            startDate: '2024-01-01', endDate: '2024-01-05',
            quantityTarget: 1, quantityActual: 1, unit: 'bộ',
            cost: 0, isPaid: false, approvalStatus: 'N/A'
        },
        {
            id: 't2', title: 'Audit Content tổng thể website',
            projectId: 'p1', quarter: 'Q1', month: 'Tháng 1',
            assignerId: 'leader_seo', assigneeId: 'staff_seo_1', followerIds: [],
            recipients: ['Content', 'SEO'],
            status: 'In Progress', priority: 'High', dueDate: '2024-01-15',
            startDate: '2024-01-05', endDate: '2024-01-15',
            quantityTarget: 100, quantityActual: 45, unit: 'trang',
            cost: 5000000, isPaid: false, approvalStatus: 'Pending'
        },
        // Accounting Task
        {
            id: 't3', title: 'Xuất hóa đơn VAT đợt 1',
            projectId: 'p1', quarter: 'Q1', month: 'Tháng 1',
            assignerId: 'staff_account', assigneeId: 'staff_acc', followerIds: [],
            recipients: ['Kế toán', 'Account'],
            status: 'Pending', priority: 'High', dueDate: '2024-01-10',
            startDate: '2024-01-08', endDate: '2024-01-10',
            quantityTarget: 1, quantityActual: 0, unit: 'HĐ',
            cost: 0, isPaid: false, approvalStatus: 'N/A'
        }
    ]
};

export const StoreProvider = ({ children }) => {
    // --- Data States ---
    const [employees, setEmployees] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEYS.EMPLOYEES);
            const parsed = stored ? JSON.parse(stored) : null;
            if (Array.isArray(parsed) && parsed.length > 0) {
                // Migration: Check if any employee is missing teamIds and has teamId
                const needsMigration = parsed.some(e => !e.teamIds && e.teamId !== undefined);
                if (needsMigration) {
                    return parsed.map(e => ({
                        ...e,
                        teamIds: e.teamIds || (e.teamId ? [e.teamId] : [])
                    }));
                }
                return parsed;
            }
            return INITIAL_DATA.employees;
        } catch (e) { return INITIAL_DATA.employees; }
    });

    const [projects, setProjects] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEYS.PROJECTS);
            const parsed = stored ? JSON.parse(stored) : null;
            return Array.isArray(parsed) ? parsed : INITIAL_DATA.projects;
        } catch (e) { return INITIAL_DATA.projects; }
    });

    const [tasks, setTasks] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEYS.TASKS);
            const parsed = stored ? JSON.parse(stored) : null;
            return Array.isArray(parsed) ? parsed : INITIAL_DATA.tasks;
        } catch (e) { return INITIAL_DATA.tasks; }
    });

    // --- Auth State ---
    const [currentUser, setCurrentUser] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
            // Default to CEO if no user stored
            return stored ? JSON.parse(stored) : INITIAL_DATA.employees[0];
        } catch (e) { return INITIAL_DATA.employees[0]; }
    });

    // Keywords State
    const [keywords, setKeywords] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEYS.KEYWORDS);
            return stored ? JSON.parse(stored) : [];
        } catch (e) { return []; }
    });

    // Notifications State (Phase 1)
    const [notifications, setNotifications] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
            return stored ? JSON.parse(stored) : [];
        } catch (e) { return []; }
    });

    // Teams State
    const [teams, setTeams] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEYS.TEAMS);
            const parsed = stored ? JSON.parse(stored) : null;
            return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_DATA.teams;
        } catch (e) { return INITIAL_DATA.teams; }
    });

    useEffect(() => { localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees)); }, [employees]);
    useEffect(() => { localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects)); }, [projects]);
    useEffect(() => { localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks)); }, [tasks]);
    useEffect(() => { localStorage.setItem(STORAGE_KEYS.KEYWORDS, JSON.stringify(keywords)); }, [keywords]);
    useEffect(() => { localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser)); }, [currentUser]);
    useEffect(() => { localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications)); }, [notifications]);
    useEffect(() => { localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams)); }, [teams]);

    // --- Permission System (Phase 7) ---
    const checkPermission = (action, resourceType, resourceData) => {
        if (!currentUser) return false;
        const { role, department } = currentUser;

        // 1. CEO (Admin) - God Mode
        if (role === 'Admin') return true;

        // 2. Employee Permissions
        if (resourceType === 'employee') {
            if (action === 'view') return true; // Everyone can view list
            if (action === 'edit' || action === 'delete') {
                // Leader can edit/delete members of same department
                if (role === 'Leader' && resourceData.department === department) return true;
                return false;
            }
        }

        // 3. HR - Global Reader
        if (department === 'HR') {
            if (action === 'view') return true; // Can view everything
            return false; // Cannot edit anything (except maybe own profile, simplified here)
        }

        // 4. Kế toán - Can view all projects for billing
        if (department === 'Kế toán') {
            if (resourceType === 'project' && action === 'view') return true;
            if (resourceType === 'task') {
                if (action === 'view') return !!resourceData.cost;
                if (action === 'mark_paid') return true;
            }
        }

        // 5. Leader - Can view all projects, edit own department
        if (role === 'Leader') {
            if (resourceType === 'project') {
                if (action === 'view') return true; // Leaders view ALL projects
                if (action === 'edit' || action === 'delete' || action === 'add_child' || action === 'edit_kpi') {
                    // Check if leader is leader of the project's team
                    // Simplified: Leaders can edit projects if they belong to one of their teams (or dept check for backward compat)
                    if (resourceData.department === 'General') return true;
                    return currentUser.teamIds?.includes(resourceData.teamId) || resourceData.department === department;
                }
            }
        }

        // 6. Account - Can view all projects (cross-functional client bridge)
        if (department === 'Account') {
            if (resourceType === 'project') {
                if (action === 'view') return true;
                if (action === 'edit_kpi') return true;
            }
            if (resourceType === 'task') {
                if (action === 'view') return true;
            }
        }

        // 7. Staff - Team-based project visibility
        if (resourceType === 'project') {
            // Staff can only view projects of their own team
            if (action === 'view') {
                if (!currentUser.teamIds || currentUser.teamIds.length === 0) return false;
                return currentUser.teamIds.includes(resourceData.teamId);
            }

            // Members can add quarters/month
            const isMember = resourceData.memberIds?.includes(currentUser.id);
            if (action === 'add_child' && isMember) return true;
        }

        if (resourceType === 'task') {
            if (action === 'view' || action === 'edit') {
                // Assignee, Assigner, or Recipient Dept
                return resourceData.assigneeId === currentUser.id ||
                    resourceData.assignerId === currentUser.id ||
                    resourceData.recipients?.includes(department);
            }
        }

        return false;
    };


    // --- Actions ---

    const login = (employeeId) => {
        const user = employees.find(e => e.id === employeeId);
        if (user) setCurrentUser(user);
    };

    // Employee Actions
    const addEmployee = (employee) => {
        const newEmployee = {
            ...employee,
            id: Date.now().toString(),
            role: employee.role || 'Staff',
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}&background=random`
        };
        setEmployees(prev => [...prev, newEmployee]);
    };
    const updateEmployee = (id, updates) => {
        setEmployees(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
    };
    const deleteEmployee = (id) => { if (confirm('Xóa nhân sự?')) setEmployees(prev => prev.filter(e => e.id !== id)); };

    // Project Actions
    const addProject = (project) => {
        const newId = 'p' + Date.now();
        const makerDept = currentUser.department || 'General';
        const makerTeam = currentUser.teamId || null;
        setProjects(prev => [...prev, {
            ...project,
            id: newId,
            status: 'Planning',
            progress: 0,
            memberIds: [currentUser.id],
            department: makerDept,
            teamId: project.teamId || makerTeam,
            kpiRanking: 'N/A',
            kpiTraffic: '0'
        }]);
    };
    const deleteProject = (id) => {
        if (confirm('Bạn có chắc muốn xóa dự án này? Hành động không thể hoàn tác.')) {
            setProjects(prev => prev.filter(p => p.id !== id));
            setTasks(prev => prev.filter(t => t.projectId !== id));
        }
    };
    const updateProject = (id, updatedData) => {
        setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updatedData } : p));
    };

    // --- Helper: Auto Calculate Project Progress ---
    const calculateProjectProgress = (projectId, currentTasks) => {
        const pTasks = currentTasks.filter(t => t.projectId === projectId);
        if (pTasks.length === 0) return 0;

        let totalPercent = 0;
        pTasks.forEach(t => {
            if (t.quantityTarget > 0) {
                const percent = Math.min((t.quantityActual / t.quantityTarget) * 100, 100);
                totalPercent += percent;
            } else {
                if (t.status === 'Done') totalPercent += 100;
                else if (t.status === 'In Progress') totalPercent += 50;
            }
        });

        return Math.round(totalPercent / pTasks.length);
    };

    const syncProjectProgress = (projectId, updatedTasks) => {
        const newProgress = calculateProjectProgress(projectId, updatedTasks);
        setProjects(prev => prev.map(p => p.id === projectId ? { ...p, progress: newProgress } : p));
    };

    // Task Actions
    const addTask = (task) => {
        const newTask = {
            ...task,
            id: Date.now().toString(),
            quantityTarget: parseInt(task.quantityTarget) || 0,
            quantityActual: parseInt(task.quantityActual) || 0,
            unit: task.unit || '',
            startDate: task.startDate || '',
            endDate: task.endDate || '',
            priority: task.priority || 'Medium',
            recipients: task.recipients || [],
            cost: parseInt(task.cost) || 0,
            isPaid: false,
            approvalStatus: 'Pending'
        };

        setTasks(prev => {
            const updated = [...prev, newTask];
            syncProjectProgress(task.projectId, updated);
            return updated;
        });

        // Create notification for assignee (Phase 1)
        if (newTask.assigneeId && newTask.assigneeId !== currentUser.id) {
            const assignerName = currentUser.name || 'Someone';
            addNotification({
                type: 'task_assigned',
                taskId: newTask.id,
                fromUserId: currentUser.id,
                toUserId: newTask.assigneeId,
                message: `${assignerName} đã giao cho bạn task: "${newTask.title}"`,
            });
        }
    };

    const deleteTask = (id) => {
        if (confirm('Xóa công việc này?')) {
            setTasks(prev => {
                const taskToDelete = prev.find(t => t.id === id);
                const updated = prev.filter(t => t.id !== id);
                if (taskToDelete) syncProjectProgress(taskToDelete.projectId, updated);
                return updated;
            });
        }
    };

    const updateTaskStatus = (id, newStatus) => {
        const task = tasks.find(t => t.id === id);

        setTasks(prev => {
            const updated = prev.map(t => t.id === id ? { ...t, status: newStatus } : t);
            if (task) syncProjectProgress(task.projectId, updated);
            return updated;
        });

        // Create notification for assigner when status changes (Phase 1)
        if (task && task.assignerId && task.assignerId !== currentUser.id) {
            const statusLabels = {
                'To Do': 'Chờ xử lý',
                'In Progress': 'Đang thực hiện',
                'Done': 'Hoàn thành'
            };
            addNotification({
                type: 'status_changed',
                taskId: id,
                fromUserId: currentUser.id,
                toUserId: task.assignerId,
                message: `Task "${task.title}" đã chuyển sang: ${statusLabels[newStatus] || newStatus}`,
            });
        }
    };

    const updateTask = (id, updates) => {
        setTasks(prev => {
            const updated = prev.map(t => t.id === id ? { ...t, ...updates } : t);
            const task = prev.find(t => t.id === id);
            if (task) syncProjectProgress(task.projectId, updated);
            return updated;
        });
    };

    // Keyword Actions
    const addKeyword = (keyword) => {
        const newKeyword = {
            ...keyword,
            id: 'kw_' + Date.now(),
            rankingHistory: keyword.rankingHistory || []
        };
        setKeywords(prev => [...prev, newKeyword]);
    };

    const updateKeyword = (id, updates) => {
        setKeywords(prev => prev.map(kw => kw.id === id ? { ...kw, ...updates } : kw));
    };

    const deleteKeyword = (id) => {
        if (confirm('Xóa từ khóa này?')) {
            setKeywords(prev => prev.filter(kw => kw.id !== id));
        }
    };

    const addRankingEntry = (keywordId, entry) => {
        setKeywords(prev => prev.map(kw => {
            if (kw.id === keywordId) {
                return { ...kw, rankingHistory: [...(kw.rankingHistory || []), entry] };
            }
            return kw;
        }));
    };

    // Team Actions
    const addTeam = (team) => {
        const newTeam = { ...team, id: 'team_' + Date.now() };
        setTeams(prev => [...prev, newTeam]);
    };
    const updateTeam = (id, updates) => {
        setTeams(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    };
    const deleteTeam = (id) => {
        if (confirm('Xóa team này?')) {
            setTeams(prev => prev.filter(t => t.id !== id));
            // Optional: Remove team from employees? For now keep simple.
        }
    };

    // --- Notification Actions (Phase 1) ---
    const addNotification = (notification) => {
        const newNotif = {
            ...notification,
            id: 'notif_' + Date.now(),
            createdAt: new Date().toISOString(),
            isRead: false,
        };
        setNotifications(prev => [newNotif, ...prev]);
    };

    const markNotificationRead = (id) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    };

    const markAllNotificationsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    };

    const getMyNotifications = () => {
        if (!currentUser) return [];
        return notifications.filter(n => n.toUserId === currentUser.id);
    };

    // --- Deadline Negotiation Actions (Phase 2) ---
    const requestDeadlineExtension = (request) => {
        const { taskId, originalDeadline, proposedDeadline, reason } = request;
        const task = tasks.find(t => t.id === taskId);
        if (!task) return;

        // Update task with deadline request
        updateTask(taskId, {
            deadlineRequest: {
                proposedDate: proposedDeadline,
                originalDate: originalDeadline,
                reason: reason,
                status: 'pending',
                requestedAt: new Date().toISOString(),
                requestedBy: currentUser.id
            }
        });

        // Notify assigner
        if (task.assignerId) {
            addNotification({
                type: 'deadline_request',
                taskId: taskId,
                fromUserId: currentUser.id,
                toUserId: task.assignerId,
                message: `Yêu cầu gia hạn task "${task.title}": ${originalDeadline} → ${proposedDeadline}`,
                metadata: { proposedDeadline, reason }
            });
        }
    };

    const respondToDeadlineRequest = (taskId, approved) => {
        const task = tasks.find(t => t.id === taskId);
        if (!task || !task.deadlineRequest) return;

        const newDeadline = approved ? task.deadlineRequest.proposedDate : task.dueDate;

        // Update task
        updateTask(taskId, {
            dueDate: newDeadline,
            deadlineRequest: {
                ...task.deadlineRequest,
                status: approved ? 'approved' : 'rejected',
                respondedAt: new Date().toISOString(),
                respondedBy: currentUser.id
            }
        });

        // Notify requester
        if (task.deadlineRequest.requestedBy) {
            addNotification({
                type: 'deadline_response',
                taskId: taskId,
                fromUserId: currentUser.id,
                toUserId: task.deadlineRequest.requestedBy,
                message: approved
                    ? `✅ Yêu cầu gia hạn "${task.title}" đã được CHẤP NHẬN. Deadline mới: ${newDeadline}`
                    : `❌ Yêu cầu gia hạn "${task.title}" đã bị TỪ CHỐI.`,
            });
        }
    };

    // ========== COFFEE REWARD SYSTEM ==========
    const [coffees, setCoffees] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEYS.COFFEES);
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEYS.COFFEES, JSON.stringify(coffees));
    }, [coffees]);

    // Coffee settings
    const COFFEE_VALUE = 20000; // VND per coffee
    const MONTHLY_LIMIT = 10; // Max coffees one person can give per month

    const getCurrentMonth = () => {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    };

    const sendCoffee = (toId, message, category = 'teamwork') => {
        if (!currentUser || toId === currentUser.id) return false;

        const currentMonth = getCurrentMonth();
        const sentThisMonth = coffees.filter(c => c.fromId === currentUser.id && c.month === currentMonth).length;

        if (sentThisMonth >= MONTHLY_LIMIT) {
            return { error: `Bạn đã tặng hết ${MONTHLY_LIMIT} coffee tháng này!` };
        }

        const newCoffee = {
            id: `coffee_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            fromId: currentUser.id,
            toId,
            message,
            category,
            createdAt: new Date().toISOString(),
            month: currentMonth
        };

        setCoffees(prev => [...prev, newCoffee]);

        // Notify receiver
        const sender = employees.find(e => e.id === currentUser.id);
        addNotification({
            type: 'coffee_received',
            fromUserId: currentUser.id,
            toUserId: toId,
            message: `☕ ${sender?.name || 'Ai đó'} đã tặng bạn 1 ly cà phê! "${message}"`
        });

        return { success: true, coffee: newCoffee };
    };

    const getCoffeesReceived = (employeeId, month) => {
        const targetMonth = month || getCurrentMonth();
        return coffees.filter(c => c.toId === employeeId && c.month === targetMonth);
    };

    const getCoffeesSent = (employeeId, month) => {
        const targetMonth = month || getCurrentMonth();
        return coffees.filter(c => c.fromId === employeeId && c.month === targetMonth);
    };

    const getCoffeeLeaderboard = (month) => {
        const targetMonth = month || getCurrentMonth();
        const monthCoffees = coffees.filter(c => c.month === targetMonth);

        // Count by receiver
        const counts = {};
        monthCoffees.forEach(c => {
            counts[c.toId] = (counts[c.toId] || 0) + 1;
        });

        // Convert to array and sort
        return Object.entries(counts)
            .map(([id, count]) => {
                const emp = employees.find(e => e.id === id);
                return { employee: emp, count, value: count * COFFEE_VALUE };
            })
            .filter(item => item.employee)
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);
    };

    const getCoffeeStats = () => {
        const currentMonth = getCurrentMonth();
        return {
            totalThisMonth: coffees.filter(c => c.month === currentMonth).length,
            totalAllTime: coffees.length,
            myReceived: getCoffeesReceived(currentUser?.id, currentMonth).length,
            mySent: getCoffeesSent(currentUser?.id, currentMonth).length,
            remainingToGive: MONTHLY_LIMIT - getCoffeesSent(currentUser?.id, currentMonth).length,
            coffeeValue: COFFEE_VALUE,
            monthlyLimit: MONTHLY_LIMIT
        };
    };

    return (
        <StoreContext.Provider value={{
            employees, projects, tasks, keywords, currentUser, notifications, teams, coffees,
            login, checkPermission,
            addEmployee, deleteEmployee, updateEmployee,
            addProject, deleteProject, updateProject,
            addTask, deleteTask, updateTaskStatus, updateTask,
            addKeyword, updateKeyword, deleteKeyword, addRankingEntry,
            addNotification, markNotificationRead, markAllNotificationsRead, getMyNotifications,
            requestDeadlineExtension, respondToDeadlineRequest,
            addTeam, updateTeam, deleteTeam,
            sendCoffee, getCoffeesReceived, getCoffeesSent, getCoffeeLeaderboard, getCoffeeStats
        }}>
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => useContext(StoreContext);
