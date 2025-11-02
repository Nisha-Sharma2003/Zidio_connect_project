import React, { useState } from 'react';
import { SubscriptionPlan, PaymentType } from '../types';
import { CreditCardIcon } from './icons/CreditCardIcon';

interface PaymentModalProps {
  plan: SubscriptionPlan;
  onClose: () => void;
  onPaymentSuccess: (planId: number, paymentType: PaymentType) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ plan, onClose, onPaymentSuccess }) => {
  const [paymentType, setPaymentType] = useState<PaymentType>(PaymentType.CREDITCARD);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (paymentType === PaymentType.CREDITCARD && (!cardNumber || !expiry || !cvc)) {
      setError('Please fill in all card details.');
      return;
    }
    
    // Simulate payment processing
    setIsProcessing(true);
    setTimeout(() => {
        // Simulate a successful payment
        setIsProcessing(false);
        onPaymentSuccess(plan.id, paymentType);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Checkout</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800 text-2xl">&times;</button>
        </div>
        <div className="mb-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
            <h3 className="font-bold text-slate-800">{plan.planName}</h3>
            <p className="text-2xl font-bold text-slate-900">${plan.price}<span className="text-sm font-normal text-slate-600">/{plan.duration.toLowerCase()}</span></p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="paymentType">Payment Method</label>
            <select
              id="paymentType"
              value={paymentType}
              onChange={(e) => setPaymentType(e.target.value as PaymentType)}
              className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
            >
              {Object.values(PaymentType).map(type => (
                <option key={type} value={type}>{type.charAt(0) + type.slice(1).toLowerCase().replace(/([A-Z])/g, ' $1')}</option>
              ))}
            </select>
          </div>

          {paymentType === PaymentType.CREDITCARD && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="cardNumber">Card Number</label>
                <div className="relative">
                  <input
                    type="text"
                    id="cardNumber"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full p-2 pl-10 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
                    placeholder="0000 0000 0000 0000"
                  />
                  <CreditCardIcon className="h-5 w-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="expiry">Expiry (MM/YY)</label>
                    <input
                      type="text"
                      id="expiry"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
                      placeholder="MM/YY"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="cvc">CVC</label>
                    <input
                      type="text"
                      id="cvc"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
                      placeholder="123"
                    />
                </div>
              </div>
            </>
          )}

          <div className="pt-2">
            <button 
              type="submit" 
              disabled={isProcessing}
              className="w-full bg-green-500 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-green-600 transition-colors disabled:bg-slate-300 disabled:cursor-wait"
            >
              {isProcessing ? 'Processing...' : `Pay $${plan.price}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};