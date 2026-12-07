import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, Eye, EyeOff, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LoginProps {
  onSwitchToSignup: () => void;
}

export default function Login({ onSwitchToSignup }: LoginProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-natural-bg flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-natural-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-natural-accent/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-natural-primary rounded-2xl shadow-lg mb-6 rotate-3">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-natural-dark tracking-tight mb-2 uppercase">LeafDoctor AI</h1>
          <p className="text-xs uppercase font-bold text-natural-accent tracking-[0.2em]">AI-Based Plant Disease Detection</p>
        </div>

        <div className="dashboard-card relative z-10">
          <form onSubmit={handleSubmit} className="space-y-6">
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

            <div>
              <div className="flex justify-between items-center mb-2 px-1">
                <label className="text-[10px] font-bold text-natural-light uppercase tracking-widest block">Password</label>
                <button type="button" className="text-[10px] font-bold text-natural-primary uppercase tracking-widest hover:underline">Forgot?</button>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-natural-light group-focus-within:text-natural-primary transition-colors">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 bg-natural-bg/50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-natural-primary focus:border-transparent outline-none transition-all placeholder:text-gray-400 font-medium text-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-natural-light hover:text-natural-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-natural-primary focus:ring-natural-primary cursor-pointer"
              />
              <label htmlFor="remember" className="text-[11px] font-bold text-natural-light uppercase tracking-widest cursor-pointer select-none">Remember for 30 days</label>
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
                <>SIGN IN TO ACCOUNT <ArrowRight className="w-4 h-4 text-white/50" /></>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-xs font-bold text-natural-light uppercase tracking-widest">
              Don't have an account?{' '}
              <button
                onClick={onSwitchToSignup}
                className="text-natural-primary hover:underline hover:text-natural-dark transition-all"
              >
                Create Account
              </button>
            </p>
          </div>
        </div>
        
        {/* Helper text for demo */}
        <div className="mt-8 bg-white/50 backdrop-blur-sm border border-gray-200 rounded-xl p-4 text-center">
          <p className="text-[10px] font-bold text-natural-light uppercase tracking-[0.2em]">Demo Credentials</p>
          <p className="text-xs font-semibold text-natural-dark mt-1 flex items-center justify-center gap-2">
            <span className="text-natural-primary">demo@leafdoctor.ai</span>
            <span className="text-gray-300">|</span>
            <span className="text-natural-primary">demo123</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
