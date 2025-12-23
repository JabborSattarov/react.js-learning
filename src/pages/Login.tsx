import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../api/auth';
import type { LoginRequest } from '../types/auth';
import { LogIn } from 'lucide-react';

export const Login: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginRequest>();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: LoginRequest) => {
    setIsLoading(true);
    try {
      
      
      const response = await authApi.login(data);
      console.log(response);
      
      if (response.access_token) {
        login({
          access_token: response.access_token,
          refresh_token: response.refresh_token || '',
          hash: response.hash
        }, response.id);
        navigate('/');
      } else {
        setError(response.message || 'Login failed');
      }
    } catch (err: any) {
        console.error(err)
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 blur-[120px]" />
      </div>

      <div className="w-full max-w-md bg-zinc-900/50 backdrop-blur-xl rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden z-10">
        <div className="p-8">
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-gradient-to-tr from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20 mb-6 group transition-all duration-300 hover:scale-105 hover:rotate-3">
              <LogIn className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h2>
            <p className="text-zinc-400 mt-2 text-sm">Sign in to your dashboard</p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-xl mb-6 text-sm flex items-center animate-pulse">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 ml-1">Username</label>
              <div className="relative group">
                <input
                  {...register('user_login', { required: 'Username is required' })}
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/10 transition-all duration-300 hover:border-zinc-700"
                  placeholder="Enter your username"
                />
              </div>
              {errors.user_login && <p className="text-red-400 text-xs ml-1">{errors.user_login.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 ml-1">Password</label>
              <div className="relative group">
                <input
                  type="password"
                  {...register('user_password', { required: 'Password is required' })}
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/10 transition-all duration-300 hover:border-zinc-700"
                  placeholder="Enter your password"
                />
              </div>
              {errors.user_password && <p className="text-red-400 text-xs ml-1">{errors.user_password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-white text-black font-semibold py-3.5 rounded-xl transition-all duration-300 hover:bg-zinc-200 hover:shadow-lg hover:shadow-white/10 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
              {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-zinc-400 border-t-zinc-800 rounded-full animate-spin"/>
                      <span>Signing in...</span>
                  </div>
              ) : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
