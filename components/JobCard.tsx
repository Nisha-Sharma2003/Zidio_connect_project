import React from 'react';
import { Job } from '../types';
import { LocationIcon } from './icons/LocationIcon';
import { BriefcaseIcon } from './icons/BriefcaseIcon';

interface JobCardProps {
  job: Job;
  isSelected: boolean;
  onSelect: () => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, isSelected, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className={`p-4 rounded-lg cursor-pointer transition-all duration-200 border-2 ${
        isSelected ? 'bg-green-50 border-green-500 shadow-md' : 'bg-white border-transparent hover:border-green-300 hover:shadow-sm'
      }`}
    >
      <h3 className="font-bold text-slate-800">{job.title}</h3>
      <p className="text-sm text-slate-700">{job.company}</p>
      <div className="mt-2 flex items-center space-x-4 text-xs text-slate-600">
        <div className="flex items-center space-x-1">
          <LocationIcon className="w-4 h-4" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center space-x-1">
          <BriefcaseIcon className="w-4 h-4" />
          <span>{job.type}</span>
        </div>
      </div>
    </div>
  );
};