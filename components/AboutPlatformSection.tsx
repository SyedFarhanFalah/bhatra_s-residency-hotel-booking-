import React from 'react';
import { Link } from 'react-router-dom';
import { AboutPlatformSection } from '../types';
import { 
    FinancialCapitalIcon, 
    DigitalServicesIcon, 
    ExpertGuidanceIcon, 
    CitizenSupportIcon,
    RuralUrbanIcon,
    SocialWelfareIcon
} from './IconComponents';

interface AboutPlatformSectionProps {
  sectionData: AboutPlatformSection;
}

type IconName = 'FinancialCapital' | 'DigitalServices' | 'ExpertGuidance' | 'CitizenSupport' | 'RuralUrban' | 'SocialWelfare';

const iconMap: { [key in IconName]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  FinancialCapital: FinancialCapitalIcon,
  DigitalServices: DigitalServicesIcon,
  ExpertGuidance: ExpertGuidanceIcon,
  CitizenSupport: CitizenSupportIcon,
  RuralUrban: RuralUrbanIcon,
  SocialWelfare: SocialWelfareIcon,
};

const iconColors: { [key in IconName]: string } = {
    FinancialCapital: 'bg-orange-100 text-orange-600',
    DigitalServices: 'bg-blue-100 text-blue-600',
    ExpertGuidance: 'bg-yellow-100 text-yellow-600',
    CitizenSupport: 'bg-purple-100 text-purple-600',
    RuralUrban: 'bg-green-100 text-green-600',
    SocialWelfare: 'bg-red-100 text-red-600',
};


const AboutPlatformSection: React.FC<AboutPlatformSectionProps> = ({ sectionData }) => {
  return (
    <section className="bg-blue-50/50 py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text Content */}
          <div className="animate-slideInUp">
            <h2 className="text-3xl md:text-4xl font-bold text-purple-800 mb-4 uppercase">
              {sectionData.title}
            </h2>
            <div className="w-24 h-1 bg-orange-500 mb-6"></div>
            <p className="text-gray-700 leading-relaxed mb-4">
              {sectionData.paragraph1}
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              {sectionData.paragraph2}
            </p>
            <Link
              to={sectionData.buttonLink}
              className="inline-flex items-center bg-purple-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-800 transition-colors duration-300 transform hover:scale-105"
            >
              {sectionData.buttonText}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Right Column: Feature Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 animate-slideInUp" style={{animationDelay: '200ms'}}>
            {sectionData.features.map((feature) => {
              const IconComponent = iconMap[feature.icon as IconName];
              const colorClass = iconColors[feature.icon as IconName] || 'bg-gray-100 text-gray-600';

              return (
                <div key={feature.id} className="bg-white p-4 text-center rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                  <div className={`mx-auto w-16 h-16 rounded-lg flex items-center justify-center ${colorClass} mb-4`}>
                    {IconComponent && <IconComponent className="w-8 h-8" />}
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm md:text-base">{feature.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPlatformSection;
