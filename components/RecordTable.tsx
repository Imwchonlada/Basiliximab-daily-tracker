
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { DrugRecord, BillingStatus } from '../types';
import { exportToCsv } from '../utils/helpers';
import Modal from './Modal';

interface RecordTableProps {
    records: DrugRecord[];
    onEdit: (record: DrugRecord) => void;
    onDelete: (id: string) => void;
}

type SortKey = keyof DrugRecord;
type SortOrder = 'asc' | 'desc';

const RecordTable: React.FC<RecordTableProps> = ({ records, onEdit, onDelete }) => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [dateRange, setDateRange] = useState({ start: '', end: '' });
    const [statusFilter, setStatusFilter] = useState<BillingStatus | ''>('');
    const [sortConfig, setSortConfig] = useState<{ key: SortKey; order: SortOrder } | null>({ key: 'dateOfAdministration', order: 'desc' });
    const [currentPage, setCurrentPage] = useState(1);
    const [recordToDelete, setRecordToDelete] = useState<DrugRecord | null>(null);

    const recordsPerPage = 10;

    const filteredRecords = useMemo(() => {
        return records.filter(record => {
            const lowerSearchTerm = searchTerm.toLowerCase();
            const matchesSearch =
                record.hn.toLowerCase().includes(lowerSearchTerm) ||
                record.patientName.toLowerCase().includes(lowerSearchTerm) ||
                record.ward.toLowerCase().includes(lowerSearchTerm) ||
                record.pharmacistName.toLowerCase().includes(lowerSearchTerm);

            const matchesDate =
                (!dateRange.start || record.dateOfAdministration >= dateRange.start) &&
                (!dateRange.end || record.dateOfAdministration <= dateRange.end);
            
            const matchesStatus = !statusFilter || record.billingStatus === statusFilter;

            return matchesSearch && matchesDate && matchesStatus;
        });
    }, [records, searchTerm, dateRange, statusFilter]);

    const sortedRecords = useMemo(() => {
        let sortableRecords = [...filteredRecords];
        if (sortConfig !== null) {
            sortableRecords.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.order === 'asc' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.order === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableRecords;
    }, [filteredRecords, sortConfig]);

    const paginatedRecords = useMemo(() => {
        const startIndex = (currentPage - 1) * recordsPerPage;
        return sortedRecords.slice(startIndex, startIndex + recordsPerPage);
    }, [sortedRecords, currentPage]);

    const totalPages = Math.ceil(sortedRecords.length / recordsPerPage);

    const requestSort = (key: SortKey) => {
        let order: SortOrder = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.order === 'asc') {
            order = 'desc';
        }
        setSortConfig({ key, order });
    };

    const handleEditClick = (record: DrugRecord) => {
        onEdit(record);
        navigate('/edit-record');
    };
    
    const handleDeleteConfirm = () => {
        if (recordToDelete) {
            onDelete(recordToDelete.id);
            setRecordToDelete(null);
        }
    };

    const SortIcon: React.FC<{ order: SortOrder | undefined }> = ({ order }) => {
        if (!order) return <span className="text-slate-400">↕</span>;
        return order === 'asc' ? <span className="text-slate-600">↑</span> : <span className="text-slate-600">↓</span>;
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Patient Records</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <input
                    type="text"
                    placeholder="Search HN, name, ward..."
                    className="w-full p-2 border rounded-md"
                    onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                />
                <input
                    type="date"
                    className="w-full p-2 border rounded-md"
                    onChange={e => { setDateRange(prev => ({ ...prev, start: e.target.value })); setCurrentPage(1); }}
                />
                <input
                    type="date"
                    className="w-full p-2 border rounded-md"
                    onChange={e => { setDateRange(prev => ({ ...prev, end: e.target.value })); setCurrentPage(1); }}
                />
                <select className="w-full p-2 border rounded-md" onChange={e => { setStatusFilter(e.target.value as BillingStatus | ''); setCurrentPage(1); }}>
                    <option value="">All Billing Statuses</option>
                    <option value={BillingStatus.PENDING}>Pending</option>
                    <option value={BillingStatus.CONFIRMED}>Confirmed Billed</option>
                </select>
            </div>
             <div className="flex justify-end mb-4">
                <button onClick={() => exportToCsv(filteredRecords)} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                    Export as CSV
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {([
                                { key: 'hn', label: 'HN' },
                                { key: 'patientName', label: 'Patient Name' },
                                { key: 'ward', label: 'Ward' },
                                { key: 'dayOfTherapy', label: 'Day' },
                                { key: 'dateOfAdministration', label: 'Date' },
                                { key: 'billingStatus', label: 'Billing Status' },
                                { key: 'pharmacistName', label: 'Pharmacist' },
                            ] as {key: SortKey, label: string}[]).map(({ key, label }) => (
                                <th key={key} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => requestSort(key)}>
                                    <div className="flex items-center">
                                        {label}
                                        <SortIcon order={sortConfig?.key === key ? sortConfig.order : undefined} />
                                    </div>
                                </th>
                            ))}
                            <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {paginatedRecords.map(record => (
                            <tr key={record.id} className="hover:bg-slate-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{record.hn}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.patientName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.ward}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.dayOfTherapy}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.dateOfAdministration}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${record.billingStatus === BillingStatus.CONFIRMED ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {record.billingStatus}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.pharmacistName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button onClick={() => handleEditClick(record)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                                    <button onClick={() => setRecordToDelete(record)} className="text-red-600 hover:text-red-900">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {paginatedRecords.length === 0 && <p className="text-center py-4 text-gray-500">No records found.</p>}
            </div>

            <div className="flex items-center justify-between py-3">
                <span className="text-sm text-gray-700">
                    Showing <span className="font-medium">{(currentPage - 1) * recordsPerPage + 1}</span> to <span className="font-medium">{Math.min(currentPage * recordsPerPage, sortedRecords.length)}</span> of <span className="font-medium">{sortedRecords.length}</span> results
                </span>
                <div className="flex space-x-1">
                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50">Previous</button>
                    <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50">Next</button>
                </div>
            </div>

            {recordToDelete && (
                <Modal
                    title="Delete Record"
                    message={`Are you sure you want to delete the record for patient ${recordToDelete.patientName} (HN: ${recordToDelete.hn})? This action cannot be undone.`}
                    onConfirm={handleDeleteConfirm}
                    onCancel={() => setRecordToDelete(null)}
                    confirmText="Delete"
                    confirmColor="red"
                />
            )}
        </div>
    );
};

export default RecordTable;
