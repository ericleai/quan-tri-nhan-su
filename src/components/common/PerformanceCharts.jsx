import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import { TrendingUp, TrendingDown, AlertTriangle, Award, Zap, ThumbsUp } from 'lucide-react';
import clsx from 'clsx';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

// Employee Performance Bar Chart
export const EmployeeBarChart = ({ data }) => {
    const chartData = data.slice(0, 8).map(emp => ({
        name: emp.name.split(' ').slice(-1)[0], // Last name only
        'Hoàn thành': emp.completed,
        'Đang làm': emp.pending,
        score: emp.score,
        fullName: emp.name
    }));

    return (
        <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                        dataKey="name"
                        tick={{ fontSize: 11, fill: '#64748b' }}
                        axisLine={{ stroke: '#e2e8f0' }}
                    />
                    <YAxis
                        tick={{ fontSize: 11, fill: '#64748b' }}
                        axisLine={{ stroke: '#e2e8f0' }}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#1e293b',
                            border: 'none',
                            borderRadius: '8px',
                            color: '#fff'
                        }}
                        formatter={(value, name) => [value, name]}
                        labelFormatter={(label, payload) => payload[0]?.payload?.fullName || label}
                    />
                    <Bar dataKey="Hoàn thành" fill="#10b981" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Đang làm" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

// Team Performance Pie Chart
export const TeamPieChart = ({ data }) => {
    const chartData = data.map(team => ({
        name: team.name,
        value: team.totalTasks || 1,
        completed: team.completedTasks,
        rate: team.completionRate
    }));

    const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
        const RADIAN = Math.PI / 180;
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);

        return percent > 0.1 ? (
            <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="bold">
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        ) : null;
    };

    return (
        <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={CustomLabel}
                        outerRadius={70}
                        innerRadius={35}
                        fill="#8884d8"
                        dataKey="value"
                        stroke="none"
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#1e293b',
                            border: 'none',
                            borderRadius: '8px',
                            color: '#fff',
                            fontSize: '12px'
                        }}
                        formatter={(value, name, props) => [
                            `${props.payload.completed}/${value} tasks (${props.payload.rate}%)`,
                            props.payload.name
                        ]}
                    />
                    <Legend
                        wrapperStyle={{ fontSize: '11px' }}
                        formatter={(value, entry) => entry.payload?.name || value}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

// Performance Alerts Component
export const PerformanceAlerts = ({ employees, tasks }) => {
    const alerts = [];

    // Find employees with low performance
    const lowPerformers = employees.filter(emp => {
        const assigned = tasks.filter(t => t.assigneeId === emp.id);
        const completed = assigned.filter(t => t.status === 'Done');
        const rate = assigned.length > 0 ? (completed.length / assigned.length) * 100 : 100;
        return rate < 50 && assigned.length >= 2;
    });

    lowPerformers.forEach(emp => {
        alerts.push({
            type: 'warning',
            icon: AlertTriangle,
            title: `${emp.name} cần hỗ trợ`,
            message: 'Tỷ lệ hoàn thành dưới 50%. Xem xét điều chỉnh workload hoặc mentoring.',
            color: 'bg-amber-50 border-amber-200 text-amber-800'
        });
    });

    // Find overloaded employees
    const overloaded = employees.filter(emp => {
        const pending = tasks.filter(t => t.assigneeId === emp.id && t.status !== 'Done');
        return pending.length >= 5;
    });

    overloaded.forEach(emp => {
        const pendingCount = tasks.filter(t => t.assigneeId === emp.id && t.status !== 'Done').length;
        alerts.push({
            type: 'danger',
            icon: TrendingDown,
            title: `${emp.name} đang quá tải`,
            message: `Có ${pendingCount} task chưa hoàn thành. Cần phân bổ lại công việc.`,
            color: 'bg-red-50 border-red-200 text-red-800'
        });
    });

    // Find top performers (encouragement)
    const topPerformers = employees.filter(emp => {
        const assigned = tasks.filter(t => t.assigneeId === emp.id);
        const completed = assigned.filter(t => t.status === 'Done');
        const rate = assigned.length > 0 ? (completed.length / assigned.length) * 100 : 0;
        return rate >= 80 && completed.length >= 3;
    }).slice(0, 2);

    topPerformers.forEach(emp => {
        alerts.push({
            type: 'success',
            icon: Award,
            title: `🌟 ${emp.name} xuất sắc!`,
            message: 'Hiệu suất cao, hoàn thành tốt. Gửi Coffee để ghi nhận!',
            color: 'bg-emerald-50 border-emerald-200 text-emerald-800'
        });
    });

    // Find overdue tasks
    const overdueTasks = tasks.filter(t => {
        if (t.status === 'Done' || !t.dueDate) return false;
        return new Date(t.dueDate) < new Date();
    });

    if (overdueTasks.length > 0) {
        alerts.unshift({
            type: 'danger',
            icon: Zap,
            title: `${overdueTasks.length} task quá hạn`,
            message: 'Cần kiểm tra và thúc đẩy hoàn thành ngay!',
            color: 'bg-red-50 border-red-200 text-red-800'
        });
    }

    if (alerts.length === 0) {
        alerts.push({
            type: 'success',
            icon: ThumbsUp,
            title: 'Mọi thứ ổn!',
            message: 'Không có cảnh báo về hiệu suất. Team đang làm việc tốt!',
            color: 'bg-emerald-50 border-emerald-200 text-emerald-800'
        });
    }

    return (
        <div className="space-y-2">
            {alerts.slice(0, 4).map((alert, idx) => (
                <div
                    key={idx}
                    className={clsx(
                        "flex items-start gap-3 p-3 rounded-xl border",
                        alert.color
                    )}
                >
                    <alert.icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{alert.title}</p>
                        <p className="text-xs opacity-80 mt-0.5">{alert.message}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

// Improvement Suggestions
export const ImprovementSuggestions = ({ employees, tasks, teams }) => {
    const suggestions = [];

    // Check team balance
    teams.forEach(team => {
        const members = employees.filter(e => e.teamIds?.includes(team.id));
        const teamTasks = tasks.filter(t => members.some(m => m.id === t.assigneeId));
        const pending = teamTasks.filter(t => t.status !== 'Done').length;

        if (members.length > 0 && pending / members.length > 3) {
            suggestions.push({
                icon: '⚖️',
                text: `${team.name} có workload cao. Xem xét thêm người hoặc ưu tiên lại task.`
            });
        }
    });

    // Check unassigned tasks
    const unassigned = tasks.filter(t => !t.assigneeId && t.status !== 'Done');
    if (unassigned.length > 0) {
        suggestions.push({
            icon: '📋',
            text: `Có ${unassigned.length} task chưa được giao. Phân công để đảm bảo tiến độ.`
        });
    }

    // General tips
    if (suggestions.length === 0) {
        suggestions.push({
            icon: '💡',
            text: 'Gửi Coffee để ghi nhận nhân viên xuất sắc, thúc đẩy tinh thần team!'
        });
        suggestions.push({
            icon: '🎯',
            text: 'Đặt deadline rõ ràng và theo dõi tiến độ thường xuyên.'
        });
    }

    return (
        <div className="space-y-2">
            {suggestions.slice(0, 3).map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-lg">
                    <span>{item.icon}</span>
                    <span>{item.text}</span>
                </div>
            ))}
        </div>
    );
};

export default { EmployeeBarChart, TeamPieChart, PerformanceAlerts, ImprovementSuggestions };
