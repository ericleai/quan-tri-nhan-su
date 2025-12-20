import React from 'react'; import clsx from 'clsx';

const StatCard = ({ title, value, icon: Icon, colorClass }) => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
                <div className={clsx("p-3 rounded-xl", colorClass.bg)}>
                    <Icon className={clsx("w-6 h-6", colorClass.text)} />
                </div>
                <span className="text-green-500 text-xs font-bold bg-green-50 px-2 py-1 rounded-full">+12%</span>
            </div>
            <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
            <p className="text-3xl font-bold text-slate-800">{value}</p>
        </div>
    );
};

export default StatCard;
