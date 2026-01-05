import React from 'react';
import { BENEFITS } from '../constants';
import { Heart, Sun, Monitor, Book } from 'lucide-react';

const IconMap: Record<string, React.ReactNode> = {
  'Heart': <Heart size={24} strokeWidth={1} />,
  'Sun': <Sun size={24} strokeWidth={1} />,
  'Monitor': <Monitor size={24} strokeWidth={1} />,
  'Book': <Book size={24} strokeWidth={1} />,
};

const Benefits: React.FC = () => {
  return (
    <section className="py-16 md:py-32 px-6 bg-white border-t border-black/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
            <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-gray-400">
                Working at Luma
            </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {BENEFITS.map(benefit => (
                <div key={benefit.id} className="group flex flex-col items-start pt-6 border-t border-gray-100 hover:border-black transition-colors duration-500 cursor-default">
                    <div className="mb-6 text-gray-400 group-hover:text-black transition-colors duration-500">
                        {IconMap[benefit.iconName]}
                    </div>
                    <div>
                        <h4 className="font-medium text-black mb-3 text-lg tracking-tight group-hover:translate-x-1 transition-transform duration-300">
                            {benefit.title}
                        </h4>
                        <p className="text-sm text-gray-500 leading-relaxed font-normal">
                            <span className="font-semibold text-black">{benefit.highlight}</span> {benefit.description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;