import React, { useState, useEffect } from 'react';
import { User, Job, EmailRequestDTO } from '../types';

interface ComposeEmailModalProps {
  onClose: () => void;
  onSendEmail: (emailData: EmailRequestDTO) => void;
  recipient: User;
  jobContext: Job;
}

export const ComposeEmailModal: React.FC<ComposeEmailModalProps> = ({ onClose, onSendEmail, recipient, jobContext }) => {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    // Pre-populate the form when the component mounts
    setSubject(`Regarding your application for ${jobContext.title}`);
    setBody(`Hi ${recipient.userName},\n\nWe'd like to discuss your application for the ${jobContext.title} position at ${jobContext.company}.\n\nBest regards,\nThe Hiring Team`);
  }, [recipient, jobContext]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailData: EmailRequestDTO = {
      to: recipient.userEmail,
      subject,
      body,
    };
    onSendEmail(emailData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Contact Applicant</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800 text-2xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="to">To</label>
            <input
              type="email"
              id="to"
              value={recipient.userEmail}
              disabled
              className="w-full p-2 border border-slate-300 rounded-md bg-slate-100 text-slate-600 shadow-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="body">Body</label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={10}
              className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div className="flex justify-end pt-4 space-x-4">
            <button type="button" onClick={onClose} className="text-slate-600 hover:text-slate-800 font-medium px-4 py-2 rounded-lg">Cancel</button>
            <button type="submit" className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-colors">
              Send Email
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};