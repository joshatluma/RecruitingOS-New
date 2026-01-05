import React from 'react';
import { Job } from '../types';
import { ArrowRight } from 'lucide-react';

interface JobRowProps {
  job: Job;
}

const JobRow: React.FC<JobRowProps> = ({ job }) => {
  return (
    <a 
      href={job.url || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className="group block py-4 md:py-5 border-b border-gray-200 hover:bg-black/5 px-4 -mx-4 transition-colors duration-200 cursor-pointer text-inherit no-underline"
    >
      {/* Desktop Layout: Grid to enforce column separation */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-center gap-8">
        
        {/* Title Column (Expanded to fill space) */}
        <div className="col-span-7">
          <h3 className="text-lg font-medium text-black group-hover:text-black/80 transition-colors leading-tight">
              {job.title}
          </h3>
        </div>

        {/* Right Column: Stacked Location & Team + Arrow */}
        <div className="col-span-5 flex items-center justify-end gap-6">
             <div className="flex flex-col items-end gap-0.5">
                {/* Location (Swapped to top) - Medium weight (less bold than semibold) */}
                <span className="text-sm font-medium text-black text-right leading-tight">
                   {job.location}
                </span>
                {/* Team (Swapped to bottom) */}
                <span className="text-sm text-gray-500 font-light text-right leading-tight">
                   {job.team}
                </span>
             </div>
             
             {/* Arrow Icon */}
             <div className="w-8 h-8 flex items-center justify-center rounded-full border border-transparent group-hover:border-black/10 group-hover:bg-white transition-all flex-shrink-0">
                <ArrowRight size={16} className="text-black opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
             </div>
        </div>
      </div>

      {/* Mobile Layout: Stacked for better readability on small screens */}
      <div className="lg:hidden flex flex-col gap-2">
        <h3 className="text-lg font-medium text-black leading-tight">
            {job.title}
        </h3>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500 font-light">
            <span className="font-medium text-black">{job.location}</span>
            <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0" />
            <span>{job.team}</span>
        </div>
      </div>
    </a>
  );
};

export default JobRow;