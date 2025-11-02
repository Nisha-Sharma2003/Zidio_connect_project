import React, { useState } from 'react';
import { SubscriptionPlan, SubPlanDuration } from '../types';

interface AddPlanModalProps {
  onClose: () => void;
  onAddPlan: (planData: Omit<SubscriptionPlan, 'id' | 'active'>) => void;
}

type PlanFormData = Omit<SubscriptionPlan, 'id' | 'active' | 'features'> & { features: string };

const initialFormData: PlanFormData = {
    planName: '',
    price: 0,
    currency: 'USD',
    duration: SubPlanDuration.MONTHLY,
    features: '',
};

export const AddPlanModal: React.FC<AddPlanModalProps> = ({ onClose, onAddPlan }) => {
  const [formData, setFormData] = useState<PlanFormData>(initialFormData);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    setFormData(prev => ({ 
        ...prev, 
        [name]: (e.target as HTMLInputElement).type === 'number' ? parseFloat(value) || 0 : value 
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.planName || formData.price <= 0) {
        alert("Please fill out all fields with valid values.");
        return;
    }
    onAddPlan({ ...formData });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-30 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Add a New Plan</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800 text-2xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="planName">Plan Name</label>
                <input type="text" id="planName" name="planName" value={formData.planName} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="price">Price</label>
                    <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="currency">Currency</label>
                    <input type="text" id="currency" name="currency" value={formData.currency} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="duration">Duration</label>
                    <select id="duration" name="duration" value={formData.duration} onChange={handleChange} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500">
                        {Object.values(SubPlanDuration).map(dur => (
                            <option key={dur} value={dur}>{dur.charAt(0) + dur.slice(1).toLowerCase()}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="features">Features (one per line)</label>
                <textarea id="features" name="features" value={formData.features} onChange={handleChange} rows={5} required className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"></textarea>
            </div>
            
            <div className="flex justify-end pt-4 space-x-4">
                <button type="button" onClick={onClose} className="text-slate-600 hover:text-slate-800 font-medium px-4 py-2 rounded-lg">Cancel</button>
                <button type="submit" className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-colors">
                    Add Plan
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};