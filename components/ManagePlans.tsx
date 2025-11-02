import React from 'react';
import { SubscriptionPlan } from '../types';
import { CreditCardIcon } from './icons/CreditCardIcon';
import { ArchiveBoxXMarkIcon } from './icons/ArchiveBoxXMarkIcon';

interface ManagePlansProps {
  plans: SubscriptionPlan[];
  onAddPlan: () => void;
  onDeactivatePlan: (planId: number) => void;
}

const StatusBadge: React.FC<{ active: boolean }> = ({ active }) => {
    const baseClasses = "text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full";
    const statusClasses = active
        ? "bg-green-100 text-green-800"
        : "bg-slate-100 text-slate-800";
    return <span className={`${baseClasses} ${statusClasses}`}>{active ? 'Active' : 'Inactive'}</span>;
}

export const ManagePlans: React.FC<ManagePlansProps> = ({ plans, onAddPlan, onDeactivatePlan }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
            <h3 className="text-xl font-bold text-slate-800">Manage Subscription Plans</h3>
            <p className="text-sm text-slate-700">Add, view, or deactivate subscription plans.</p>
        </div>
        <button 
          onClick={onAddPlan}
          className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors flex items-center space-x-2"
        >
          <CreditCardIcon className="w-5 h-5"/>
          <span>Add Plan</span>
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-slate-50">
            <tr>
              <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Plan Name</th>
              <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Price</th>
              <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Duration</th>
              <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Status</th>
              <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            {plans.map(plan => (
              <tr key={plan.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="py-3 px-4 font-medium">{plan.planName}</td>
                <td className="py-3 px-4">${plan.price.toFixed(2)} {plan.currency}</td>
                <td className="py-3 px-4 capitalize">{plan.duration.toLowerCase()}</td>
                <td className="py-3 px-4"><StatusBadge active={plan.active} /></td>
                <td className="py-3 px-4">
                  {plan.active && (
                    <button 
                      onClick={() => onDeactivatePlan(plan.id)}
                      className="text-red-500 hover:text-red-700 p-1.5 rounded-full hover:bg-red-100"
                      aria-label="Deactivate Plan"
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