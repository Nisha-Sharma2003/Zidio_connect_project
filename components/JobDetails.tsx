import React from 'react';
import { Job, User } from '../types';
import { LocationIcon } from './icons/LocationIcon';
import { BriefcaseIcon } from './icons/BriefcaseIcon';
import { ClockIcon } from './icons/ClockIcon';
import { GlobeAltIcon } from './icons/GlobeAltIcon';

interface JobDetailsProps {
  job: Job | null;
  currentUser: User | null;
  onApplyNow: () => void; // Triggered when logged out user clicks apply
  onApply: (job: Job) => void; // Triggered when logged in user applies
}

export const JobDetails: React.FC<JobDetailsProps> = ({ job, currentUser, onApplyNow, onApply }) => {
  if (!job) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-lg h-full flex items-center justify-center text-slate-500">
        <div className="text-center">
            <BriefcaseIcon className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <h2 className="text-xl font-semibold">Select a job to see details</h2>
            <p>Your future career is just a click away!</p>
        </div>
      </div>
    );
  }
  
  const hasApplied = currentUser?.appliedJobIds?.includes(job.id);

  const handleApplyClick = () => {
    if (currentUser) {
      if (!hasApplied) {
        onApply(job);
      }
    } else {
      onApplyNow();
    }
  }

  const formattedDeadline = new Date(job.deadlineDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{job.title}</h2>
          <p className="text-lg text-slate-700">{job.company}</p>
        </div>
        <button 
          onClick={handleApplyClick}
          disabled={hasApplied}
          className={`font-bold py-2 px-6 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ${
            hasApplied
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
              : 'bg-green-500 text-white hover:bg-green-600'
          }`}
        >
          {hasApplied ? 'Applied' : 'Apply Now'}
        </button>
      </div>
      
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-700 border-b border-slate-200 pb-6">
        <div className="flex items-center space-x-2">
          <LocationIcon className="w-5 h-5 text-slate-400" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center space-x-2">
          <BriefcaseIcon className="w-5 h-5 text-slate-400" />
          <span>{job.type}</span>
        </div>
        <div className="flex items-center space-x-2">
          <GlobeAltIcon className="w-5 h-5 text-slate-400" />
          <span>{job.remote}</span>
        </div>
        <div className="flex items-center space-x-2">
          <ClockIcon className="w-5 h-5 text-slate-400" />
          <span>Apply by {formattedDeadline}</span>
        </div>
      </div>

      <div className="mt-6 space-y-6 text-slate-700">
        <div>
          <h3 className="text-lg font-semibold mb-2 text-slate-800">Job Description</h3>
          <p className="leading-relaxed whitespace-pre-wrap">{job.description}</p>
        </div>
      </div>
    </div>
  );
};