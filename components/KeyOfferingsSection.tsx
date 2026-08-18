import React from 'react';
import { Link } from 'react-router-dom';
import { KeyOffering } from '../types';
import { ProductIcon, WrenchIcon, SchemeIcon } from './IconComponents';

interface KeyOfferingsSectionProps {
  offerings: KeyOffering[];
}

const iconMap: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  Product: ProductIcon,
  Service: WrenchIcon,
  Scheme: SchemeIcon,
};

const KeyOfferingsSection: React.FC<KeyOfferingsSectionProps> = ({ offerings }) => {
  return (
    <section className="bg-gray-100 py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-purple-800 mb-10" style={{ letterSpacing: '0.1em' }}>
          KEY OFFERINGS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offerings.map((offering) => {
            const IconComponent = iconMap[offering.icon];
            return (
              <div key={offering.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
                <div className="relative">
                  <img src={offering.imageUrl} alt={offering.title} className="w-full h-56 object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center mb-4">
                    {IconComponent && <IconComponent className="w-8 h-8 text-orange-500" />}
                  </div>
                  <h3 className="text-2xl font-bold text-purple-800 mb-2">{offering.title}</h3>
                  <p className="text-gray-600 flex-grow mb-4">{offering.description}</p>
                  <Link
                    to={offering.linkPath}
                    className="mt-auto font-semibold text-purple-700 hover:text-orange-500 transition-colors self-start"
                  >
                    {offering.linkText}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyOfferingsSection;