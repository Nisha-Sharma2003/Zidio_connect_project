import React from 'react';

interface AnalyticsCardProps {
    title: string;
    value: string | number;
    description: string;
    icon?: React.ReactNode;
}

export const AnalyticsCard: React.FC<AnalyticsCardProps> = ({ title, value, description, icon }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg flex items-start space-x-4">
            {icon && (
                <div className="bg-slate-100 p-3 rounded-lg">
                    {icon}
                </div>
            )}
            <div>
                <p className="text-sm font-medium text-slate-700">{title}</p>
                <p className="text-3xl font-bold text-slate-900">{value}</p>
                <p className="text-xs text-slate-600 mt-1">{description}</p>
            </div>
        </div>
    );
};