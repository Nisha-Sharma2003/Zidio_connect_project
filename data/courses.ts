import { Course } from '../types';

export const mockCourses: Course[] = [
  {
    id: 1,
    courseTitle: 'Advanced Java Programming',
    courseDescription: 'Dive deep into advanced Java concepts including multithreading, generics, and streams. This course is designed for students with a foundational knowledge of Java who want to take their skills to the next level and prepare for backend development roles.',
    courseCategory: 'Programming',
    adminId: '3',
    createdAt: '2024-07-20T10:00:00Z',
    active: true,
  },
  {
    id: 2,
    courseTitle: 'Modern Frontend with React',
    courseDescription: 'Learn to build dynamic, responsive, and modern user interfaces with React. This course covers everything from JSX and components to state management with Redux and hooks. Perfect for aspiring frontend developers.',
    courseCategory: 'Web Development',
    adminId: '3',
    createdAt: '2024-07-18T14:30:00Z',
    active: true,
  },
  {
    id: 3,
    courseTitle: 'Introduction to SQL and Databases',
    courseDescription: 'Understand the fundamentals of relational databases and the SQL language. Learn how to design schemas, write complex queries, and manage data effectively. A critical skill for any software developer.',
    courseCategory: 'Databases',
    adminId: '3',
    createdAt: '2024-07-15T09:00:00Z',
    active: true,
  },
    {
    id: 4,
    courseTitle: 'Cloud Computing Fundamentals (Legacy)',
    courseDescription: 'An older course covering the basics of cloud services. This course has been superseded by more modern content and is no longer offered to new students.',
    courseCategory: 'Cloud',
    adminId: '3',
    createdAt: '2023-01-10T11:00:00Z',
    active: false,
  },
];