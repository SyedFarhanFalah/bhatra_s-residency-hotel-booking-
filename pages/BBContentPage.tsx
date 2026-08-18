import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BBPageSettings } from '../types';
import BBHeader from '../components/BBHeader';
import BBBannerSlideshow from '../components/BBBannerSlideshow';
import BBFooter from '../components/BBFooter';

interface BBContentPageProps {
    settings: BBPageSettings;
}

const BBContentPage: React.FC<BBContentPageProps> = ({ settings }) => {
    const { pagePath } = useParams<{ pagePath: string }>();
    
    const pageData = settings?.contentPages?.find(p => p.path === pagePath);

    if (!settings) {
        return (
             <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
                Loading...
            </div>
        )
    }
    
    const { footerSettings, companyName, logoUrl } = settings;
    
    if (!pageData) {
         return (
             <div className="flex flex-col min-h-screen">
                <BBHeader companyName={companyName} logoUrl={logoUrl} />
                <div className="flex-grow flex items-center justify-center text-center bg-gray-800 text-white">
                    <div>
                        <h1 className="text-4xl font-bold">Page Not Found</h1>
                        <p className="mt-4">The page you're looking for doesn't exist.</p>
                        <Link to="/bb" className="mt-6 inline-block bg-orange-500 text-white font-bold py-2 px-6 rounded-lg">Go Back</Link>
                    </div>
                </div>
                {footerSettings && <BBFooter settings={footerSettings} companyName={companyName} logoUrl={logoUrl}/>}
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen">
            <BBHeader companyName={companyName} logoUrl={logoUrl} />
            <main className="flex-grow bg-gray-100">
                {/* Banner Section - Adjusted to full viewport height minus header */}
                <div className="relative h-[calc(100vh-5rem)] bg-gray-900 text-white">
                    <BBBannerSlideshow slides={pageData.slides} />
                </div>

                {/* Content Section */}
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div
                        className="prose lg:prose-xl max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md"
                        dangerouslySetInnerHTML={{ __html: pageData.content }}
                    />
                </div>
            </main>
            {footerSettings && <BBFooter settings={footerSettings} companyName={companyName} logoUrl={logoUrl}/>}
        </div>
    );
};

export default BBContentPage;