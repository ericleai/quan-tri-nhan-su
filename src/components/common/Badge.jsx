import React from 'react';
import clsx from 'clsx';

const styles = {
    'Active': 'bg-green-100 text-green-700',
    'On Leave': 'bg-orange-100 text-orange-700',
    'Terminated': 'bg-red-100 text-red-700',
    'Done': 'bg-green-100 text-green-700',
    'In Progress': 'bg-blue-100 text-blue-700',
    'To Do': 'bg-slate-100 text-slate-600',
};

const Badge = ({ status }) => {
    return (
        <span className={clsx(
            "px-3 py-1 rounded-full text-xs font-medium",
            styles[status] || 'bg-gray-100 text-gray-600'
        )}>
            {status}
        </span>
    );
};

export default Badge;
