import React, { useState } from 'react';
import { X, Lock, KeyRound, AlertCircle, Eye, EyeOff, Zap, ShieldCheck } from 'lucide-react';

interface AdminLoginModalProps {
  correctPasscode: string;
  onSuccess: () => void;
  onClose: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  correctPasscode,
  onSuccess,
  onClose,
}) => {
  const [passcode, setPasscode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isValidPasscode = (val: string) => {
    const clean = val.trim().toLowerCase();
    const correctClean = (correctPasscode || 'admin123').trim().toLowerCase();
    return clean === correctClean;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValidPasscode(passcode)) {
      onSuccess();
    } else {
      setError('Incorrect passcode. Please try again or use the 1-Click Quick Unlock below.');
    }
  };

  const handleQuickUnlock = () => {
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div
        className="relative w-full max-w-md rounded-2xl border border-pink-500/40 bg-black p-6 sm:p-8 shadow-2xl shadow-pink-950/40 animate-in fade-in zoom-in-95"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-login-title"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-zinc-400 hover:text-pink-400 hover:bg-zinc-900 transition-colors cursor-pointer"
          aria-label="Close admin login modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-500/15 border border-pink-500/40 text-pink-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h2 id="admin-login-title" className="text-lg font-bold text-white flex items-center gap-1.5">
              <span>Admin CMS Login</span>
              <span className="text-xs text-pink-400 font-mono">/ Kalkidan</span>
            </h2>
            <p className="text-xs text-zinc-400">Manage portfolio content, projects, bio & message inbox</p>
          </div>
        </div>

        {/* Quick Unlock Banner */}
        <div className="mb-5 p-3.5 rounded-xl border border-pink-500/30 bg-pink-500/10 flex flex-col gap-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-pink-300 font-medium">
              <ShieldCheck className="w-4 h-4 text-pink-400 shrink-0" />
              <span>Verified Administrator: Kalkidan Digafe</span>
            </div>
          </div>
          <p className="text-[11px] text-zinc-300">
            Click below for instant one-click access or enter passcode <code className="text-pink-300 font-mono font-bold bg-black/60 px-1.5 py-0.5 rounded border border-pink-500/30">admin123</code>.
          </p>
          <button
            type="button"
            onClick={handleQuickUnlock}
            className="w-full py-2.5 px-3 rounded-lg bg-pink-500 text-black font-bold text-xs hover:bg-pink-400 transition-all flex items-center justify-center gap-2 shadow-sm shadow-pink-500/30 cursor-pointer"
          >
            <Zap className="w-4 h-4 fill-black" />
            <span>1-Click Instant Admin Unlock</span>
          </button>
        </div>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-zinc-850"></div>
          <span className="flex-shrink mx-3 text-[11px] text-zinc-500 uppercase tracking-wider">or enter passcode</span>
          <div className="flex-grow border-t border-zinc-850"></div>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-pink-500/40 bg-pink-500/15 p-3 text-xs text-pink-200 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-pink-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <label htmlFor="admin-passcode" className="text-xs font-medium text-zinc-300 block">
              Admin Passcode
            </label>
            <div className="relative">
              <input
                id="admin-passcode"
                type={showPassword ? 'text' : 'password'}
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setError(null);
                }}
                placeholder="Enter admin123"
                className="w-full pl-3 pr-10 py-2.5 text-xs rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-pink-500"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-pink-400 cursor-pointer"
                aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-zinc-500 pt-0.5">
              Passcode can be updated at any time inside the Admin Settings tab.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold rounded-lg bg-zinc-900 border border-pink-500/50 text-pink-300 hover:bg-pink-500 hover:text-black transition-colors shadow-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Unlock with Passcode</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
