'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

export default function ApplyPage() {
  const [formData, setFormData] = useState({
    full_name: '',
    college_name: '',
    city: '',
    email: '',
    role_preference: 'Campus Lead',
    linkedin_profile: '',
    instagram_handle: '',
    why_join: '',
    student_reach: '<100',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setLoading(true);

    try {
      const { error } = await supabase.from('ambassador_applications').insert([
        {
          full_name: formData.full_name,
          college_name: formData.college_name,
          city: formData.city,
          email: formData.email,
          role_preference: formData.role_preference,
          linkedin_profile: formData.linkedin_profile,
          instagram_handle: formData.instagram_handle,
          why_join: formData.why_join,
          student_reach: formData.student_reach,
        },
      ]);

      if (error) {
        setError(`Submission failed: ${error.message}`);
      } else {
        setSuccess(true);
        setFormData({
            full_name: '',
            college_name: '',
            city: '',
            email: '',
            role_preference: 'Campus Lead',
            linkedin_profile: '',
            instagram_handle: '',
            why_join: '',
            student_reach: '<100',
        });
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="w-full max-w-2xl p-8 space-y-6 bg-gray-800 rounded-lg shadow-lg">
        <div className="text-center">
            <h1 className="text-3xl font-bold">Ambassador Application</h1>
            <p className="text-gray-400">Join the Student Tribe movement!</p>
        </div>

        {success ? (
          <div className="p-4 text-center bg-green-900/50 border border-green-700 rounded-md">
            <h3 className="font-bold text-green-400">Application Submitted!</h3>
            <p>Thank you for applying. We have received your application and will get back to you soon.</p>
            <Link href="/login" className="inline-block mt-4 text-red-400 hover:underline">
              Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium">Full Name</label>
                    <input type="text" name="full_name" value={formData.full_name} onChange={handleChange} required className="w-full input" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full input" />
                </div>
                <div>
                    <label className="block text-sm font-medium">College Name</label>
                    <input type="text" name="college_name" value={formData.college_name} onChange={handleChange} required className="w-full input" />
                </div>
                <div>
                    <label className="block text-sm font-medium">City</label>
                    <input type="text" name="city" value={formData.city} onChange={handleChange} required className="w-full input" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Role Preference</label>
                    <select name="role_preference" value={formData.role_preference} onChange={handleChange} required className="w-full input">
                        <option>Campus Lead</option>
                        <option>Brand Guru</option>
                        <option>Media Lead</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium">How many students can you reach?</label>
                    <select name="student_reach" value={formData.student_reach} onChange={handleChange} required className="w-full input">
                        <option>&lt;100</option>
                        <option>100-500</option>
                        <option>500-1000</option>
                        <option>1000+</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium">LinkedIn Profile URL</label>
                    <input type="url" name="linkedin_profile" value={formData.linkedin_profile} onChange={handleChange} className="w-full input" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Instagram Handle</label>
                    <input type="text" name="instagram_handle" value={formData.instagram_handle} onChange={handleChange} className="w-full input" />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium">Why do you want to join?</label>
                <textarea name="why_join" value={formData.why_join} onChange={handleChange} required rows={4} className="w-full input"></textarea>
            </div>
            
            {error && <p className="text-red-500 text-sm">{error}</p>}
            
            <button type="submit" disabled={loading} className="w-full btn-primary">
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        )}
         <div className="text-center">
          <Link href="/login" className="text-sm text-red-400 hover:underline">
            Already have an account? Login
          </Link>
        </div>
      </div>
    </div>
  );
}

// Add this to your globals.css or a new CSS file imported into your layout
/*
.input {
    background-color: #374151;
    border: 1px solid #4B5563;
    color: white;
    padding: 0.5rem 0.75rem;
    border-radius: 0.375rem;
    outline: none;
}
.input:focus {
    ring: 2px;
    ring-color: #F87171;
    border-color: #EF4444;
}
.btn-primary {
    padding: 0.75rem 1rem;
    font-weight: bold;
    color: white;
    background-color: #DC2626;
    border-radius: 0.375rem;
    transition: background-color 0.2s;
}
.btn-primary:hover {
    background-color: #B91C1C;
}
.btn-primary:disabled {
    background-color: #4B5563;
    cursor: not-allowed;
}
*/
