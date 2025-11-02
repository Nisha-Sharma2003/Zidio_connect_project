import React, { useState } from 'react';
import { Job } from '../types';

interface PostJobModalProps {
  onClose: () => void;
  onPostJob: (jobData: Omit<Job, 'id' | 'postedDate' | 'recruiterId'>) => void;
}

type JobFormData = Omit<Job, 'id' | 'postedDate' | 'recruiterId'>;

const initialFormData: JobFormData = {
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    description: '',
    remote: 'On-site',
    deadlineDate: '',
};

export const PostJobModal: React.FC<PostJobModalProps> = ({ onClose, onPostJob }) => {
  const [formData, setFormData] = useState<JobFormData>(initialFormData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPostJob(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-30 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Post a New Job</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800 text-2xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="title">Job Title</label>
                    <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="company">Company Name</label>
                    <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="location">Location</label>
                    <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="type">Job Type</label>
                    <select id="type" name="type" value={formData.type} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500">
                        <option>Full-time</option>
                        <option>Part-time</option>
                        <option>Internship</option>
                        <option>Contract</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="remote">Remote Status</label>
                    <select id="remote" name="remote" value={formData.remote} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500">
                        <option>On-site</option>
                        <option>Remote</option>
                        <option>Hybrid</option>
                    </select>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="deadlineDate">Application Deadline</label>
                    <input type="date" id="deadlineDate" name="deadlineDate" value={formData.deadlineDate} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
                </div>
            </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="description">Job Description</label>
                <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={8} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="Provide a detailed job description, including responsibilities and qualifications."></textarea>
            </div>
            
            <div className="flex justify-end pt-4">
                <button type="button" onClick={onClose} className="mr-4 text-slate-600 hover:text-slate-800 font-medium">Cancel</button>
                <button type="submit" className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-colors">
                    Post Job
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};