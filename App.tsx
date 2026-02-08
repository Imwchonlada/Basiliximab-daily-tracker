
import React, { useState, useCallback, useMemo } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DrugRecord, View } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateMockData } from './utils/helpers';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import RecordTable from './components/RecordTable';
import RecordForm from './components/RecordForm';
import Login from './components/Login';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true); // Default to true for ease of use, set to false to test login
    const [records, setRecords] = useLocalStorage<DrugRecord[]>('drugRecords', generateMockData());
    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

    const [editingRecord, setEditingRecord] = useState<DrugRecord | null>(null);

    const addRecord = useCallback((record: DrugRecord) => {
        const isDuplicate = records.some(
            r => r.hn === record.hn && r.dateOfAdministration === record.dateOfAdministration
        );
        if (isDuplicate) {
            alert('Error: A record for this patient on this day already exists.');
            return false;
        }
        setRecords(prev => [...prev, record]);
        return true;
    }, [records, setRecords]);

    const updateRecord = useCallback((updatedRecord: DrugRecord) => {
        setRecords(prev => prev.map(r => r.id === updatedRecord.id ? updatedRecord : r));
        setEditingRecord(null);
    }, [setRecords]);

    const deleteRecord = useCallback((id: string) => {
        setRecords(prev => prev.filter(r => r.id !== id));
    }, [setRecords]);

    const handleEdit = (record: DrugRecord) => {
        setEditingRecord(record);
    };

    const pharmacists = useMemo(() => {
        const pharmacistSet = new Set(records.map(r => r.pharmacistName));
        return Array.from(pharmacistSet);
    }, [records]);

    if (!isAuthenticated) {
        return <Login onLogin={() => setIsAuthenticated(true)} />;
    }

    return (
        <HashRouter>
            <div className="flex h-screen bg-slate-100">
                <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <Header setSidebarOpen={setSidebarOpen} />
                    <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-100 p-4 md:p-6 lg:p-8">
                         <Routes>
                            <Route path="/" element={<Navigate to="/dashboard" replace />} />
                            <Route path="/dashboard" element={<Dashboard records={records} />} />
                            <Route path="/records" element={<RecordTable records={records} onEdit={handleEdit} onDelete={deleteRecord} />} />
                            <Route path="/add-record" element={<RecordForm onSubmit={addRecord} pharmacists={pharmacists} />} />
                            <Route path="/edit-record" element={editingRecord ? <RecordForm onSubmit={updateRecord} existingRecord={editingRecord} pharmacists={pharmacists} /> : <Navigate to="/records" replace />} />
                        </Routes>
                    </main>
                </div>
            </div>
        </HashRouter>
    );
};

export default App;
