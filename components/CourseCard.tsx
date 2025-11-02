import React from 'react';
import { Course } from '../types';
import { BookOpenIcon } from './icons/BookOpenIcon';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
      <div className="flex-grow">
        <div className="flex items-center mb-4">
          <div className="bg-green-100 p-3 rounded-lg mr-4">
            <BookOpenIcon className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <span className="inline-block bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-full">
              {course.courseCategory}
            </span>
          </div>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">{course.courseTitle}</h3>
        <p className="text-slate-700 text-sm leading-relaxed">{course.courseDescription}</p>
      </div>
      <div className="mt-6 pt-4 border-t border-slate-200">
        <button className="w-full bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">
            View Details
        </button>
      </div>
    </div>
  );
};