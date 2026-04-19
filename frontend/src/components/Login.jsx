import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, User, ArrowRight, Loader2, Sparkles, Building2 } from 'lucide-react';

const Login = ({ onLogin, onGuestLogin, isLoading, error }) => {
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(formData.username, formData.password);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 relative overflow-hidden font-sans">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-100 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-[440px] px-6 relative z-10"
      >
        {/* Logo Section */}
        <div className="text-center mb-10 space-y-3">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex p-3 rounded-2xl bg-blue-600 shadow-[0_10px_30px_rgba(37,99,235,0.2)] mb-4"
          >
            <Building2 className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-black tracking-tight text-gray-900 flex items-center justify-center gap-2">
            Urban<span className="text-blue-600">Core</span>
          </h1>
          <p className="text-gray-400 text-sm font-medium tracking-wide">
            ADVANCED REAL ESTATE INTELLIGENCE
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white/90 backdrop-blur-3xl border border-gray-200 rounded-[2rem] p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative group overflow-hidden">
          {/* Accent Line */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-50" />
          
          <div className="mb-8 overflow-hidden">
            <h2 className="text-xl font-bold text-gray-900 mb-1.5 translate-y-0 group-hover:translate-y-[-2px] transition-transform duration-500">Welcome Back</h2>
            <p className="text-xs text-gray-400 font-medium">Access your market analysis terminal.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              {/* Username Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Terminal ID</label>
                <div className="relative group/input">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-gray-400 group-focus-within/input:text-blue-600 transition-colors" />
                  </div>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="block w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500/50 focus:bg-white transition-all shadow-sm"
                    placeholder="Enter username (guest)"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Access Key</label>
                <div className="relative group/input">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-gray-400 group-focus-within/input:text-blue-600 transition-colors" />
                  </div>
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="block w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500/50 focus:bg-white transition-all shadow-sm"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded bg-red-500 flex items-center justify-center shrink-0">
                    <Shield className="w-3 h-3 text-white" />
                  </div>
                  <p className="text-[11px] font-bold text-red-500 uppercase tracking-wide leading-tight">
                    {error}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full relative group/btn h-14 bg-gray-900 text-white overflow-hidden rounded-2xl font-bold text-xs uppercase tracking-[0.2em] transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>Initialize Session</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
              <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
            </button>

            <button
              type="button"
              onClick={onGuestLogin}
              disabled={isLoading}
              className="w-full h-14 border border-gray-200 rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-all"
            >
              Enter as Guest Access
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-blue-500" /> System Ready
            </span>
            <span className="text-[10px] text-gray-400 font-bold hover:text-gray-900 cursor-pointer transition-colors uppercase tracking-widest">
              Forgot Access?
            </span>
          </div>
        </div>

        {/* Footer Info */}
        <p className="mt-10 text-center text-[10px] text-gray-400 font-black uppercase tracking-[0.3em]">
          SECURE PROTOCOL v4.2.0 • URBANCORE GLOBAL
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
