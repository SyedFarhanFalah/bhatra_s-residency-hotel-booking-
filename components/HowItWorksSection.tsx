import React from 'react';
import { HowItWorksSection } from '../types';
import { 
    RegisterIcon, 
    DiscoverIcon, 
    ApplyIcon,
    TrackIcon,
} from './IconComponents';

interface HowItWorksSectionProps {
  sectionData: HowItWorksSection;
}

type IconName = 'Register' | 'Discover' | 'Apply' | 'Track';

const iconMap: { [key in IconName]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  Register: RegisterIcon,
  Discover: DiscoverIcon,
  Apply: ApplyIcon,
  Track: TrackIcon,
};

const iconColors = [
    'bg-blue-100 text-blue-600',
    'bg-green-100 text-green-600',
    'bg-orange-100 text-orange-600',
    'bg-purple-100 text-purple-600',
];

const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ sectionData }) => {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-purple-800 mb-12 uppercase" style={{ letterSpacing: '0.1em' }}>
          {sectionData.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {sectionData.steps.map((step, index) => {
            const IconComponent = iconMap[step.icon as IconName];
            const colorClass = iconColors[index % iconColors.length];
            return (
              <div key={step.id} className="text-center p-6 bg-gray-50 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center ${colorClass} mb-5 relative`}>
                  {IconComponent && <IconComponent className="w-10 h-10" />}
                  <span className="absolute -top-2 -right-2 bg-purple-700 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold text-lg">{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;