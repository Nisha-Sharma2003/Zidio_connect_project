import React, { useState, useMemo } from 'react';
import { User, Job, Course, Application, SubscriptionPlan } from '../types';
import { AnalyticsCard } from './AnalyticsCard';
import { AnalyticsChart } from './AnalyticsChart';
import { UsersIcon } from './icons/UsersIcon';
import { BriefcaseIcon } from './icons/BriefcaseIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { CurrencyDollarIcon } from './icons/CurrencyDollarIcon';
import { ManageCourses } from './ManageCourses';
import { ManagePlans } from './ManagePlans';

interface AdminDashboardProps {
  users: User[];
  jobs: Job[];
  courses: Course[];
  applications: Application[];
  plans: SubscriptionPlan[];
  onAddCourse: () => void;
  onDeactivateCourse: (courseId: number) => void;
  onAddPlan: () => void;
  onDeactivatePlan: (planId: number) => void;
}

type AdminTab = 'analytics' | 'courses' | 'billing';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
    users, jobs, courses, applications, plans, 
    onAddCourse, onDeactivateCourse, onAddPlan, onDeactivatePlan 
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');

  const totalStudents = useMemo(() => users.filter(u => u.role === 'STUDENT').length, [users]);
  const totalRecruiters = useMemo(() => users.filter(u => u.role === 'RECRUITER').length, [users]);
  const totalJobs = useMemo(() => jobs.length, [jobs]);
  const totalCourses = useMemo(() => courses.filter(c => c.active).length, [courses]);

  const jobTypesData = useMemo(() => {
    const counts = jobs.reduce((acc, job) => {
        acc[job.type] = (acc[job.type] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [jobs]);

  const courseCategoryData = useMemo(() => {
    const counts = courses.reduce((acc, course) => {
        acc[course.courseCategory] = (acc[course.courseCategory] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [courses]);


  return (
    <div className="bg-slate-50 p-8 rounded-xl shadow-inner min-h-screen">
      <h2 className="text-3xl font-bold text-slate-900 mb-2">Admin Dashboard</h2>
      <p className="text-slate-700 mb-8">Platform overview and management tools.</p>
      
       <div className="border-b border-slate-200 mb-6">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'analytics' ? 'border-green-500 text-green-600' : 'border-transparent text-slate-600 hover:text-slate-800'
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'courses' ? 'border-green-500 text-green-600' : 'border-transparent text-slate-600 hover:text-slate-800'
            }`}
          >
            Manage Courses
          </button>
           <button
            onClick={() => setActiveTab('billing')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'billing' ? 'border-green-500 text-green-600' : 'border-transparent text-slate-600 hover:text-slate-800'
            }`}
          >
            Manage Plans
          </button>
        </nav>
      </div>

      {activeTab === 'analytics' && (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnalyticsCard title="Total Students" value={totalStudents} description="Registered students" icon={<UsersIcon className="w-6 h-6 text-blue-500"/>} />
                <AnalyticsCard title="Total Recruiters" value={totalRecruiters} description="Registered recruiters" icon={<BriefcaseIcon className="w-6 h-6 text-green-500"/>} />
                <AnalyticsCard title="Active Jobs" value={totalJobs} description="Jobs currently posted" icon={<BriefcaseIcon className="w-6 h-6 text-yellow-500"/>} />
                <AnalyticsCard title="Active Courses" value={totalCourses} description="Courses available for students" icon={<BookOpenIcon className="w-6 h-6 text-purple-500"/>} />
            </div>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AnalyticsChart title="Jobs by Type" data={jobTypesData} />
                <AnalyticsChart title="Courses by Category" data={courseCategoryData} />
            </div>
        </div>
      )}

      {activeTab === 'courses' && (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <ManageCourses 
                courses={courses}
                onAddCourse={onAddCourse}
                onDeactivateCourse={onDeactivateCourse}
            />
        </div>
      )}

      {activeTab === 'billing' && (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <ManagePlans
                plans={plans}
                onAddPlan={onAddPlan}
                onDeactivatePlan={onDeactivatePlan}
            />
        </div>
      )}

    </div>
  );
};