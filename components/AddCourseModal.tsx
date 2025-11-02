import React, { useState } from 'react';
import { Course } from '../types';

interface AddCourseModalProps {
  onClose: () => void;
  onAddCourse: (courseData: Omit<Course, 'id' | 'adminId' | 'createdAt' | 'active'>) => void;
}

type CourseFormData = Omit<Course, 'id' | 'adminId' | 'createdAt' | 'active'>;

const initialFormData: CourseFormData = {
    courseTitle: '',
    courseDescription: '',
    courseCategory: '',
};

export const AddCourseModal: React.FC<AddCourseModalProps> = ({ onClose, onAddCourse }) => {
  const [formData, setFormData] = useState<CourseFormData>(initialFormData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.courseTitle || !formData.courseCategory || !formData.courseDescription) {
        alert("Please fill out all fields.");
        return;
    }
    onAddCourse(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-30 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Add a New Course</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800 text-2xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="courseTitle">Course Title</label>
                <input type="text" id="courseTitle" name="courseTitle" value={formData.courseTitle} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="courseCategory">Category</label>
                <input type="text" id="courseCategory" name="courseCategory" value={formData.courseCategory} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="e.g., Programming, Web Development, Databases" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="courseDescription">Course Description</label>
                <textarea id="courseDescription" name="courseDescription" value={formData.courseDescription} onChange={handleChange} rows={6} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"></textarea>
            </div>
            
            <div className="flex justify-end pt-4 space-x-4">
                <button type="button" onClick={onClose} className="text-slate-600 hover:text-slate-800 font-medium px-4 py-2 rounded-lg">Cancel</button>
                <button type="submit" className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-colors">
                    Add Course
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};