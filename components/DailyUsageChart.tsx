
import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DrugRecord } from '../types';

interface DailyUsageChartProps {
    records: DrugRecord[];
}

const DailyUsageChart: React.FC<DailyUsageChartProps> = ({ records }) => {
    const data = useMemo(() => {
        const usageMap: { [date: string]: number } = {};
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        records.forEach(record => {
            const recordDate = new Date(record.dateOfAdministration);
            if (recordDate >= thirtyDaysAgo) {
                const dateStr = record.dateOfAdministration;
                usageMap[dateStr] = (usageMap[dateStr] || 0) + 1;
            }
        });
        
        return Object.entries(usageMap)
            .map(([date, count]) => ({ date, count }))
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    }, [records]);

    return (
        <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer>
                <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} name="Daily Usage" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default DailyUsageChart;
