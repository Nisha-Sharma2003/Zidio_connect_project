import { SubscriptionPlan, SubPlanDuration } from '../types';

export const mockPlans: SubscriptionPlan[] = [
  {
    id: 1,
    planName: 'Basic Recruiter',
    price: 29,
    currency: 'USD',
    duration: SubPlanDuration.MONTHLY,
    features: `Post up to 5 jobs
View up to 50 applicants
Basic analytics
Email support`,
    active: true,
  },
  {
    id: 2,
    planName: 'Pro Recruiter',
    price: 79,
    currency: 'USD',
    duration: SubPlanDuration.MONTHLY,
    features: `Post up to 20 jobs
Unlimited applicant views
Advanced analytics
Priority email support
Company branding`,
    active: true,
  },
  {
    id: 3,
    planName: 'Enterprise',
    price: 199,
    currency: 'USD',
    duration: SubPlanDuration.YEARLY,
    features: `Unlimited job posts
Unlimited applicant views
Dedicated account manager
API access
Custom integrations`,
    active: true,
  },
  {
    id: 4,
    planName: 'Free Trial (Legacy)',
    price: 0,
    currency: 'USD',
    duration: SubPlanDuration.MONTHLY,
    features: `Post 1 job
View up to 10 applicants`,
    active: false,
  }
];