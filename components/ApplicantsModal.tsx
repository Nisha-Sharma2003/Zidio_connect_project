import React from 'react';
import { Job, User, Application } from '../types';
import { UsersIcon } from './icons/UsersIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { EnvelopeIcon } from './icons/EnvelopeIcon';

interface ApplicantsModalProps {
  job: Job;
  applicants: User[];
  onClose: () => void;
  onUpdateStatus: (applicationId: number, status: Application['status']) => void;
  onContactApplicant: (applicant: User) => void;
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


export const ApplicantsModal: React.FC<ApplicantsModalProps> = ({ job, applicants, onClose, onUpdateStatus, onContactApplicant }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-30 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Applicants for {job.title}</h2>
            <p className="text-slate-700">{applicants.length} application(s) received.</p>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800 text-2xl">&times;</button>
        </div>
        
        <div className="flex-grow overflow-y-auto pr-2">
            {applicants.length > 0 ? (
                <div className="space-y-4">
                    {applicants.map(applicant => (
                        <div key={applicant.id} className="p-4 border border-slate-200 rounded-lg bg-slate-50">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-lg text-slate-900">{applicant.userName}</h3>
                                    <p className="text-sm text-slate-700">{applicant.profile?.courseName} at {applicant.profile?.collageName}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <StatusBadge status={applicant.applicationStatus!} />
                                    <button 
                                        onClick={() => onContactApplicant(applicant)}
                                        className="p-1.5 rounded-full text-blue-600 bg-blue-100 hover:bg-blue-200"
                                        aria-label="Contact Applicant"
                                    >
                                        <EnvelopeIcon className="w-5 h-5"/>
                                    </button>
                                    {applicant.applicationStatus === 'Pending' && applicant.applicationId && (
                                        <>
                                            <button 
                                                onClick={() => onUpdateStatus(applicant.applicationId!, 'Shortlisted')}
                                                className="p-1.5 rounded-full text-green-600 bg-green-100 hover:bg-green-200"
                                                aria-label="Shortlist Applicant"
                                            >
                                                <CheckCircleIcon className="w-5 h-5"/>
                                            </button>
                                            <button 
                                                onClick={() => onUpdateStatus(applicant.applicationId!, 'Rejected')}
                                                className="p-1.5 rounded-full text-red-600 bg-red-100 hover:bg-red-200"
                                                aria-label="Reject Applicant"
                                            >
                                                <XCircleIcon className="w-5 h-5"/>
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                            <p className="text-sm text-slate-700 mt-2">
                                <span className="font-medium">Skills:</span> {applicant.profile?.skils || 'Not specified'}
                            </p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <UsersIcon className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                    <h3 className="text-xl font-semibold text-slate-700">No applicants yet.</h3>
                    <p className="text-slate-600 mt-2">Check back later to see who has applied.</p>
                </div>
            )}
        </div>

      </div>
    </div>
  );
};