'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

type Role = 'ambassador' | 'admin';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('ambassador');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      if (data.user) {
        // Check the user's role from the database
        const { data: profile, error: profileError } = await supabase
          .from('ambassadors')
          .select('role')
          .eq('id', data.user.id)
          .single();

        if (profileError) {
          setError('Could not find user profile.');
          await supabase.auth.signOut(); // Log out if profile is missing
          return;
        }

        if (role === 'admin' && profile.role === 'admin') {
          router.push('/admin');
        } else if (role === 'ambassador' && profile.role !== 'admin') {
          router.push('/dashboard');
        } else {
          setError(`You do not have permission to log in as ${role}.`);
          await supabase.auth.signOut();
        }
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center">Login</h1>
        
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => setRole('ambassador')}
            className={`px-4 py-2 rounded-md ${role === 'ambassador' ? 'bg-red-600' : 'bg-gray-700'}`}
          >
            Login as Ambassador
          </button>
          <button
            onClick={() => setRole('admin')}
            className={`px-4 py-2 rounded-md ${role === 'admin' ? 'bg-red-600' : 'bg-gray-700'}`}
          >
            Login as Admin
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full px-4 py-2 font-bold text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Login
          </button>
        </form>
        <div className="text-center">
          <a href="#" className="text-sm text-red-400 hover:underline">
            Forgot Password?
          </a>
        </div>
      </div>
    </div>
  );
}
