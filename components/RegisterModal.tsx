import React, { useState } from 'react';
import { User } from '../types';

interface RegisterModalProps {
  onClose: () => void;
  onRegister: (user: User) => void;
  onSwitchToLogin: () => void;
  existingUsers: User[];
}

export const RegisterModal: React.FC<RegisterModalProps> = ({ onClose, onRegister, onSwitchToLogin, existingUsers }) => {
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'STUDENT' | 'RECRUITER'>('STUDENT');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!userName || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (existingUsers.some(u => u.userEmail === email)) {
      setError('An account with this email already exists.');
      return;
    }

    const newUser: User = {
        id: Date.now(), // Use timestamp for unique ID in mock
        userName,
        userEmail: email,
        password: password,
        role: role,
        appliedJobIds: role === 'STUDENT' ? [] : undefined,
        profile: role === 'STUDENT' ? {
            collageName: '',
            universityName: '',
            courseName: '',
            passoutYear: '',
            skils: '',
        } : undefined,
    }
    onRegister(newUser);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-30 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md m-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Create an Account</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800 text-2xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">I am a...</label>
              <div className="flex rounded-md shadow-sm">
                  <button type="button" onClick={() => setRole('STUDENT')} className={`flex-1 p-2 border border-slate-300 rounded-l-md text-sm ${role === 'STUDENT' ? 'bg-green-500 text-white border-green-500' : 'bg-white text-slate-900 hover:bg-slate-50'}`}>
                      Student
                  </button>
                  <button type="button" onClick={() => setRole('RECRUITER')} className={`flex-1 p-2 border-t border-b border-r border-slate-300 rounded-r-md text-sm ${role === 'RECRUITER' ? 'bg-green-500 text-white border-green-500' : 'bg-white text-slate-900 hover:bg-slate-50'}`}>
                      Recruiter
                  </button>
              </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="userName">Full Name</label>
            <input
              type="text"
              id="userName"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 shadow-sm focus:ring-green-500 focus:border-green-500"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="w-full bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">
            Create Account
          </button>
        </form>
        <p className="text-center text-sm text-slate-700 mt-6">
          Already have an account?{' '}
          <button onClick={onSwitchToLogin} className="font-medium text-green-600 hover:underline">
            Login here
          </button>
        </p>
      </div>
    </div>
  );
};