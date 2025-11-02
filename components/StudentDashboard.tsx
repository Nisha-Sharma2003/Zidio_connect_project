import React, { useState } from 'react';
import { User, Application, Job, Course } from '../types';
import { MyApplications } from './MyApplications';
import { MyCourses } from './MyCourses';
import { DocumentTextIcon } from './icons/DocumentTextIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';

interface StudentDashboardProps {
  user: User;
  applications: Application[];
  jobs: Job[];
  courses: Course[];
  onGenerateCertificate: (course: Course) => void;
}

type DashboardTab = 'applications' | 'courses';

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, applications, jobs, courses, onGenerateCertificate }) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('applications');

  const completedCourses = courses.filter(course => user.completedCourseIds?.includes(course.id));

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg max-w-5xl mx-auto">
      <div className="flex items-center space-x-4 mb-8">
        <DocumentTextIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h2 className="text-3xl font-bold text-slate-900">My Dashboard</h2>
          <p className="text-slate-700">Track your applications and educational progress.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 mb-6">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('applications')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
              activeTab === 'applications'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <DocumentTextIcon className="w-5 h-5" />
            <span>My Applications</span>
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
              activeTab === 'courses'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <BookOpenIcon className="w-5 h-5" />
            <span>My Courses</span>
          </button>
        </nav>
      </div>
      
      {/* Content */}
      <div>
        {activeTab === 'applications' && (
          <MyApplications user={user} applications={applications} jobs={jobs} />
        )}
        {activeTab === 'courses' && (
          <MyCourses 
            courses={completedCourses}
            onGenerateCertificate={onGenerateCertificate}
          />
        )}
      </div>
    </div>
  );
};