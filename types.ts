export interface ProfileData {
  collageName: string;
  universityName: string;
  courseName: string;
  passoutYear: string;
  skils: string;
  resumeUrl?: string;
  certificateImage?: string;
}

export interface User {
  id: number;
  userName: string;
  userEmail: string;
  password?: string;
  role: 'STUDENT' | 'RECRUITER' | 'ADMIN';
  appliedJobIds?: number[];
  profile?: ProfileData;
  applicationStatus?: Application['status']; // For recruiter view of applicants
  applicationId?: number; // For recruiter view of applicants
  completedCourseIds?: number[]; // For students
  subscriptionPlanId?: number;
  subscriptionEndDate?: string;
}

export interface Job {
  id: number;
  recruiterId: number;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | string;
  postedDate: string;
  description: string;
  remote: 'On-site' | 'Remote' | 'Hybrid' | string;
  deadlineDate: string;
}

export interface Filters {
  searchTerm: string;
  company: string;
  location: string;
  type: string;
  remote: string;
}

export interface Application {
    id: number;
    userId: number;
    jobId: number;
    appliedDate: string;
    status: 'Pending' | 'Shortlisted' | 'Rejected' | 'Interview';
}

export interface Course {
  id: number;
  courseTitle: string;
  courseDescription: string;
  courseCategory: string;
  adminId: string;
  createdAt: string;
  active: boolean;
}

export interface EmailRequestDTO {
  to: string;
  subject: string;
  body: string;
}

export enum SubPlanDuration {
  MONTHLY = 'MONTHLY',
  QUARTERLY = 'QUARTERLY',
  HALFYEARLY = 'HALFYEARLY',
  YEARLY = 'YEARLY'
}

export interface SubscriptionPlan {
  id: number;
  planName: string;
  price: number;
  currency: string;
  duration: SubPlanDuration;
  features: string; // Stored as a newline-separated string
  active: boolean;
}

export enum PaymentStatus {
  SUCCESS = 'SUCCESS',
  PENDING = 'PENDING',
  FAILED = 'FAILED'
}

export enum PaymentType {
  CREDITCARD = 'CREDITCARD',
  DEBITCARD = 'DEBITCARD',
  UPI = 'UPI',
  GOOGLEPAY = 'GOOGLEPAY',
  PHONEPAY = 'PHONEPAY',
  PAYTM = 'PAYTM',
  AMAZONPAY = 'AMAZONPAY'
}

export interface Payment {
  id: number;
  userId: number;
  planId: number;
  amount: number;
  currency: string;
  paymentStatus: PaymentStatus;
  paymentType: PaymentType;
  transactionId: string;
  timeStamp: string; // ISO string format
}

export type Notification = {
  type: 'success' | 'error';
  message: string;
};