import React from 'react';
import { Course } from '../types';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { TrophyIcon } from './icons/TrophyIcon';

interface MyCoursesProps {
  courses: Course[];
  onGenerateCertificate: (course: Course) => void;
}

export const MyCourses: React.FC<MyCoursesProps> = ({ courses, onGenerateCertificate }) => {
  return (
    <div>
      {courses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map(course => (
            <div key={course.id} className="p-4 border border-slate-200 rounded-lg bg-slate-50 flex flex-col justify-between">
              <div>
                <span className="inline-block bg-slate-200 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-full mb-2">
                    {course.courseCategory}
                </span>
                <h3 className="font-bold text-lg text-slate-900">{course.courseTitle}</h3>
                <p className="text-sm text-slate-700 line-clamp-3 mt-1">{course.courseDescription}</p>
              </div>
              <div className="mt-4">
                <button 
                  onClick={() => onGenerateCertificate(course)}
                  className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <TrophyIcon className="w-5 h-5" />
                  <span>Generate Certificate</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed border-slate-300 rounded-lg">
          <BookOpenIcon className="w-16 h-16 mx-auto mb-4 text-slate-300" />
          <h3 className="text-xl font-semibold text-slate-700">You haven't completed any courses yet.</h3>
          <p className="text-slate-600 mt-2">Visit the Courses section to start learning!</p>
        </div>
      )}
    </div>
  );
};