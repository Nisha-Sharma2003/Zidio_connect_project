import React from 'react';
import { Job, User } from '../types';
import { BriefcaseIcon } from './icons/BriefcaseIcon';
import { UsersIcon } from './icons/UsersIcon';

interface RecruiterDashboardProps {
  user: User;
  jobs: Job[];
  onPostJob: () => void;
  onViewApplicants: (job: Job) => void;
}

export const RecruiterDashboard: React.FC<RecruiterDashboardProps> = ({ user, jobs, onPostJob, onViewApplicants }) => {
  const recruiterJobs = jobs.filter(job => job.recruiterId === user.id);

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg max-w-5xl mx-auto">
        <div className="flex justify-between items-start mb-8">
            <div>
                <h2 className="text-3xl font-bold text-slate-900">Recruiter Dashboard</h2>
                <p className="text-slate-700">Manage your job postings and view applicants.</p>
            </div>
            <button 
                onClick={onPostJob}
                className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-2"
            >
                <BriefcaseIcon className="w-5 h-5" />
                <span>Post a Job</span>
            </button>
        </div>

        <div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Your Job Postings</h3>
            {recruiterJobs.length > 0 ? (
                <div className="space-y-4">
                    {recruiterJobs.map(job => (
                        <div key={job.id} className="p-4 border border-slate-200 rounded-lg bg-slate-50 flex flex-col sm:flex-row justify-between sm:items-center">
                            <div className="mb-2 sm:mb-0">
                                <h4 className="font-bold text-lg text-slate-900">{job.title}</h4>
                                <p className="text-sm text-slate-700">{job.company} - {job.location}</p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <span className="text-sm text-slate-700">Posted: {job.postedDate}</span>
                                <button 
                                    onClick={() => onViewApplicants(job)}
                                    className="bg-blue-500 text-white font-bold text-sm py-1.5 px-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
                                >
                                    <UsersIcon className="w-4 h-4"/>
                                    <span>View Applicants</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 border-2 border-dashed border-slate-300 rounded-lg">
                    <BriefcaseIcon className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                    <h3 className="text-xl font-semibold text-slate-700">You haven't posted any jobs yet.</h3>
                    <p className="text-slate-600 mt-2">Click "Post a Job" to get started.</p>
                </div>
            )}
        </div>
    </div>
  );
};