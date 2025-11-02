import React from 'react';
import { User, SubscriptionPlan, Payment, PaymentStatus } from '../types';
import { CreditCardIcon } from './icons/CreditCardIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ArrowDownTrayIcon } from './icons/ArrowDownTrayIcon';

interface BillingViewProps {
  user: User;
  plans: SubscriptionPlan[];
  payments: Payment[];
  onSelectPlan: (plan: SubscriptionPlan) => void;
  onDownloadInvoice: (paymentId: number) => void;
}

const PaymentStatusBadge: React.FC<{ status: PaymentStatus }> = ({ status }) => {
    const baseClasses = "text-xs font-semibold px-2.5 py-0.5 rounded-full";
    const statusClasses = {
        [PaymentStatus.SUCCESS]: "bg-green-100 text-green-800",
        [PaymentStatus.PENDING]: "bg-yellow-100 text-yellow-800",
        [PaymentStatus.FAILED]: "bg-red-100 text-red-800",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
}

export const BillingView: React.FC<BillingViewProps> = ({ user, plans, payments, onSelectPlan, onDownloadInvoice }) => {
  const currentPlan = plans.find(p => p.id === user.subscriptionPlanId);
  const activePlans = plans.filter(p => p.active);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center space-x-4 mb-8">
        <CreditCardIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Billing & Subscriptions</h1>
          <p className="text-slate-700">Manage your subscription plan and view payment history.</p>
        </div>
      </div>

      {currentPlan && user.subscriptionEndDate ? (
        <div className="bg-white p-6 rounded-xl shadow-lg mb-8 border-l-4 border-green-500">
          <h2 className="text-xl font-bold text-slate-800">Your Current Plan</h2>
          <p className="text-2xl font-semibold text-slate-900 mt-2">{currentPlan.planName}</p>
          <p className="text-slate-700">Your subscription is active until {new Date(user.subscriptionEndDate).toLocaleDateString()}.</p>
        </div>
      ) : (
         <div className="bg-yellow-50 p-6 rounded-xl shadow-lg mb-8 border-l-4 border-yellow-500">
          <h2 className="text-xl font-bold text-yellow-800">No Active Plan</h2>
          <p className="text-yellow-700">You do not have an active subscription. Choose a plan below to unlock premium features.</p>
        </div>
      )}

      <div className="bg-white p-8 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Choose Your Plan</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {activePlans.map(plan => (
            <div key={plan.id} className={`rounded-xl p-6 flex flex-col h-full border-2 ${currentPlan?.id === plan.id ? 'border-green-500 bg-green-50' : 'border-slate-200 bg-white'}`}>
                <div className="flex-grow">
                <h3 className="text-xl font-bold text-slate-900">{plan.planName}</h3>
                <p className="text-3xl font-bold text-slate-900 my-4">${plan.price}<span className="text-sm font-normal text-slate-600">/{plan.duration.toLowerCase()}</span></p>
                <ul className="space-y-2 text-sm text-slate-700">
                    {plan.features.split('\n').map((feature, index) => (
                    <li key={index} className="flex items-start">
                        <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                    </li>
                    ))}
                </ul>
                </div>
                <div className="mt-6">
                <button 
                    onClick={() => onSelectPlan(plan)}
                    disabled={currentPlan?.id === plan.id}
                    className="w-full bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
                >
                    {currentPlan?.id === plan.id ? 'Current Plan' : 'Choose Plan'}
                </button>
                </div>
            </div>
            ))}
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Payment History</h2>
        <div className="overflow-x-auto">
            <table className="min-w-full">
                <thead className="bg-slate-50">
                    <tr>
                        <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Transaction ID</th>
                        <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Date</th>
                        <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Plan</th>
                        <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Amount</th>
                        <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Status</th>
                        <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Invoice</th>
                    </tr>
                </thead>
                <tbody className="text-slate-700">
                    {payments.map(payment => {
                        const plan = plans.find(p => p.id === payment.planId);
                        return (
                            <tr key={payment.id} className="border-b border-slate-200 hover:bg-slate-50">
                                <td className="py-3 px-4 font-mono text-xs">{payment.transactionId}</td>
                                <td className="py-3 px-4">{new Date(payment.timeStamp).toLocaleDateString()}</td>
                                <td className="py-3 px-4">{plan?.planName || 'N/A'}</td>
                                <td className="py-3 px-4">${payment.amount.toFixed(2)} {payment.currency}</td>
                                <td className="py-3 px-4"><PaymentStatusBadge status={payment.paymentStatus} /></td>
                                <td className="py-3 px-4">
                                    {payment.paymentStatus === PaymentStatus.SUCCESS && (
                                        <button onClick={() => onDownloadInvoice(payment.id)} className="text-blue-500 hover:text-blue-700 p-1.5 rounded-full hover:bg-blue-100 flex items-center space-x-1 text-sm">
                                            <ArrowDownTrayIcon className="w-5 h-5"/>
                                            <span>Download</span>
                                        </button>
                                    )}
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
            {payments.length === 0 && <p className="text-center py-8 text-slate-600">No payment history found.</p>}
        </div>
      </div>
    </div>
  );
};