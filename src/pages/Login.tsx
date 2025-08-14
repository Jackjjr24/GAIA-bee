import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TreePine, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signIn(email, password);
      navigate('/');
    } catch (err) {
      setError('Failed to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-ocean-50 via-ocean-100 to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
      <div className="w-full max-w-md relative bg-white/80 dark:bg-gray-900/80 rounded-3xl shadow-2xl p-10 border border-transparent bg-clip-padding backdrop-blur-lg transition-all duration-300 before:content-[''] before:absolute before:inset-0 before:rounded-3xl before:pointer-events-none before:border-2 before:border-gradient-to-r before:from-ocean-400 before:to-cyan-400 before:opacity-40">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-gradient-to-tr from-ocean-200 to-cyan-200 dark:from-ocean-900 dark:to-cyan-900 p-4 rounded-full shadow ring-4 ring-ocean-200 dark:ring-ocean-800 mb-2 flex items-center justify-center animate-fade-in">
            <TreePine size={36} className="text-ocean-600 dark:text-ocean-400" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-800 dark:text-white tracking-tight">GAIA</h1>
          <p className="text-gray-500 dark:text-gray-300 mt-2 text-base">Forest Monitoring System</p>
        </div>
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 text-sm text-center animate-shake">{error}</div>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ocean-400 pointer-events-none z-20">
              <Mail size={18} />
            </span>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 bg-white/70 dark:bg-gray-900/70 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition z-20"
              placeholder="Email"
              autoComplete="username"
            />
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ocean-400 pointer-events-none z-20">
              <Lock size={18} />
            </span>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full pl-10 pr-10 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 bg-white/70 dark:bg-gray-900/70 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition z-20"
              placeholder="Password"
              autoComplete="current-password"
            />
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ocean-600 dark:text-ocean-400 hover:text-ocean-700 dark:hover:text-ocean-300 focus:outline-none transition z-20"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center text-sm text-gray-600 dark:text-gray-300">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(v => !v)}
                className="mr-2 rounded border-gray-300 text-ocean-600 focus:ring-ocean-500"
              />
              Remember me
            </label>
            <a href="#" className="text-sm text-ocean-600 dark:text-ocean-400 hover:underline">Forgot password?</a>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 rounded-xl bg-gradient-to-r from-ocean-600 to-cyan-500 text-white font-semibold hover:scale-105 hover:from-ocean-700 hover:to-cyan-600 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition text-base shadow-lg disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>}
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <hr className="my-8 border-t border-gray-200 dark:border-gray-700" />
        <footer className="text-center text-xs text-gray-400 dark:text-gray-500">
          &copy; {new Date().getFullYear()} GAIA Forest Monitoring System
        </footer>
      </div>
    </div>
  );
};

export default Login;