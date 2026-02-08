
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DrugRecord, DayOfTherapy } from '../types';

interface TherapyPieChartProps {
    records: DrugRecord[];
}

const COLORS = ['#10b981', '#06b6d4']; // Green, Teal

const TherapyPieChart: React.FC<TherapyPieChartProps> = ({ records }) => {
    const data = useMemo(() => {
        const day0Count = records.filter(r => r.dayOfTherapy === DayOfTherapy.DAY_0).length;
        const day4Count = records.filter(r => r.dayOfTherapy === DayOfTherapy.DAY_4).length;
        return [
            { name: 'Day 0', value: day0Count },
            { name: 'Day 4', value: day4Count },
        ];
    }, [records]);

    return (
        <div style={{ width: '100%', height: 200 }}>
             <ResponsiveContainer>
                <PieChart>
                    <Pie data={data} cx="50%" cy="50%" labelLine={false} outerRadius={80} fill="#8884d8" dataKey="value" nameKey="name" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TherapyPieChart;
