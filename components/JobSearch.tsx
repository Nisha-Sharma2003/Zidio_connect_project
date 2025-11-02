import React from 'react';
import { Job, Filters } from '../types';
import { JobCard } from './JobCard';
import { OfficeBuildingIcon } from './icons/OfficeBuildingIcon';

interface JobSearchProps {
  jobs: Job[];
  selectedJob: Job | null;
  onSelectJob: (job: Job) => void;
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  locations: string[];
  jobTypes: string[];
  remoteTypes: string[];
}

export const JobSearch: React.FC<JobSearchProps> = ({ jobs, selectedJob, onSelectJob, filters, onFilterChange, locations, jobTypes, remoteTypes }) => {
  const handleFilterChange = (field: keyof Filters, value: string) => {
    onFilterChange({
      ...filters,
      [field]: value,
    });
  };
  
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Find Your Job</h2>
        
        <input
          type="text"
          placeholder="Search by title..."
          className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
          value={filters.searchTerm}
          onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
        />

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <OfficeBuildingIcon className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search by company..."
            className="w-full p-2 pl-10 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
            value={filters.company}
            onChange={(e) => handleFilterChange('company', e.target.value)}
          />
        </div>


        <select
          className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
          value={filters.location}
          onChange={(e) => handleFilterChange('location', e.target.value)}
        >
          <option value="">All Locations</option>
          {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
        </select>
        
        <select
          className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
          value={filters.type}
          onChange={(e) => handleFilterChange('type', e.target.value)}
        >
          <option value="">All Job Types</option>
          {jobTypes.map(type => <option key={type} value={type}>{type}</option>)}
        </select>

        <select
          className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
          value={filters.remote}
          onChange={(e) => handleFilterChange('remote', e.target.value)}
        >
          <option value="">All Remote Options</option>
          {remoteTypes.map(rem => <option key={rem} value={rem}>{rem}</option>)}
        </select>
      </div>

      <div className="mt-6 border-t border-slate-200 pt-4">
        <p className="text-sm text-slate-700 mb-4">{jobs.length} jobs found</p>
        <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2">
            {jobs.length > 0 ? (
                jobs.map(job => (
                    <JobCard key={job.id} job={job} isSelected={selectedJob?.id === job.id} onSelect={() => onSelectJob(job)} />
                ))
            ) : (
                <p className="text-slate-600 text-center py-8">No jobs match your criteria.</p>
            )}
        </div>
      </div>
    </div>
  );
};