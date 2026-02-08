
import React from 'react';

interface HeaderProps {
    setSidebarOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setSidebarOpen }) => {
    return (
        <header className="flex items-center justify-between px-6 py-4 bg-white border-b-2 border-slate-200">
            <div className="flex items-center">
                <button onClick={() => setSidebarOpen(true)} className="text-gray-500 focus:outline-none lg:hidden">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 6H20M4 12H20M4 18H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
                 <div className="relative mx-4 lg:mx-0">
                    <h1 className="text-xl font-semibold text-slate-800">Daily Tracker</h1>
                 </div>
            </div>

            <div className="flex items-center">
                 <div className="relative">
                    <button className="relative block w-8 h-8 overflow-hidden rounded-full shadow focus:outline-none">
                        <img className="object-cover w-full h-full" src="https://picsum.photos/100/100" alt="Your avatar" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
