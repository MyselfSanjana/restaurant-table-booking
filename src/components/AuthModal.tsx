import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, Mail, User as UserIcon, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.js';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, authModalMode, closeAuthModal, openAuthModal, login, register, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (authModalMode === 'login') {
      const res = await login(email, password);
      if (!res.success) {
        setError(res.error || 'Invalid credentials');
      }
    } else {
      if (!name.trim()) {
        setError('Please enter your full name');
        return;
      }
      const res = await register(name, email, password, phone);
      if (!res.success) {
        setError(res.error || 'Registration failed');
      } else {
        setSuccessMsg('Account created successfully! You are now logged in.');
      }
    }
  };

  return (
    <AnimatePresence>
      <div id="auth-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-md bg-[#FAF7F0] border border-[#E5DAC4] shadow-2xl p-6 sm:p-8 text-[#1E293B] overflow-hidden"
        >
          {/* Subtle top royal blue accent line */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#133260] via-[#1E427B] to-[#133260]" />

          {/* Close button */}
          <button
            id="close-auth-modal-btn"
            onClick={closeAuthModal}
            className="absolute top-4 right-4 p-2 text-[#1E293B] opacity-60 hover:opacity-100 hover:bg-[#F5EFE4] transition-colors rounded-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="text-center mb-6">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#133260] font-bold block">
              Guest Portal
            </span>
            <h2 className="text-2xl font-serif font-normal mt-1 text-[#133260]">
              {authModalMode === 'login' ? 'Welcome Back' : 'Create Guest Account'}
            </h2>
            <p className="text-xs text-[#475569] mt-1.5 font-light">
              {authModalMode === 'login'
                ? 'Sign in to access and manage your table bookings in C-Scheme, Jaipur.'
                : 'Register to manage your table reservations effortlessly.'}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {authModalMode === 'register' && (
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#133260] font-semibold mb-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#133260]" />
                  <input
                    id="register-name-input"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full pl-9 pr-4 py-2.5 bg-[#FFFFFF] border border-[#E5DAC4] text-xs text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] transition-colors"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#133260] font-semibold mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#133260]" />
                <input
                  id="auth-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.in"
                  className="w-full pl-9 pr-4 py-2.5 bg-[#FFFFFF] border border-[#E5DAC4] text-xs text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] transition-colors"
                />
              </div>
            </div>

            {authModalMode === 'register' && (
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#133260] font-semibold mb-1">Phone Number (Optional)</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#133260]" />
                  <input
                    id="register-phone-input"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98290 12345"
                    className="w-full pl-9 pr-4 py-2.5 bg-[#FFFFFF] border border-[#E5DAC4] text-xs text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] transition-colors"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#133260] font-semibold mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#133260]" />
                <input
                  id="auth-password-input"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 bg-[#FFFFFF] border border-[#E5DAC4] text-xs text-[#1E293B] placeholder-stone-400 focus:outline-none focus:border-[#133260] transition-colors"
                />
              </div>
            </div>

            <button
              id="auth-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full mt-3 py-3.5 px-4 bg-gradient-to-r from-[#133260] to-[#1E427B] hover:from-[#0E2547] hover:to-[#173562] text-[#FAF7F0] font-semibold text-xs tracking-widest uppercase transition-all shadow-md flex items-center justify-center cursor-pointer disabled:opacity-50 border border-[#133260]"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-[#FAF7F0] border-t-transparent rounded-full animate-spin" />
              ) : authModalMode === 'login' ? (
                'Sign In'
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#E5DAC4] text-center text-xs text-[#475569] font-light">
            {authModalMode === 'login' ? (
              <span>
                Don't have an account?{' '}
                <button
                  id="switch-to-register-btn"
                  onClick={() => {
                    setError(null);
                    openAuthModal('register');
                  }}
                  className="text-[#133260] hover:underline font-bold cursor-pointer ml-1"
                >
                  Register now
                </button>
              </span>
            ) : (
              <span>
                Already have an account?{' '}
                <button
                  id="switch-to-login-btn"
                  onClick={() => {
                    setError(null);
                    openAuthModal('login');
                  }}
                  className="text-[#133260] hover:underline font-bold cursor-pointer ml-1"
                >
                  Sign in
                </button>
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
