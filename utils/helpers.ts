
import { DrugRecord, Ward, DayOfTherapy, BillingStatus } from '../types';
import { INITIAL_PHARMACISTS, WARDS_LIST } from '../constants';

// Function to get today's date in YYYY-MM-DD format
export const getTodayDateString = (): string => {
    return new Date().toISOString().split('T')[0];
};

export const generateMockData = (): DrugRecord[] => {
    const records: DrugRecord[] = [];
    const today = new Date();
    for (let i = 0; i < 25; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() - Math.floor(Math.random() * 30));
        const createdAt = date.toISOString();
        const updatedAt = createdAt;

        records.push({
            id: `rec_${Date.now()}_${i}`,
            hn: `HN${100000 + i}`,
            patientName: `Patient Name ${i + 1}`,
            ward: WARDS_LIST[Math.floor(Math.random() * WARDS_LIST.length)],
            dayOfTherapy: Math.random() > 0.5 ? DayOfTherapy.DAY_0 : DayOfTherapy.DAY_4,
            dateOfAdministration: date.toISOString().split('T')[0],
            billingStatus: Math.random() > 0.4 ? BillingStatus.CONFIRMED : BillingStatus.PENDING,
            pharmacistName: INITIAL_PHARMACISTS[Math.floor(Math.random() * INITIAL_PHARMACISTS.length)],
            createdAt,
            updatedAt,
        });
    }
    return records;
};


export const exportToCsv = (data: DrugRecord[], filename: string = 'basiliximab_records.csv') => {
    if (data.length === 0) {
        alert("No data to export.");
        return;
    }

    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row =>
            headers.map(header => JSON.stringify(row[header as keyof DrugRecord])).join(',')
        )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.href) {
        URL.revokeObjectURL(link.href);
    }
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
