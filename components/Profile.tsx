import React, { useState, useEffect } from 'react';
import { User, ProfileData } from '../types';
import { UserIcon } from './icons/UserIcon';
import { AcademicCapIcon } from './icons/AcademicCapIcon';

interface ProfileProps {
  user: User;
  onUpdateProfile: (user: User) => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, onUpdateProfile }) => {
  const [profileData, setProfileData] = useState<ProfileData>(user.profile || {
    collageName: '',
    universityName: '',
    courseName: '',
    passoutYear: '',
    skils: '',
  });
  
  useEffect(() => {
    setProfileData(user.profile || {
        collageName: '',
        universityName: '',
        courseName: '',
        passoutYear: '',
        skils: '',
    });
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, fileType: 'resume' | 'certificate') => {
    const file = e.target.files?.[0];
    if (file) {
      console.log(`Simulating upload for ${fileType}:`, file.name);
      // In a real app, you would have an async function to call the backend:
      // const formData = new FormData();
      // formData.append('file', file);
      // const endpoint = fileType === 'resume' ? '/api/upload/resume' : '/api/upload/image';
      // const response = await fetch(endpoint, { method: 'POST', body: formData });
      // const uploadedUrl = await response.text();
      
      // For now, we simulate the result
      const mockUrl = `https://res.cloudinary.com/demo/upload/${fileType === 'resume' ? 'resume-mock.pdf' : 'certificate-mock.jpg'}`;
      
      if (fileType === 'resume') {
        setProfileData(prev => ({ ...prev, resumeUrl: mockUrl }));
      } else {
        setProfileData(prev => ({ ...prev, certificateImage: mockUrl }));
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ ...user, profile: profileData });
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg max-w-4xl mx-auto">
      <div className="flex items-center space-x-4 mb-8">
        <UserIcon className="w-12 h-12 text-slate-500" />
        <div>
          <h2 className="text-3xl font-bold text-slate-900">My Profile</h2>
          <p className="text-slate-700">Update your professional information below.</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Info */}
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="userName">Full Name</label>
                <input type="text" id="userName" name="userName" value={user.userName} disabled className="w-full p-2 border border-slate-300 rounded-md bg-slate-100 text-slate-500 shadow-sm" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="userEmail">Email</label>
                <input type="email" id="userEmail" name="userEmail" value={user.userEmail} disabled className="w-full p-2 border border-slate-300 rounded-md bg-slate-100 text-slate-500 shadow-sm" />
            </div>
             {/* Education */}
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="collageName">College Name</label>
                <input type="text" id="collageName" name="collageName" value={profileData.collageName} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="universityName">University Name</label>
                <input type="text" id="universityName" name="universityName" value={profileData.universityName} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="courseName">Course Name</label>
                <input type="text" id="courseName" name="courseName" value={profileData.courseName} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="passoutYear">Passout Year</label>
                <input type="text" id="passoutYear" name="passoutYear" value={profileData.passoutYear} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
            </div>
        </div>

        {/* Skills */}
        <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="skils">Skills (comma-separated)</label>
            <textarea id="skils" name="skils" value={profileData.skils} onChange={handleChange} rows={3} className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="e.g. Java, React, SQL, Project Management"></textarea>
        </div>
        
        {/* File Uploads */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Resume</label>
              <div className="mt-1 flex items-center space-x-4">
                  <input type="file" id="resume" name="resume" onChange={(e) => handleFileUpload(e, 'resume')} className="hidden" accept=".pdf,.doc,.docx"/>
                  <label htmlFor="resume" className="cursor-pointer bg-white py-2 px-4 border border-slate-300 rounded-md shadow-sm text-sm leading-4 font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                      Upload File
                  </label>
                  {profileData.resumeUrl && <a href={profileData.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-green-600 hover:underline">View Current Resume</a>}
              </div>
          </div>
           <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Certificate Image</label>
              <div className="mt-1 flex items-center space-x-4">
                  <input type="file" id="certificate" name="certificate" onChange={(e) => handleFileUpload(e, 'certificate')} className="hidden" accept="image/*" />
                  <label htmlFor="certificate" className="cursor-pointer bg-white py-2 px-4 border border-slate-300 rounded-md shadow-sm text-sm leading-4 font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 flex items-center space-x-2">
                      <AcademicCapIcon className="w-5 h-5 text-slate-500"/>
                      <span>Upload Image</span>
                  </label>
                  {profileData.certificateImage && <a href={profileData.certificateImage} target="_blank" rel="noopener noreferrer" className="text-sm text-green-600 hover:underline">View Certificate</a>}
              </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-6 flex justify-end items-center">
            <button type="submit" className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-colors">
                Save Changes
            </button>
        </div>
      </form>
    </div>
  );
};