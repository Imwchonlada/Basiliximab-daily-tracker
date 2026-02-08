
import React from 'react';

interface SummaryCardProps {
    title: string;
    value: number | string;
    icon: React.ReactNode;
    color: 'blue' | 'green' | 'teal' | 'yellow' | 'indigo';
}

const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    teal: 'bg-teal-100 text-teal-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    indigo: 'bg-indigo-100 text-indigo-600',
};

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, icon, color }) => {
    return (
        <div className="flex items-center p-4 bg-white rounded-lg shadow-md">
            <div className={`p-3 mr-4 rounded-full ${colorClasses[color]}`}>
                {icon}
            </div>
            <div>
                <p className="mb-2 text-sm font-medium text-gray-600">{title}</p>
                <p className="text-2xl font-semibold text-gray-800">{value}</p>
            </div>
        </div>
    );
};

export default SummaryCard;
