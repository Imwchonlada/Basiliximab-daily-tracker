
import React from 'react';
import { NavLink } from 'react-router-dom';

const BarChartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);

const TableIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const PlusCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const PillIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM5.5 9.5a.5.5 0 01.5-.5h8a.5.5 0 010 1H6a.5.5 0 01-.5-.5z" clipRule="evenodd" />
        <path d="M5.002 6.002a5.5 5.5 0 117.776 7.776A5.5 5.5 0 015.002 6.002z" />
    </svg>
);


interface SidebarProps {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
    const navLinkClasses = "flex items-center px-4 py-2 mt-5 text-gray-100 rounded-md hover:bg-brand-blue-700 transition-colors duration-200";
    const activeNavLinkClasses = "bg-brand-blue-700";

    return (
        <>
            <div className={`fixed inset-0 z-20 bg-black bg-opacity-50 transition-opacity lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`} onClick={() => setSidebarOpen(false)}></div>
            <div className={`fixed inset-y-0 left-0 z-30 w-64 overflow-y-auto bg-brand-blue-800 transform lg:translate-x-0 lg:static lg:inset-0 transition-transform duration-200 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-center mt-8">
                    <div className="flex items-center">
                        <PillIcon />
                        <span className="mx-2 text-2xl font-semibold text-white">Basiliximab</span>
                    </div>
                </div>
                <nav className="mt-10 px-2">
                     <NavLink to="/dashboard" className={({isActive}) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`} onClick={() => setSidebarOpen(false)}>
                        <BarChartIcon />
                        <span className="mx-4">Dashboard</span>
                    </NavLink>
                    <NavLink to="/records" className={({isActive}) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`} onClick={() => setSidebarOpen(false)}>
                        <TableIcon />
                        <span className="mx-4">Records</span>
                    </NavLink>
                    <NavLink to="/add-record" className={({isActive}) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`} onClick={() => setSidebarOpen(false)}>
                        <PlusCircleIcon />
                        <span className="mx-4">Add New Record</span>
                    </NavLink>
                </nav>
            </div>
        </>
    );
};

export default Sidebar;
