import React, { useState, useMemo, useEffect } from 'react';
import { Job, User, Filters, Application, Course, EmailRequestDTO, SubscriptionPlan, Payment, PaymentType, PaymentStatus, SubPlanDuration, Notification } from './types';
import { v4 as uuidv4 } from 'uuid'; // For generating unique transaction IDs

// Mock Data
import { mockJobs } from './data/jobs';
import { mockCourses } from './data/courses';
import { mockPlans } from './data/subscriptions';

// Components
import { JobSearch } from './components/JobSearch';
import { JobDetails } from './components/JobDetails';
import { LoginModal } from './components/LoginModal';
import { RegisterModal } from './components/RegisterModal';
import { Profile } from './components/Profile';
import { RecruiterDashboard } from './components/RecruiterDashboard';
import { PostJobModal } from './components/PostJobModal';
import { ApplicantsModal } from './components/ApplicantsModal';
import { AdminDashboard } from './components/AdminDashboard';
import { ComposeEmailModal } from './components/ComposeEmailModal';
import { CoursesView } from './components/CoursesView';
import { AddCourseModal } from './components/AddCourseModal';
import { StudentDashboard } from './components/StudentDashboard';
import { BillingView } from './components/BillingView';
import { AddPlanModal } from './components/AddPlanModal';
import { PaymentModal } from './components/PaymentModal';
import { NotificationToast } from './components/NotificationToast';


// Icons
import { BriefcaseIcon } from './components/icons/BriefcaseIcon';

// Mock data that should be in separate files but are included here due to constraints
const mockUsers: User[] = [
    { id: 1, userName: 'Alice Student', userEmail: 'alice@example.com', password: 'password', role: 'STUDENT', appliedJobIds: [1], completedCourseIds: [1,2], profile: { collageName: 'State University', universityName: 'State University System', courseName: 'Computer Science', passoutYear: '2023', skils: 'React, TypeScript, Node.js' } },
    { id: 2, userName: 'Bob Recruiter', userEmail: 'bob@example.com', password: 'password', role: 'RECRUITER', subscriptionPlanId: 1, subscriptionEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 3, userName: 'Charlie Admin', userEmail: 'charlie@example.com', password: 'password', role: 'ADMIN' },
];

const mockApplications: Application[] = [
    { id: 1, userId: 1, jobId: 1, appliedDate: '2024-07-28', status: 'Shortlisted' },
    { id: 2, userId: 1, jobId: 2, appliedDate: '2024-07-25', status: 'Pending' },
];

const mockPayments: Payment[] = [
    { id: 1, userId: 2, planId: 1, amount: 29, currency: 'USD', paymentStatus: PaymentStatus.SUCCESS, paymentType: PaymentType.CREDITCARD, transactionId: 'txn_1a2b3c4d5e6f', timeStamp: new Date(Date.now() - 31 * 24 * 60 * 60 * 1000).toISOString() }
]

type ModalType = 'login' | 'register' | 'postJob' | 'viewApplicants' | 'composeEmail' | 'addCourse' | 'addPlan' | 'payment';
type ActiveView = 'jobs' | 'profile' | 'dashboard' | 'courses' | 'billing';

function App() {
  // State
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [plans, setPlans] = useState<SubscriptionPlan[]>(mockPlans);
  const [payments, setPayments] = useState<Payment[]>(mockPayments);
  
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [activeView, setActiveView] = useState<ActiveView>('jobs');
  const [notification, setNotification] = useState<Notification | null>(null);

  // Modal State
  const [activeModal, setActiveModal] = useState<ModalType | null>(null);
  const [loginMessage, setLoginMessage] = useState<string | undefined>();
  const [jobForModal, setJobForModal] = useState<Job | null>(null);
  const [applicantForModal, setApplicantForModal] = useState<User | null>(null);
  const [planForModal, setPlanForModal] = useState<SubscriptionPlan | null>(null);
  
  // Filter State
  const [filters, setFilters] = useState<Filters>({ searchTerm: '', company: '', location: '', type: '', remote: '' });

  // Derived State
  useEffect(() => {
    // A simplified uuid generator for mock data since uuid isn't available in this environment.
    // In a real app, use a proper library like 'uuid'.
    if (!(window as any).uuidv4) {
      (window as any).uuidv4 = () => {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
          var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
          return v.toString(16);
        });
      };
    }

    if (jobs.length > 0 && !selectedJob) {
      setSelectedJob(jobs[0]);
    }
  }, [jobs, selectedJob]);
  
  const filteredJobs = useMemo(() => {
    return jobs.filter(job =>
      job.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) &&
      job.company.toLowerCase().includes(filters.company.toLowerCase()) &&
      (filters.location === '' || job.location === filters.location) &&
      (filters.type === '' || job.type === filters.type) &&
      (filters.remote === '' || job.remote === filters.remote)
    );
  }, [jobs, filters]);

  const uniqueLocations = useMemo(() => [...new Set(jobs.map(j => j.location))], [jobs]);
  const uniqueJobTypes = useMemo(() => [...new Set(jobs.map(j => j.type))], [jobs]);
  const uniqueRemoteTypes = useMemo(() => [...new Set(jobs.map(j => j.remote))], [jobs]);

  // Handlers
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActiveModal(null);
    setLoginMessage(undefined);
    setNotification({ type: 'success', message: 'Login successful!' });
    if(user.role === 'ADMIN' || user.role === 'RECRUITER') setActiveView('dashboard');
    else setActiveView('jobs');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveView('jobs');
    setNotification({ type: 'success', message: 'You have been logged out.' });
  };

  const handleRegister = (user: User) => {
    setUsers(prev => [...prev, user]);
    setLoginMessage('Registration successful! Please log in.');
    setActiveModal('login');
  };
  
  const handleApply = (job: Job) => {
    if (!currentUser || currentUser.role !== 'STUDENT') return;
    try {
      const newApplication: Application = {
        id: Date.now(),
        userId: currentUser.id,
        jobId: job.id,
        appliedDate: new Date().toLocaleDateString(),
        status: 'Pending'
      };
      setApplications(prev => [...prev, newApplication]);
      setCurrentUser(prev => ({...prev!, appliedJobIds: [...(prev!.appliedJobIds || []), job.id]}));
      setNotification({ type: 'success', message: 'Application submitted successfully!' });
    } catch (error) {
      setNotification({ type: 'error', message: 'Failed to submit application. Please try again.' });
    }
  };

  const handleUpdateProfile = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    setNotification({ type: 'success', message: 'Profile updated successfully!' });
  };

  const handlePostJob = (jobData: Omit<Job, 'id' | 'postedDate' | 'recruiterId'>) => {
    if (!currentUser || currentUser.role !== 'RECRUITER') return;
    const newJob: Job = {
      ...jobData,
      id: Date.now(),
      recruiterId: currentUser.id,
      postedDate: 'Just now'
    };
    setJobs(prev => [newJob, ...prev]);
    setActiveModal(null);
    setNotification({ type: 'success', message: 'Job posted successfully!' });
  };
  
  const handleViewApplicants = (job: Job) => {
    setJobForModal(job);
    setActiveModal('viewApplicants');
  }

  const handleUpdateStatus = (applicationId: number, status: Application['status']) => {
    setApplications(prev => prev.map(app => app.id === applicationId ? {...app, status} : app));
    setNotification({ type: 'success', message: `Applicant status updated to ${status}.` });
  };

  const handleContactApplicant = (applicant: User) => {
    setApplicantForModal(applicant);
    setActiveModal('composeEmail');
  };

  const handleSendEmail = (emailData: EmailRequestDTO) => {
    console.log("Simulating sending email:", emailData);
    setNotification({ type: 'success', message: `Email sent to ${emailData.to}` });
    setActiveModal(null);
  };
  
  const handleAddCourse = (courseData: Omit<Course, 'id' | 'adminId' | 'createdAt' | 'active'>) => {
    if (!currentUser || currentUser.role !== 'ADMIN') return;
    const newCourse: Course = {
      ...courseData,
      id: Date.now(),
      adminId: String(currentUser.id),
      createdAt: new Date().toISOString(),
      active: true,
    };
    setCourses(prev => [newCourse, ...prev]);
    setActiveModal(null);
    setNotification({ type: 'success', message: 'New course added successfully!' });
  };

  const handleDeactivateCourse = (courseId: number) => {
    setCourses(prev => prev.map(c => c.id === courseId ? {...c, active: false} : c));
    setNotification({ type: 'success', message: 'Course has been deactivated.' });
  };
  
  const handleAddPlan = (planData: Omit<SubscriptionPlan, 'id' | 'active'>) => {
    const newPlan: SubscriptionPlan = {...planData, id: Date.now(), active: true};
    setPlans(prev => [...prev, newPlan]);
    setActiveModal(null);
     setNotification({ type: 'success', message: 'New subscription plan added.' });
  };

  const handleDeactivatePlan = (planId: number) => {
    setPlans(prev => prev.map(p => p.id === planId ? {...p, active: false} : p));
    setNotification({ type: 'success', message: 'Subscription plan deactivated.' });
  }

  const handlePaymentSuccess = (planId: number, paymentType: PaymentType) => {
    if (!currentUser) return;
    const plan = plans.find(p => p.id === planId);
    if (!plan) {
      setNotification({ type: 'error', message: 'Selected plan not found.' });
      return;
    };
    
    // Create a new payment record
    const newPayment: Payment = {
      id: Date.now(),
      userId: currentUser.id,
      planId: plan.id,
      amount: plan.price,
      currency: plan.currency,
      paymentStatus: PaymentStatus.SUCCESS,
      paymentType: paymentType,
      transactionId: `txn_${(window as any).uuidv4()}`,
      timeStamp: new Date().toISOString(),
    };
    setPayments(prev => [...prev, newPayment]);

    const durationMap: Record<SubPlanDuration, number> = {
      [SubPlanDuration.MONTHLY]: 30,
      [SubPlanDuration.QUARTERLY]: 90,
      [SubPlanDuration.HALFYEARLY]: 180,
      [SubPlanDuration.YEARLY]: 365,
    };
    const newEndDate = new Date();
    newEndDate.setDate(newEndDate.getDate() + durationMap[plan.duration]);
    
    const updatedUser = {
      ...currentUser,
      subscriptionPlanId: planId,
      subscriptionEndDate: newEndDate.toISOString()
    };
    
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    setActiveModal(null);
    setNotification({ type: 'success', message: `Successfully subscribed to ${plan.planName}!` });
  };

  const handleDownloadInvoice = (paymentId: number) => {
    const payment = payments.find(p => p.id === paymentId);
    if(payment) {
        setNotification({ type: 'success', message: `Downloading invoice: ${payment.transactionId}.pdf`});
        // In a real app, this would be:
        // window.open(`/api/invoice/download/${paymentId}`, '_blank');
    } else {
        setNotification({ type: 'error', message: 'Invoice not found.' });
    }
  }

  // Render logic
  const renderNav = () => (
    <nav className="flex items-center space-x-6">
       <button onClick={() => setActiveView('jobs')} className={`font-medium ${activeView === 'jobs' ? 'text-green-500' : 'text-slate-700 hover:text-green-500'}`}>Jobs</button>
       <button onClick={() => setActiveView('courses')} className={`font-medium ${activeView === 'courses' ? 'text-green-500' : 'text-slate-700 hover:text-green-500'}`}>Courses</button>
      {currentUser && (
        <>
          <button onClick={() => setActiveView('dashboard')} className={`font-medium ${activeView === 'dashboard' ? 'text-green-500' : 'text-slate-700 hover:text-green-500'}`}>Dashboard</button>
          {currentUser.role === 'RECRUITER' && <button onClick={() => setActiveView('billing')} className={`font-medium ${activeView === 'billing' ? 'text-green-500' : 'text-slate-700 hover:text-green-500'}`}>Billing</button>}
          <button onClick={() => setActiveView('profile')} className={`font-medium ${activeView === 'profile' ? 'text-green-500' : 'text-slate-700 hover:text-green-500'}`}>Profile</button>
        </>
      )}
    </nav>
  );

  const renderAuthButtons = () => (
    <div className="flex items-center space-x-3">
      {currentUser ? (
        <>
          <span className="text-sm text-slate-700 font-medium">Welcome, {currentUser.userName}!</span>
          <button onClick={handleLogout} className="bg-slate-200 text-slate-700 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors text-sm">Logout</button>
        </>
      ) : (
        <>
          <button onClick={() => setActiveModal('login')} className="font-bold text-slate-700 hover:text-green-500 transition-colors">Login</button>
          <button onClick={() => setActiveModal('register')} className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">Register</button>
        </>
      )}
    </div>
  );

  const renderMainContent = () => {
    switch (activeView) {
      case 'jobs':
        return (
          <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1">
              <JobSearch jobs={filteredJobs} selectedJob={selectedJob} onSelectJob={setSelectedJob} filters={filters} onFilterChange={setFilters} locations={uniqueLocations} jobTypes={uniqueJobTypes} remoteTypes={uniqueRemoteTypes} />
            </div>
            <div className="lg:col-span-2">
              <JobDetails job={selectedJob} currentUser={currentUser} onApplyNow={() => setActiveModal('login')} onApply={handleApply} />
            </div>
          </main>
        );
      case 'profile':
        return currentUser ? <Profile user={currentUser} onUpdateProfile={handleUpdateProfile} /> : <p>Please log in.</p>;
      case 'dashboard':
        if (!currentUser) return <p>Please log in.</p>;
        if (currentUser.role === 'ADMIN') {
           return <AdminDashboard users={users} jobs={jobs} courses={courses} applications={applications} plans={plans} onAddCourse={() => setActiveModal('addCourse')} onDeactivateCourse={handleDeactivateCourse} onAddPlan={() => setActiveModal('addPlan')} onDeactivatePlan={handleDeactivatePlan} />;
        }
        if (currentUser.role === 'RECRUITER') {
          return <RecruiterDashboard user={currentUser} jobs={jobs} onPostJob={() => setActiveModal('postJob')} onViewApplicants={handleViewApplicants} />;
        }
        if (currentUser.role === 'STUDENT') {
          const userApps = applications.filter(app => app.userId === currentUser.id);
          return <StudentDashboard user={currentUser} applications={userApps} jobs={jobs} courses={courses} onGenerateCertificate={(c) => setNotification({ type: 'success', message: `Generating certificate for ${c.courseTitle}...` })} />;
        }
        return null;
      case 'courses':
        return <CoursesView courses={courses.filter(c => c.active)} />;
      case 'billing':
        return currentUser?.role === 'RECRUITER' ? <BillingView user={currentUser} plans={plans} payments={payments.filter(p => p.userId === currentUser.id)} onSelectPlan={(plan) => { setPlanForModal(plan); setActiveModal('payment'); }} onDownloadInvoice={handleDownloadInvoice}/> : <p>Billing is available for recruiters.</p>;
      default:
        return null;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2 text-2xl font-bold">
              <BriefcaseIcon className="w-8 h-8 text-green-600"/>
              <span className="text-slate-900">JobPortal</span>
            </div>
            {renderNav()}
          </div>
          {renderAuthButtons()}
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderMainContent()}
      </div>
      
      {notification && (
        <NotificationToast 
            notification={notification}
            onClose={() => setNotification(null)}
        />
      )}

      {/* Modals */}
      {activeModal === 'login' && <LoginModal onClose={() => setActiveModal(null)} onLogin={handleLogin} onSwitchToRegister={() => setActiveModal('register')} users={users} message={loginMessage}/>}
      {activeModal === 'register' && <RegisterModal onClose={() => setActiveModal(null)} onRegister={handleRegister} onSwitchToLogin={() => setActiveModal('login')} existingUsers={users}/>}
      {activeModal === 'postJob' && <PostJobModal onClose={() => setActiveModal(null)} onPostJob={handlePostJob} />}
      {activeModal === 'viewApplicants' && jobForModal && (
         <ApplicantsModal 
          job={jobForModal} 
          applicants={applications.filter(app => app.jobId === jobForModal.id).map((app): User | null => {
            const user = users.find(u => u.id === app.userId);
            // FIX: Explicitly type the return of map to be compatible with the User type predicate in filter.
            return user ? {...user, applicationStatus: app.status, applicationId: app.id} : null;
          }).filter((u): u is User => u !== null)}
          onClose={() => setActiveModal(null)}
          onUpdateStatus={handleUpdateStatus}
          onContactApplicant={handleContactApplicant}
         />
      )}
      {activeModal === 'composeEmail' && applicantForModal && jobForModal && (
        <ComposeEmailModal
          recipient={applicantForModal}
          jobContext={jobForModal}
          onClose={() => setActiveModal(null)}
          onSendEmail={handleSendEmail}
        />
      )}
      {activeModal === 'addCourse' && <AddCourseModal onClose={() => setActiveModal(null)} onAddCourse={handleAddCourse} />}
      {activeModal === 'addPlan' && <AddPlanModal onClose={() => setActiveModal(null)} onAddPlan={handleAddPlan} />}
      {activeModal === 'payment' && planForModal && <PaymentModal plan={planForModal} onClose={() => setActiveModal(null)} onPaymentSuccess={handlePaymentSuccess} />}
    </div>
  );
}

export default App;