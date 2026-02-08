
import React, { useMemo } from 'react';
import { DrugRecord, DayOfTherapy, BillingStatus } from '../types';
import SummaryCard from './SummaryCard';
import DailyUsageChart from './DailyUsageChart';
import TherapyPieChart from './TherapyPieChart';
import BillingStatusChart from './BillingStatusChart';

interface DashboardProps {
    records: DrugRecord[];
}

const UsersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.125-1.275-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.125-1.275.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>);
const ClockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const CheckCircleIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);


const Dashboard: React.FC<DashboardProps> = ({ records }) => {
    const todayStr = new Date().toISOString().split('T')[0];

    const stats = useMemo(() => {
        const recordsToday = records.filter(r => r.dateOfAdministration === todayStr);
        return {
            totalPatientsToday: recordsToday.length,
            totalDay0Today: recordsToday.filter(r => r.dayOfTherapy === DayOfTherapy.DAY_0).length,
            totalDay4Today: recordsToday.filter(r => r.dayOfTherapy === DayOfTherapy.DAY_4).length,
            pendingBilling: records.filter(r => r.billingStatus === BillingStatus.PENDING).length,
            confirmedBilling: records.filter(r => r.billingStatus === BillingStatus.CONFIRMED).length,
        };
    }, [records, todayStr]);

    return (
        <div>
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Dashboard</h2>
            <div className="grid gap-6 mb-8 md:grid-cols-2 xl:grid-cols-5">
                <SummaryCard title="Total Patients Today" value={stats.totalPatientsToday} icon={<UsersIcon />} color="blue" />
                <SummaryCard title="Total Day 0 Today" value={stats.totalDay0Today} icon={<UsersIcon />} color="green" />
                <SummaryCard title="Total Day 4 Today" value={stats.totalDay4Today} icon={<UsersIcon />} color="teal" />
                <SummaryCard title="Pending Billing" value={stats.pendingBilling} icon={<ClockIcon />} color="yellow" />
                <SummaryCard title="Confirmed Billing" value={stats.confirmedBilling} icon={<CheckCircleIcon />} color="indigo" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-white p-6 rounded-lg shadow">
                   <h3 className="text-xl font-semibold text-gray-700 mb-4">Daily Usage Trend (Last 30 Days)</h3>
                   <DailyUsageChart records={records} />
                </div>
                <div className="lg:col-span-2 grid grid-cols-1 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow">
                         <h3 className="text-xl font-semibold text-gray-700 mb-4">Day 0 vs Day 4</h3>
                        <TherapyPieChart records={records} />
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-xl font-semibold text-gray-700 mb-4">Billing Status</h3>
                        <BillingStatusChart records={records} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
