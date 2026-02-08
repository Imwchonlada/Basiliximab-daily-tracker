
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DrugRecord, Ward, DayOfTherapy, BillingStatus } from '../types';
import { WARDS_LIST, INITIAL_PHARMACISTS } from '../constants';
import { getTodayDateString } from '../utils/helpers';

interface RecordFormProps {
    onSubmit: (record: DrugRecord) => boolean | void;
    existingRecord?: DrugRecord | null;
    pharmacists: string[];
}

const RecordForm: React.FC<RecordFormProps> = ({ onSubmit, existingRecord, pharmacists }) => {
    const navigate = useNavigate();
    const isEditMode = !!existingRecord;
    
    const [formState, setFormState] = useState<Omit<DrugRecord, 'id' | 'createdAt' | 'updatedAt'>>({
        hn: '',
        patientName: '',
        ward: Ward.TRANSPLANT,
        dayOfTherapy: DayOfTherapy.DAY_0,
        dateOfAdministration: getTodayDateString(),
        billingStatus: BillingStatus.PENDING,
        pharmacistName: '',
    });

    const [customPharmacist, setCustomPharmacist] = useState('');

    useEffect(() => {
        if (isEditMode && existingRecord) {
            setFormState({
                hn: existingRecord.hn,
                patientName: existingRecord.patientName,
                ward: existingRecord.ward,
                dayOfTherapy: existingRecord.dayOfTherapy,
                dateOfAdministration: existingRecord.dateOfAdministration,
                billingStatus: existingRecord.billingStatus,
                pharmacistName: existingRecord.pharmacistName
            });
            if (![...INITIAL_PHARMACISTS, ...pharmacists].includes(existingRecord.pharmacistName)) {
                 setCustomPharmacist(existingRecord.pharmacistName);
            }
        }
    }, [isEditMode, existingRecord, pharmacists]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleBillingToggle = () => {
        setFormState(prev => ({
            ...prev,
            billingStatus: prev.billingStatus === BillingStatus.PENDING ? BillingStatus.CONFIRMED : BillingStatus.PENDING
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formState.hn || !formState.patientName) {
            alert('HN and Patient Name are required.');
            return;
        }

        const pharmacist = formState.pharmacistName === 'other' ? customPharmacist : formState.pharmacistName;
        if (!pharmacist) {
             alert('Pharmacist Name is required.');
            return;
        }

        const recordData: DrugRecord = {
            id: isEditMode ? existingRecord.id : `rec_${Date.now()}`,
            ...formState,
            pharmacistName: pharmacist,
            createdAt: isEditMode ? existingRecord.createdAt : new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        const success = onSubmit(recordData);
        if (success !== false) {
             navigate('/records');
        }
    };

    const allPharmacists = [...new Set([...INITIAL_PHARMACISTS, ...pharmacists])];

    return (
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">{isEditMode ? 'Edit Record' : 'Add New Record'}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                
                <fieldset className="p-4 border rounded-md">
                    <legend className="px-2 text-lg font-semibold text-slate-700">Patient Information</legend>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                        <div>
                            <label htmlFor="hn" className="block text-sm font-medium text-gray-700">HN (Hospital Number)</label>
                            <input type="text" name="hn" id="hn" required value={formState.hn} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-blue-500 focus:border-brand-blue-500 sm:text-sm"/>
                        </div>
                        <div>
                            <label htmlFor="patientName" className="block text-sm font-medium text-gray-700">Patient Full Name</label>
                            <input type="text" name="patientName" id="patientName" required value={formState.patientName} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-blue-500 focus:border-brand-blue-500 sm:text-sm"/>
                        </div>
                        <div>
                            <label htmlFor="ward" className="block text-sm font-medium text-gray-700">Ward</label>
                            <select name="ward" id="ward" value={formState.ward} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-blue-500 focus:border-brand-blue-500 sm:text-sm">
                                {WARDS_LIST.map(ward => <option key={ward} value={ward}>{ward}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="dayOfTherapy" className="block text-sm font-medium text-gray-700">Day of Therapy</label>
                            <select name="dayOfTherapy" id="dayOfTherapy" value={formState.dayOfTherapy} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-blue-500 focus:border-brand-blue-500 sm:text-sm">
                                <option value={DayOfTherapy.DAY_0}>Day 0</option>
                                <option value={DayOfTherapy.DAY_4}>Day 4</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="dateOfAdministration" className="block text-sm font-medium text-gray-700">Date of Administration</label>
                            <input type="date" name="dateOfAdministration" id="dateOfAdministration" value={formState.dateOfAdministration} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-blue-500 focus:border-brand-blue-500 sm:text-sm"/>
                        </div>
                    </div>
                </fieldset>

                <fieldset className="p-4 border rounded-md">
                    <legend className="px-2 text-lg font-semibold text-slate-700">Billing Information</legend>
                    <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Billing Status</label>
                        <div className="relative inline-block w-40 flex items-center cursor-pointer" onClick={handleBillingToggle}>
                            <div className="w-14 h-8 bg-gray-200 rounded-full transition-all duration-300"></div>
                            <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${formState.billingStatus === BillingStatus.CONFIRMED ? 'translate-x-6 bg-brand-blue-600' : ''}`}></div>
                            <span className={`ml-3 font-semibold ${formState.billingStatus === BillingStatus.CONFIRMED ? 'text-brand-blue-700' : 'text-slate-600'}`}>
                                {formState.billingStatus}
                            </span>
                        </div>
                    </div>
                </fieldset>

                <fieldset className="p-4 border rounded-md">
                    <legend className="px-2 text-lg font-semibold text-slate-700">Pharmacist</legend>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                         <div>
                            <label htmlFor="pharmacistName" className="block text-sm font-medium text-gray-700">Pharmacist Name</label>
                            <select name="pharmacistName" id="pharmacistName" value={formState.pharmacistName} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-blue-500 focus:border-brand-blue-500 sm:text-sm">
                                <option value="">Select Pharmacist</option>
                                {allPharmacists.map(p => <option key={p} value={p}>{p}</option>)}
                                <option value="other">Other (Type new name)</option>
                            </select>
                        </div>
                        {formState.pharmacistName === 'other' && (
                             <div>
                                <label htmlFor="customPharmacist" className="block text-sm font-medium text-gray-700">New Pharmacist Name</label>
                                <input type="text" name="customPharmacist" id="customPharmacist" value={customPharmacist} onChange={(e) => setCustomPharmacist(e.target.value)} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-blue-500 focus:border-brand-blue-500 sm:text-sm"/>
                            </div>
                        )}
                    </div>
                </fieldset>

                <div className="flex justify-end space-x-4">
                    <button type="button" onClick={() => navigate('/records')} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300 transition">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-brand-blue-600 text-white rounded-md hover:bg-brand-blue-700 transition">{isEditMode ? 'Save Changes' : 'Add Record'}</button>
                </div>
            </form>
        </div>
    );
};

export default RecordForm;
