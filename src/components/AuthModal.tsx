import React, { useState } from 'react';
import {
  X,
  Lock,
  Mail,
  User as UserIcon,
  Phone,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    login,
    register,
    loginWithGoogle,
    loginAsDemoAdmin,
    loginAsDemoCustomer,
    addToast
  } = useStore();

  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      login(email, password);
    } else if (mode === 'register') {
      register(name, email, password, phone);
    } else if (mode === 'forgot') {
      setForgotSent(true);
      addToast('Reset Link Dispatched', `Password reset instructions sent to ${email}`, 'info');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        id="auth-modal-dialog"
        className="relative w-full max-w-md bg-[#0D0D0D] border border-white/15 rounded-sm shadow-2xl overflow-hidden my-8 p-6 sm:p-8 animate-in zoom-in-95 duration-200"
      >
        {/* Close */}
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-4 right-4 p-2 text-white/40 hover:text-white rounded-sm hover:bg-white/5 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="flex justify-center">
            <Logo size="md" showTagline={false} variant="light" />
          </div>
          <h3 className="text-xl font-serif italic font-light text-white tracking-tight">
            {mode === 'login' && 'VIP Customer & Admin Login'}
            {mode === 'register' && 'Create ZELVORA VIP Account'}
            {mode === 'forgot' && 'Reset Your Password'}
          </h3>
          <p className="text-xs text-white/40 font-light">
            {mode === 'login' && 'Access exclusive pricing, orders & store management'}
            {mode === 'register' && 'Unlock instant 10% welcome discount & order tracking'}
            {mode === 'forgot' && 'Enter your registered email to receive recovery instructions'}
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        {mode !== 'forgot' && (
          <div className="grid grid-cols-2 p-1 bg-[#151515] rounded-sm mb-6 border border-white/10">
            <button
              onClick={() => setMode('login')}
              className={`py-2 text-xs font-bold rounded-sm uppercase tracking-wider transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('register')}
              className={`py-2 text-xs font-bold rounded-sm uppercase tracking-wider transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>
        )}

        {/* Form */}
        {mode === 'forgot' && forgotSent ? (
          <div className="space-y-4 py-4 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <p className="text-xs text-white/70 font-light">
              We've dispatched a secure login code to <strong className="text-white">{email}</strong>.
            </p>
            <button
              onClick={() => {
                setMode('login');
                setForgotSent(false);
              }}
              className="w-full bg-white hover:bg-[#D4AF37] text-black font-bold py-2.5 rounded-sm text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Return to Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-white/30 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Lubna Mariyam"
                    className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm pl-9 pr-3 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-white/30 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm pl-9 pr-3 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1">Phone Number (WhatsApp)</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-white/30 absolute left-3 top-3" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="03379676813"
                    className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm pl-9 pr-3 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>
            )}

            {mode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-white/70">Password</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-[11px] text-[#D4AF37] hover:underline cursor-pointer"
                    >
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-white/30 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#0A0A0A] border border-white/15 rounded-sm pl-9 pr-3 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>
            )}

            <button
              id="auth-submit-btn"
              type="submit"
              className="w-full bg-white hover:bg-[#D4AF37] text-black font-bold py-3 rounded-sm text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <span>
                {mode === 'login' && 'Sign In to Account'}
                {mode === 'register' && 'Complete Registration'}
                {mode === 'forgot' && 'Send Reset Link'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Google Sign In Divider */}
        {mode !== 'forgot' && (
          <div className="space-y-4 pt-5 mt-5 border-t border-white/10">
            <button
              id="auth-google-btn"
              onClick={loginWithGoogle}
              type="button"
              className="w-full bg-[#151515] hover:bg-[#202020] text-white border border-white/15 py-2.5 rounded-sm text-xs font-semibold flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.1 9 5 12 5z"
                />
                <path
                  fill="#4285F4"
                  d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.8s.2-2.1.4-2.8L1.9 6.3C.7 8.7 0 10.8 0 12s.7 3.3 1.9 5.7l3.7-2.9z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.1-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* VIP Customer Fast Access */}
            <div className="pt-2">
              <button
                type="button"
                onClick={loginAsDemoCustomer}
                className="w-full bg-[#151515] hover:bg-[#202020] text-white/70 hover:text-white border border-white/10 py-2 rounded-sm text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <UserIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Instant Guest VIP Preview</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
