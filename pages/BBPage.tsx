import React from 'react';
import { BBPageSettings } from '../types';
import BBHeader from '../components/BBHeader';
import BBSlideshow from '../components/BBSlideshow';
import KeyOfferingsSection from '../components/KeyOfferingsSection';
import AboutPlatformSection from '../components/AboutPlatformSection';
import HowItWorksSection from '../components/HowItWorksSection';
import BBFooter from '../components/BBFooter';

interface BBPageProps {
    settings: BBPageSettings;
}

const BBPage: React.FC<BBPageProps> = ({ settings }) => {
    if (!settings) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
                Loading...
            </div>
        );
    }
    
    const { keyOfferings, aboutPlatformSection, howItWorksSection, footerSettings, companyName, logoUrl } = settings;

    return (
        <div className="flex flex-col min-h-screen bg-gray-100">
            <BBHeader companyName={companyName} logoUrl={logoUrl} />
            <main className="flex-grow">
                <div className="relative h-[calc(100vh-5rem)]"> {/* 5rem is header height */}
                    <BBSlideshow slides={settings.slides} />
                </div>
                <KeyOfferingsSection offerings={keyOfferings} />
                {aboutPlatformSection && <AboutPlatformSection sectionData={aboutPlatformSection} />}
                {howItWorksSection && <HowItWorksSection sectionData={howItWorksSection} />}
            </main>
            {footerSettings && <BBFooter settings={footerSettings} companyName={companyName} logoUrl={logoUrl}/>}
        </div>
    );
};

export default BBPage;