
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DrugRecord, BillingStatus } from '../types';

interface BillingStatusChartProps {
    records: DrugRecord[];
}

const BillingStatusChart: React.FC<BillingStatusChartProps> = ({ records }) => {
    const data = useMemo(() => {
        const pendingCount = records.filter(r => r.billingStatus === BillingStatus.PENDING).length;
        const confirmedCount = records.filter(r => r.billingStatus === BillingStatus.CONFIRMED).length;
        return [
            { name: 'Pending', count: pendingCount },
            { name: 'Confirmed', count: confirmedCount },
        ];
    }, [records]);
    
    return (
        <div style={{ width: '100%', height: 200 }}>
            <ResponsiveContainer>
                <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="name" />
                    <Tooltip />
                    <Bar dataKey="count" fill="#6366f1" name="Count" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default BillingStatusChart;
