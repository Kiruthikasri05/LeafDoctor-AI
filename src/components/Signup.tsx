import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, User, Mail, Lock, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SignupProps {
  onSwitchToLogin: () => void;
}

export default function Signup({ onSwitchToLogin }: SignupProps) {
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    try {
      await signup(name, email, password);
    } catch (err: any) {
      setError(err.message || 'Signup failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-natural-bg flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 -left-24 w-96 h-96 bg-natural-primary/5 rounded-full blur-3xl rotate-45" />
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-natural-accent/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-natural-accent rounded-2xl shadow-lg mb-6 -rotate-3">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-natural-dark tracking-tight mb-2 uppercase">LeafDoctor AI</h1>
          <p className="text-xs uppercase font-bold text-natural-accent tracking-[0.2em]">Join the Biological Intelligence Network</p>
        </div>

        <div className="dashboard-card relative z-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-[10px] font-bold text-natural-light uppercase tracking-widest block mb-2 px-1">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-natural-light group-focus-within:text-natural-primary transition-colors">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-natural-bg/50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-natural-primary focus:border-transparent outline-none transition-all placeholder:text-gray-400 font-medium text-sm"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-natural-light uppercase tracking-widest block mb-2 px-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-natural-light group-focus-within:text-natural-primary transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-natural-bg/50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-natural-primary focus:border-transparent outline-none transition-all placeholder:text-gray-400 font-medium text-sm"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-natural-light uppercase tracking-widest block mb-1 px-1">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-natural-light group-focus-within:text-natural-primary transition-colors">
                    <Lock className="w-3 h-3" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-natural-bg/50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-natural-primary focus:border-transparent outline-none transition-all placeholder:text-gray-400 font-medium text-xs text-center sm:text-left"
                    placeholder="••••••••"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-natural-light uppercase tracking-widest block mb-1 px-1">Confirm</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-natural-light group-focus-within:text-natural-primary transition-colors">
                    <Lock className="w-3 h-3" />
                  </div>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-natural-bg/50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-natural-primary focus:border-transparent outline-none transition-all placeholder:text-gray-400 font-medium text-xs text-center sm:text-left"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-red-50 text-red-600 text-[11px] font-bold uppercase tracking-widest p-4 rounded-xl border border-red-100 text-center"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full h-14 uppercase tracking-[0.2em] text-xs font-black shadow-lg shadow-natural-primary/20 hover:shadow-xl hover:shadow-natural-primary/30 active:scale-95 transition-all"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>GENERATE ACCOUNT <ShieldCheck className="w-4 h-4 text-white/50" /></>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-xs font-bold text-natural-light uppercase tracking-widest">
              Already have an account?{' '}
              <button
                onClick={onSwitchToLogin}
                className="text-natural-primary hover:underline hover:text-natural-dark transition-all inline-flex items-center gap-1"
              >
                 Login Now <ArrowLeft className="w-3 h-3 -order-1" />
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
