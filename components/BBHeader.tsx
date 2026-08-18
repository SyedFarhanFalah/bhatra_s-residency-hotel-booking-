import React from 'react';
import { NavLink, Link } from 'react-router-dom';

interface BBHeaderProps {
    companyName: string;
    logoUrl?: string;
}

const BBLogo: React.FC = () => (
    <svg width="40" height="40" viewBox="0 0 100 100" className="mr-2">
        <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#4CAF50', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#81C784', stopOpacity: 1 }} />
            </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2"/>
        <path d="M60,30 C40,40 40,60 60,70" stroke="url(#logoGradient)" strokeWidth="8" fill="none" strokeLinecap="round"/>
        <path d="M40,30 C60,40 60,60 40,70" stroke="url(#logoGradient)" strokeWidth="8" fill="none" strokeLinecap="round"/>
        <path d="M50,25 C50,25 30,50 50,75" stroke="url(#logoGradient)" strokeWidth="8" fill="none" strokeLinecap="round"/>
    </svg>
);


const BBHeader: React.FC<BBHeaderProps> = ({ companyName, logoUrl }) => {
    const navLinkClasses = "font-medium hover:text-orange-500 transition-colors";

    return (
        <header className="bg-white text-gray-800 shadow-md relative z-20 shrink-0">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="mr-4 text-gray-500 hover:text-gray-800" aria-label="Back to Home">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        </Link>
                         <Link to="/bb" className="flex items-center" title="Go to BB Home">
                            <BBLogo />
                            <span className="font-bold text-lg text-green-700">{companyName}</span>
                        </Link>
                    </div>

                    <nav className="hidden md:flex items-center space-x-8">
                        <NavLink to="/bb/products" className={navLinkClasses}>Products</NavLink>
                        <NavLink to="/bb/services" className={navLinkClasses}>Services</NavLink>
                        <NavLink to="/bb/schemes" className={navLinkClasses}>Schemes</NavLink>
                        <NavLink to="/bb/about-us" className={navLinkClasses}>About Us</NavLink>
                        <NavLink to="/bb/contact-us" className={navLinkClasses}>Contact Us</NavLink>
                    </nav>

                    <div className="hidden md:flex items-center space-x-4">
                        <div className="relative">
                            <input type="text" placeholder="Quick search..." className="border rounded-full py-1.5 px-4 pl-10 text-sm w-40 focus:outline-none focus:ring-2 focus:ring-orange-400" />
                            <svg className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                         <select className="border rounded-full py-1.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400">
                            <option>EN</option>
                            <option>HI</option>
                        </select>
                    </div>
                </div>
            </div>
             <div className="h-1 bg-orange-500"></div>
        </header>
    );
};

export default BBHeader;