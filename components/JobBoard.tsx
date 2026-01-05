import React, { useState, useMemo, useEffect } from 'react';
import { JOBS as MOCK_JOBS } from '../constants';
import { Job } from '../types';
import JobRow from './JobRow';
import { Search, Check, X, Filter, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GEM_SLUGS = ['lumalabs-ai', 'lumalabs', 'luma-ai', 'luma']; 

// Mapping to group specific Gem departments (which are often teams) into high-level Departments
const TEAM_TO_PARENT_MAP: Record<string, string> = {
  // Research
  'Capabilities Research': 'Research',
  'Data Infrastructure': 'Research',
  'Foundation Models': 'Research',
  'Post Training': 'Research',
  'Systems Research & Engineering': 'Research',
  'Research': 'Research',
  'Core Models': 'Research',
  '3D Vision': 'Research',
  'Optimization': 'Research',

  // Applied Research
  'Applied Research & Engineering': 'Applied Research',
  'Evaluations': 'Applied Research',
  'Production MLOps': 'Applied Research',
  'Applied Research': 'Applied Research',

  // Product & Engineering
  'Ads': 'Product',
  'Design': 'Product',
  'Infra Reliability': 'Product',
  'Backend Platforms': 'Product',
  'Frontend & UI': 'Product',
  'Mobile': 'Product',
  'Quality': 'Product',
  'Product Management': 'Product',
  'Engineering': 'Product',
  'Product': 'Product',
  'Growth': 'Product',
  'Product Engineering': 'Product',
  'Rendering': 'Product',
  'Compute': 'Product',
  'User Experience': 'Product',
  'Creative': 'Product',

  // GTM
  'Community': 'GTM',
  'Marketing & Growth': 'GTM',
  'Sales': 'GTM',
  'Marketing': 'GTM',
  'GTM': 'GTM',

  // Business Operations
  'Finance': 'Business Operations',
  'Legal': 'Business Operations',
  'Operations': 'Business Operations',
  'Recruiting & People': 'Business Operations',
  'Business Operations': 'Business Operations',

  // Talent
  'Talent Community': 'Talent Community'
};

// Security Helper: Validate URL protocol to prevent javascript: URI attacks
const isValidUrl = (string: string) => {
    try {
        const url = new URL(string);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
        return false;
    }
};

// Security Helper: Strip HTML tags to prevent stored XSS from API text fields
const stripHtml = (html: string) => {
    if (!html) return '';
    return html.replace(/<[^>]*>?/gm, '');
};

// --- ANIMATED TICKER COMPONENTS ---

const TickerDigit: React.FC<{ digit: string; id: string }> = ({ digit, id }) => {
  const numeric = parseInt(digit);
  const isNumber = !isNaN(numeric);
  
  return (
    <motion.div
      layout
      initial={{ width: 0, opacity: 0, scale: 0.8, marginLeft: 0, marginRight: 0 }}
      animate={{ width: "auto", opacity: 1, scale: 1, marginLeft: 1, marginRight: 1 }}
      exit={{ width: 0, opacity: 0, scale: 0.8, marginLeft: 0, marginRight: 0 }}
      transition={{ 
        layout: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
        width: { type: "spring", stiffness: 300, damping: 30 }
      }}
      className="relative overflow-hidden"
    >
        <div className="relative h-9 w-6 md:h-10 md:w-7 bg-[#1c1c1c] rounded-[4px] overflow-hidden text-center shadow-sm border border-white/5">
        {/* Split Line for mechanical board look */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black/40 z-20" />
        
        {isNumber ? (
            <motion.div
            initial={false}
            animate={{ y: `-${numeric * 10}%` }}
            transition={{ type: "spring", stiffness: 45, damping: 14, mass: 1 }}
            className="absolute left-0 top-0 w-full h-[1000%] flex flex-col"
            >
            {/* Numbers 0-9 */}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <div key={n} className="h-[10%] flex items-center justify-center text-white font-mono text-lg md:text-xl font-medium z-10">
                {n}
                </div>
            ))}
            </motion.div>
        ) : (
            <span className="absolute inset-0 flex items-center justify-center text-white font-mono text-lg md:text-xl font-medium opacity-50">{digit}</span>
        )}
        
        {/* Inner shadow for depth */}
        <div className="absolute inset-0 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] pointer-events-none z-30" />
        </div>
    </motion.div>
  );
};

const JobCounter: React.FC<{ count: number }> = ({ count }) => {
  const digits = count.toString().split('');
  
  return (
    <div className="flex items-center">
        <AnimatePresence mode='popLayout' initial={false}>
            {digits.map((d, i) => {
                // Calculate power of 10 position (0 for ones, 1 for tens, etc.)
                // This ensures that '5' in '35' (pos 0) matches '7' in '7' (pos 0) when transitioning 35 -> 7
                const powerOfTen = digits.length - 1 - i;
                return (
                    <TickerDigit key={`digit-${powerOfTen}`} id={`digit-${powerOfTen}`} digit={d} />
                );
            })}
        </AnimatePresence>
    </div>
  );
};

// --- FILTER COMPONENTS ---

interface FilterCheckboxProps { 
  label: string; 
  isSelected: boolean; 
  onClick: () => void;
  count?: number;
}

const FilterCheckbox: React.FC<FilterCheckboxProps> = ({ 
  label, 
  isSelected, 
  onClick,
  count
}) => (
  <button 
    onClick={onClick}
    className="group flex items-center gap-3 w-full text-left py-1 cursor-pointer select-none"
  >
    <div className={`w-4 h-4 flex-shrink-0 rounded-[3px] border transition-all duration-200 flex items-center justify-center ${
      isSelected 
        ? 'bg-black border-black' 
        : 'bg-white border-gray-400 group-hover:border-black'
    }`}>
      {isSelected && <Check size={10} className="text-white" strokeWidth={3.5} />}
    </div>
    <span className={`text-sm tracking-tight transition-colors ${
      isSelected ? 'text-black font-medium' : 'text-gray-700 group-hover:text-black'
    }`}>
      {label}
    </span>
    {count !== undefined && (
      <span className="ml-auto text-[10px] text-gray-400 font-mono">
        {count}
      </span>
    )}
  </button>
);

// Extracted Filter Panel Component for reuse in Sidebar (Desktop) and Modal (Mobile)
interface FilterPanelProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  
  selectedDepts: string[];
  toggleDept: (dept: string) => void;
  clearDepts: () => void;
  
  selectedTeams: string[];
  toggleTeam: (team: string) => void;
  clearTeams: () => void;
  
  selectedLocations: string[];
  toggleLocation: (loc: string) => void;
  clearLocations: () => void;

  departments: string[];
  teams: string[];
  locations: string[];
  
  hasActiveFilters: boolean;
  clearAllFilters: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  searchTerm, setSearchTerm,
  selectedDepts, toggleDept, clearDepts,
  selectedTeams, toggleTeam, clearTeams,
  selectedLocations, toggleLocation, clearLocations,
  departments, teams, locations,
  hasActiveFilters, clearAllFilters
}) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-700">
      {/* Search Section */}
      <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Search</label>
            {hasActiveFilters && (
              <button 
                onClick={clearAllFilters}
                className="text-xs font-medium text-black hover:text-gray-600 transition-colors flex items-center gap-1 border-b border-black/20 pb-0.5 hover:border-black"
              >
                Clear Filters
              </button>
            )}
          </div>
          <div className="relative border-b border-gray-400 transition-colors focus-within:border-black">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text"
              placeholder="Search by role, keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent pl-7 pr-0 py-2.5 outline-none text-sm placeholder:text-gray-400 text-black font-medium"
            />
          </div>
      </div>

      {/* Location Group */}
      <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Location</h3>
          <div className="space-y-0.5">
            <FilterCheckbox 
              label="Any Location" 
              isSelected={selectedLocations.length === 0} 
              onClick={clearLocations}
            />
            {locations.map(loc => (
              <FilterCheckbox 
                key={loc}
                label={loc}
                isSelected={selectedLocations.includes(loc)}
                onClick={() => toggleLocation(loc)}
              />
            ))}
          </div>
      </div>

      {/* Department Group */}
      <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Department</h3>
          <div className="space-y-0.5">
            <FilterCheckbox 
              label="Any Department" 
              isSelected={selectedDepts.length === 0} 
              onClick={clearDepts}
            />
            {departments.map(dept => (
              <FilterCheckbox 
                key={dept}
                label={dept}
                isSelected={selectedDepts.includes(dept)}
                onClick={() => toggleDept(dept)}
              />
            ))}
          </div>
      </div>

      {/* Team Group - Only show if valid teams exist */}
      {teams.length > 0 && (
          <div className="space-y-3 animate-in fade-in slide-in-from-left-2 duration-300">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Team</h3>
            <div className="space-y-0.5 pr-2">
              <FilterCheckbox 
                label="Any Team" 
                isSelected={selectedTeams.length === 0} 
                onClick={clearTeams}
              />
              {teams.map(team => (
                <FilterCheckbox 
                  key={team}
                  label={team}
                  isSelected={selectedTeams.includes(team)}
                  onClick={() => toggleTeam(team)}
                />
              ))}
            </div>
          </div>
      )}
    </div>
  );
};

const JobBoard: React.FC = () => {
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [generalAppJob, setGeneralAppJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  // Filter States (Multi-select)
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepts, setSelectedDepts] = useState<string[]>([]);
  const [selectedTeams, setSelectedTeams] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);

  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true);
      let success = false;

      for (const slug of GEM_SLUGS) {
        try {
          const response = await fetch(`https://api.gem.com/job_board/v0/${slug}/job_posts/`);
          if (response.ok) {
            const data = await response.json();
            
            // SECURITY: Explicitly map only needed fields to prevent data leakage.
            const mappedJobs: Job[] = data.map((item: any) => {
                const rawTeam = stripHtml(item.departments?.[0]?.name || 'General');
                const parentDept = TEAM_TO_PARENT_MAP[rawTeam] || rawTeam;
                
                // Process all office locations
                const officeNames = item.offices?.map((o: any) => stripHtml(o.name)) || [];
                const locationStr = officeNames.length > 0 ? officeNames.join(' • ') : 'Remote';

                // SECURITY: Validate URL protocol
                const safeUrl = item.absolute_url || item.job_post_url;
                const validatedUrl = isValidUrl(safeUrl) ? safeUrl : '#';

                return {
                    id: item.id || Math.random().toString(36).substr(2, 9),
                    title: stripHtml(item.title),
                    department: parentDept,
                    team: rawTeam, 
                    location: locationStr,
                    type: 'Full-time',
                    url: validatedUrl
                };
            });

            // Filter out Talent Community jobs from the main list and store one for the bottom section
            const regularJobs = mappedJobs.filter(job => job.department !== 'Talent Community' && job.title !== 'General Application');
            const talentJob = mappedJobs.find(job => job.department === 'Talent Community' || job.title === 'General Application');

            setAllJobs(regularJobs);
            setGeneralAppJob(talentJob || null);
            success = true;
            break; 
          }
        } catch (err) {
          continue;
        }
      }

      if (!success) {
        setAllJobs(MOCK_JOBS); 
      }
      setIsLoading(false);
    };
    fetchJobs();
  }, []);

  // -- Derived Data & Helpers --

  // 1. Available Departments (sorted Alphabetically)
  const departments = useMemo(() => {
    const depts = new Set(allJobs.map(j => j.department).filter((d): d is string => !!d));
    return Array.from(depts).sort((a: string, b: string) => a.localeCompare(b));
  }, [allJobs]);

  // 2. Available Locations (Split combined strings for the filter list)
  const locations = useMemo(() => {
    const locs = new Set<string>();
    allJobs.forEach(job => {
        if (job.location) {
            // Split "San Francisco • London" into individual filters
            const parts = job.location.split(' • ');
            parts.forEach(p => locs.add(p.trim()));
        }
    });
    return Array.from(locs).sort((a: string, b: string) => a.localeCompare(b));
  }, [allJobs]);

  // 3. Available Teams (Dynamic: filtered by selected Departments)
  const teams = useMemo(() => {
    // If no dept selected (empty array = All), show all teams. 
    // If depts selected, show only teams in those depts.
    const jobsToConsider = selectedDepts.length === 0 
      ? allJobs 
      : allJobs.filter(j => selectedDepts.includes(j.department));
      
    const t = new Set(jobsToConsider.map(j => j.team).filter(Boolean));
    return Array.from(t).sort();
  }, [allJobs, selectedDepts]);

  // 4. Filter Logic
  const filteredJobs = useMemo(() => {
    return allJobs.filter(job => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = job.title.toLowerCase().includes(searchLower) || 
                            job.team.toLowerCase().includes(searchLower) ||
                            job.location.toLowerCase().includes(searchLower) ||
                            job.department.toLowerCase().includes(searchLower);
      
      const matchesDept = selectedDepts.length === 0 || selectedDepts.includes(job.department);
      
      // Strict team matching
      const matchesTeam = selectedTeams.length === 0 || selectedTeams.includes(job.team);
      
      // Location matching (Inclusive Check)
      // Check if any of the selected locations are present in the job's location string
      const matchesLocation = selectedLocations.length === 0 || selectedLocations.some(sl => job.location.includes(sl));

      return matchesSearch && matchesDept && matchesTeam && matchesLocation;
    });
  }, [searchTerm, selectedDepts, selectedTeams, selectedLocations, allJobs]);

  // 5. Grouping for Display
  const groupedJobs = useMemo(() => {
    const groups: Record<string, Job[]> = {};
    filteredJobs.forEach(job => {
      if (!groups[job.department]) groups[job.department] = [];
      groups[job.department].push(job);
    });
    return groups;
  }, [filteredJobs]);

  // Sorted purely alphabetically by key (Department Name)
  const sortedGroupKeys = Object.keys(groupedJobs).sort((a, b) => a.localeCompare(b));

  // -- Handlers --

  const toggleDept = (dept: string) => {
    setSelectedDepts(prev => {
      if (prev.includes(dept)) {
        return prev.filter(d => d !== dept);
      } else {
        return [...prev, dept];
      }
    });
  };

  const toggleTeam = (team: string) => {
    setSelectedTeams(prev => {
      if (prev.includes(team)) {
        return prev.filter(t => t !== team);
      } else {
        return [...prev, team];
      }
    });
  };

  const toggleLocation = (loc: string) => {
    setSelectedLocations(prev => {
      if (prev.includes(loc)) {
        return prev.filter(l => l !== loc);
      } else {
        return [...prev, loc];
      }
    });
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedDepts([]);
    setSelectedTeams([]);
    setSelectedLocations([]);
  };

  const hasActiveFilters = !!searchTerm || selectedDepts.length > 0 || selectedTeams.length > 0 || selectedLocations.length > 0;

  // Toggle Body Scroll when mobile modal is open
  useEffect(() => {
    if (isMobileFiltersOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileFiltersOpen]);

  return (
    <section id="job-board" className="py-24 px-6 bg-[#F3F3F3] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
            <h2 className="font-sans font-semibold tracking-tighter text-3xl md:text-5xl mb-6 text-black">Open Roles</h2>
            <p className="text-gray-500 text-lg font-normal max-w-2xl">
              We are looking for exceptional people to help us build the future of multimodal intelligence.
            </p>

            {/* LIVE JOB TRACKER (Redesigned) */}
            <div className="mt-10 flex flex-wrap items-center gap-4 md:gap-6 animate-in fade-in slide-in-from-bottom-3 duration-700">
                 {/* Live Indicator */}
                 <div className="flex items-center gap-2 pl-1">
                     <div className="relative flex h-2 w-2">
                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3300] opacity-75"></span>
                       <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF3300]"></span>
                     </div>
                     <span className="text-[11px] font-bold tracking-widest text-[#FF3300] uppercase">Live</span>
                 </div>

                 {/* Vertical Separator */}
                 <div className="h-4 w-px bg-gray-300"></div>

                 {/* Counter */}
                 <div className="flex items-center gap-3">
                    <JobCounter count={filteredJobs.length} />
                    <span className="text-xs font-bold tracking-widest text-gray-500 uppercase mt-0.5">Open Roles</span>
                 </div>
            </div>
        </div>

        {/* Mobile Filter Button (Visible only on < lg) */}
        <div className="lg:hidden sticky top-20 z-30 mb-8">
            <button 
                onClick={() => setIsMobileFiltersOpen(true)}
                className="w-full bg-black/90 backdrop-blur-md text-white py-3 px-6 rounded-lg font-medium shadow-lg flex items-center justify-center gap-2"
            >
                <Filter size={16} />
                Filter Roles ({filteredJobs.length})
            </button>
        </div>

        {/* Mobile Filter Modal */}
        {isMobileFiltersOpen && (
            <div className="fixed inset-0 z-[60] bg-[#F3F3F3] overflow-y-auto">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-[#F3F3F3] sticky top-0 z-10">
                    <h2 className="font-sans font-bold text-xl">Filters</h2>
                    <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 -mr-2 text-black">
                        <X size={24} />
                    </button>
                </div>
                <div className="p-6 pb-24">
                    <FilterPanel 
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        
                        selectedDepts={selectedDepts}
                        toggleDept={toggleDept}
                        clearDepts={() => setSelectedDepts([])}
                        
                        selectedTeams={selectedTeams}
                        toggleTeam={toggleTeam}
                        clearTeams={() => setSelectedTeams([])}
                        
                        selectedLocations={selectedLocations}
                        toggleLocation={toggleLocation}
                        clearLocations={() => setSelectedLocations([])}
                        
                        departments={departments}
                        teams={teams}
                        locations={locations}
                        
                        hasActiveFilters={hasActiveFilters}
                        clearAllFilters={clearAllFilters}
                    />
                    <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#F3F3F3] via-[#F3F3F3] to-transparent">
                        <button 
                            onClick={() => setIsMobileFiltersOpen(false)}
                            className="w-full bg-black text-white py-4 rounded-lg font-bold text-lg shadow-xl"
                        >
                            Show {filteredJobs.length} Roles
                        </button>
                    </div>
                </div>
            </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 relative items-start">
          
          {/* SIDEBAR FILTERS (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28 max-h-[calc(100vh-8rem)] overflow-y-auto hide-scrollbar pb-10">
             <FilterPanel 
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                
                selectedDepts={selectedDepts}
                toggleDept={toggleDept}
                clearDepts={() => setSelectedDepts([])}
                
                selectedTeams={selectedTeams}
                toggleTeam={toggleTeam}
                clearTeams={() => setSelectedTeams([])}
                
                selectedLocations={selectedLocations}
                toggleLocation={toggleLocation}
                clearLocations={() => setSelectedLocations([])}
                
                departments={departments}
                teams={teams}
                locations={locations}
                
                hasActiveFilters={hasActiveFilters}
                clearAllFilters={clearAllFilters}
            />
          </div>

          {/* MAIN JOB LIST */}
          <div className="lg:col-span-9 min-h-[500px]">
            {isLoading ? (
              <div className="space-y-8">
                  {[1, 2, 3].map((group) => (
                      <div key={group} className="space-y-4">
                          {/* Department header skeleton */}
                          <div className="flex items-end justify-between border-b border-gray-200 pb-4">
                            <div className="h-7 w-32 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-shimmer bg-[length:200%_100%]"></div>
                            <div className="h-4 w-20 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-shimmer bg-[length:200%_100%]"></div>
                          </div>
                          {/* Job row skeletons */}
                          {[1, 2, 3].map((row) => (
                            <div key={row} className="py-4 border-b border-gray-100 flex justify-between items-center" style={{ animationDelay: `${row * 0.1}s` }}>
                              <div className="space-y-2 flex-1">
                                <div className="h-5 w-2/3 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-shimmer bg-[length:200%_100%]"></div>
                                <div className="h-4 w-1/3 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 rounded animate-shimmer bg-[length:200%_100%]"></div>
                              </div>
                              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer bg-[length:200%_100%]"></div>
                            </div>
                          ))}
                      </div>
                  ))}
              </div>
            ) : Object.keys(groupedJobs).length === 0 ? (
              <div className="py-20 border-t border-gray-200">
                  <p className="text-xl text-gray-400 font-normal mb-4">No roles found matching your criteria.</p>
                  <button 
                      onClick={clearAllFilters}
                      className="text-black border-b border-black pb-0.5 hover:opacity-60 transition-opacity font-medium"
                  >
                      Clear all filters
                  </button>
              </div>
            ) : (
              sortedGroupKeys.map((dept) => {
                const jobs = groupedJobs[dept];
                return (
                <div key={dept} className="mb-20 last:mb-0 animate-in fade-in slide-in-from-bottom-8 duration-700">
                  <div className="flex items-end justify-between border-b border-gray-300 pb-4 mb-6 sticky top-0 lg:top-auto bg-[#F3F3F3] z-10 pt-4">
                    <h3 className="text-2xl font-semibold tracking-tight text-black">
                        {dept}
                    </h3>
                    <span className="text-xs font-mono text-gray-500 mb-1">
                        {(jobs as Job[]).length} OPEN ROLES
                    </span>
                  </div>
                  
                  <div className="flex flex-col">
                    {(jobs as Job[]).map((job, jobIndex) => (
                      <JobRow key={job.id} job={job} index={jobIndex} />
                    ))}
                  </div>
                </div>
              )})
            )}
          </div>

        </div>

        {/* General Application Section */}
        <div className="mt-32 pt-16 border-t border-black/5">
            <div className="flex flex-col items-center text-center space-y-6 max-w-2xl mx-auto">
                <h3 className="text-2xl font-medium text-black tracking-tight">
                    Don't see a role that fits?
                </h3>
                <p className="text-gray-500 leading-relaxed max-w-md mx-auto">
                    We'd still love to hear from you. Send us your resume and we'll keep you in mind for future opportunities.
                </p>
                <a 
                    href={generalAppJob?.url || "https://jobs.gem.com/lumalabs-ai"} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-3 bg-white border border-gray-200 rounded-full text-sm font-semibold text-black hover:border-black transition-all hover:bg-black/5"
                >
                    Apply to Talent Community
                    <ArrowRight size={14} />
                </a>
            </div>
        </div>

      </div>
    </section>
  );
};

export default JobBoard;