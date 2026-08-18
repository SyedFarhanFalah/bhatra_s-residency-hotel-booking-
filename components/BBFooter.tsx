import React from 'react';
import { Link } from 'react-router-dom';
import { BBFooterSettings } from '../types';
import { FacebookIcon, TwitterIcon, InstagramIcon } from './IconComponents';

interface BBFooterProps {
    settings: BBFooterSettings;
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


const BBFooter: React.FC<BBFooterProps> = ({ settings, companyName, logoUrl }) => {
    return (
        <footer className="bg-gray-800 text-gray-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* About */}
                    <div className="md:col-span-2 lg:col-span-1">
                        <div className="flex items-center mb-4">
                           <BBLogo />
                           <span className="font-bold text-lg text-white">{companyName}</span>
                        </div>
                        <p className="text-sm text-gray-400">{settings.aboutText}</p>
                    </div>
                    {/* Links */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/bb/products" className="hover:text-orange-400 transition-colors">Products</Link></li>
                            <li><Link to="/bb/services" className="hover:text-orange-400 transition-colors">Services</Link></li>
                            <li><Link to="/bb/schemes" className="hover:text-orange-400 transition-colors">Schemes</Link></li>
                            <li><Link to="/bb/about-us" className="hover:text-orange-400 transition-colors">About Us</Link></li>
                        </ul>
                    </div>
                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Contact Info</h3>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-start"><span className="mr-2 mt-1">&#128205;</span><span>{settings.address}</span></li>
                            <li className="flex items-center"><span className="mr-2">&#9742;</span><a href={`tel:${settings.phone}`} className="hover:text-orange-400">{settings.phone}</a></li>
                            <li className="flex items-center"><span className="mr-2">&#9993;</span><a href={`mailto:${settings.email}`} className="hover:text-orange-400">{settings.email}</a></li>
                        </ul>
                    </div>
                    {/* Newsletter */}
                    <div>
                         <h3 className="font-semibold text-white mb-4">Newsletter</h3>
                         <p className="text-sm mb-3">Stay up to date with our latest news and offers.</p>
                         <form>
                            <div className="flex">
                                <input type="email" placeholder="Your email" className="w-full px-3 py-2 text-gray-800 rounded-l-md focus:outline-none"/>
                                <button type="submit" className="bg-orange-500 text-white px-4 rounded-r-md hover:bg-orange-600 transition-colors">&rarr;</button>
                            </div>
                         </form>
                    </div>
                </div>
            </div>
            {/* Bottom Bar */}
            <div className="bg-gray-900 py-4">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-sm">
                    <p className="text-gray-500">&copy; {new Date().getFullYear()} {companyName}. All Rights Reserved.</p>
                    <div className="flex space-x-4 mt-4 sm:mt-0">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook"><FacebookIcon className="w-5 h-5"/></a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter"><TwitterIcon className="w-5 h-5"/></a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram"><InstagramIcon className="w-5 h-5"/></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default BBFooter;