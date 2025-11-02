import React from 'react';
import { User, Application, Job } from '../types';
import { DocumentTextIcon } from './icons/DocumentTextIcon';

interface MyApplicationsProps {
  user: User;
  applications: Application[];
  jobs: Job[];
}

const StatusBadge: React.FC<{ status: Application['status'] }> = ({ status }) => {
    const baseClasses = "text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full";
    const statusClasses = {
        Pending: "bg-yellow-100 text-yellow-800",
        Shortlisted: "bg-green-100 text-green-800",
        Rejected: "bg-red-100 text-red-800",
        Interview: "bg-blue-100 text-blue-800"
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
}

export const MyApplications: React.FC<MyApplicationsProps> = ({ user, applications, jobs }) => {
  
  const getJobDetails = (jobId: number) => {
    return jobs.find(job => job.id === jobId);
  }

  return (
    <div>
      {applications.length > 0 ? (
        <div className="space-y-4">
          {applications.map(app => {
            const job = getJobDetails(app.jobId);
            if (!job) return null;

            return (
              <div key={app.id} className="p-4 border border-slate-200 rounded-lg bg-slate-50 flex flex-col sm:flex-row justify-between sm:items-center">
                <div className="mb-2 sm:mb-0">
                  <h3 className="font-bold text-lg text-slate-900">{job.title}</h3>
                  <p className="text-sm text-slate-700">{job.company} - {job.location}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-slate-700">Applied: {app.appliedDate}</span>
                  <StatusBadge status={app.status} />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed border-slate-300 rounded-lg">
          <DocumentTextIcon className="w-16 h-16 mx-auto mb-4 text-slate-300" />
          <h3 className="text-xl font-semibold text-slate-700">You haven't applied for any jobs yet.</h3>
          <p className="text-slate-600 mt-2">Start exploring and find your next opportunity!</p>
        </div>
      )}
    </div>
  );
};