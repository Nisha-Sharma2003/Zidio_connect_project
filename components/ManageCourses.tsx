import React from 'react';
import { Course } from '../types';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { ArchiveBoxXMarkIcon } from './icons/ArchiveBoxXMarkIcon';

interface ManageCoursesProps {
  courses: Course[];
  onAddCourse: () => void;
  onDeactivateCourse: (courseId: number) => void;
}

const StatusBadge: React.FC<{ active: boolean }> = ({ active }) => {
    const baseClasses = "text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full";
    const statusClasses = active
        ? "bg-green-100 text-green-800"
        : "bg-slate-100 text-slate-800";
    return <span className={`${baseClasses} ${statusClasses}`}>{active ? 'Active' : 'Inactive'}</span>;
}

export const ManageCourses: React.FC<ManageCoursesProps> = ({ courses, onAddCourse, onDeactivateCourse }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
            <h3 className="text-xl font-bold text-slate-800">Manage Courses</h3>
            <p className="text-sm text-slate-700">Add, view, or deactivate courses on the platform.</p>
        </div>
        <button 
          onClick={onAddCourse}
          className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-2"
        >
          <BookOpenIcon className="w-5 h-5"/>
          <span>Add Course</span>
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-slate-50">
            <tr>
              <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Title</th>
              <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Category</th>
              <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Status</th>
              <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            {courses.map(course => (
              <tr key={course.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="py-3 px-4">{course.courseTitle}</td>
                <td className="py-3 px-4">{course.courseCategory}</td>
                <td className="py-3 px-4"><StatusBadge active={course.active} /></td>
                <td className="py-3 px-4">
                  {course.active && (
                    <button 
                      onClick={() => onDeactivateCourse(course.id)}
                      className="text-red-500 hover:text-red-700 p-1.5 rounded-full hover:bg-red-100"
                      aria-label="Deactivate Course"
                    >
                      <ArchiveBoxXMarkIcon className="w-5 h-5" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};