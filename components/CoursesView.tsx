import React from 'react';
import { Course } from '../types';
import { CourseCard } from './CourseCard';
import { BookOpenIcon } from './icons/BookOpenIcon';

interface CoursesViewProps {
  courses: Course[];
}

export const CoursesView: React.FC<CoursesViewProps> = ({ courses }) => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center space-x-4 mb-8">
        <BookOpenIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Explore Our Courses</h1>
          <p className="text-slate-700">Enhance your skills with our curated list of courses.</p>
        </div>
      </div>

      {courses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed border-slate-300 rounded-lg bg-white">
          <BookOpenIcon className="w-16 h-16 mx-auto mb-4 text-slate-300" />
          <h3 className="text-xl font-semibold text-slate-700">No active courses available right now.</h3>
          <p className="text-slate-600 mt-2">Please check back later for new learning opportunities!</p>
        </div>
      )}
    </div>
  );
};