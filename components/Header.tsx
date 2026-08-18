import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

interface HeaderProps {
    hotelName: string;
    hotelLogo?: string;
}

const Header: React.FC<HeaderProps> = ({ hotelName, hotelLogo }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `text-lg font-medium transition-colors duration-300 ${isActive ? 'text-brand-accent' : 'text-brand-secondary hover:text-brand-accent'}`;
    
    const mobileNavLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `block py-3 text-center text-lg font-medium transition-colors duration-300 ${isActive ? 'bg-brand-accent text-brand-dark' : 'text-brand-secondary hover:bg-brand-accent hover:text-brand-dark'}`;


    return (
        <header className="bg-brand-primary text-brand-secondary shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center gap-3">
                        {hotelLogo && <NavLink to="/"><img src={hotelLogo} alt={`${hotelName} Logo`} className="h-10 w-auto rounded-md" /></NavLink>}
                        <div className="flex items-baseline gap-1">
                             <NavLink to="/" className="text-xl sm:text-2xl font-anime font-bold text-brand-accent hover:text-white transition-colors duration-300 leading-none">
                                <span>{hotelName}</span>
                            </NavLink>
                             <Link to="/admin" className="text-[10px] text-brand-secondary/50 hover:text-white transition-colors duration-300" title="Admin Panel">F.F</Link>
                        </div>
                    </div>
                    <nav className="hidden md:flex items-center space-x-8">
                        <NavLink to="/rooms" className={navLinkClasses}>Rooms</NavLink>
                        <NavLink to="/booking-status" className={navLinkClasses}>Booking Status</NavLink>
                        <NavLink to="/contact" className={navLinkClasses}>Contact</NavLink>
                        <NavLink 
                            to="/bb" 
                            className="text-sm font-bold bg-brand-accent text-brand-dark px-3 py-1 rounded-md hover:bg-brand-secondary transition-colors duration-300"
                        >
                            B.B
                        </NavLink>
                    </nav>
                     <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-brand-secondary hover:text-brand-accent focus:outline-none p-2"
                            aria-controls="mobile-menu"
                            aria-expanded={isMenuOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            {isMenuOpen ? (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute w-full bg-brand-primary shadow-lg" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <NavLink to="/rooms" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>Rooms</NavLink>
                        <NavLink to="/booking-status" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>Booking Status</NavLink>
                        <NavLink to="/contact" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
                        <NavLink to="/bb" className="block py-3 text-center text-lg font-medium text-brand-dark bg-brand-accent" onClick={() => setIsMenuOpen(false)}>B.B</NavLink>
                    </div>
                </div>
            )}
        </header>
    );
};

export default React.memo(Header);