'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useState, useEffect } from 'react';
import { updateApplicationStatus } from './actions';

type Application = {
  id: number;
  created_at: string;
  full_name: string;
  email: string;
  college_name: string;
  status: string;
};

export default function AdminDashboard() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClientComponentClient();

  useEffect(() => {
    const fetchApplications = async () => {
      const { data, error } = await supabase
        .from('ambassador_applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setApplications(data);
      }
      setLoading(false);
    };

    fetchApplications();
  }, [supabase]);

  const handleStatusUpdate = async (id: number, status: 'approved' | 'rejected') => {
    const originalApplications = [...applications];

    // Optimistically update the UI
    setApplications(apps => apps.map(app => app.id === id ? { ...app, status } : app));

    const result = await updateApplicationStatus(id, status);

    if (!result.success) {
      // Revert the UI if the server action fails
      setApplications(originalApplications);
      alert(`Failed to update status: ${result.error}`);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Loading applications...</div>;
  }

  if (error) {
    return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">Error: {error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>
        <div className="bg-gray-800 shadow-lg rounded-lg overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Applicant</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">College</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Submitted</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {applications.map((app) => (
                <tr key={app.id}>
                  <td className="px-6 py-4">
                    <div className="font-medium">{app.full_name}</div>
                    <div className="text-sm text-gray-400">{app.email}</div>
                  </td>
                  <td className="px-6 py-4">{app.college_name}</td>
                  <td className="px-6 py-4">{new Date(app.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        app.status === 'approved' ? 'bg-green-800 text-green-200' :
                        app.status === 'rejected' ? 'bg-red-800 text-red-200' :
                        'bg-yellow-800 text-yellow-200'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {app.status === 'pending' && (
                      <div className="flex space-x-2">
                        <button onClick={() => handleStatusUpdate(app.id, 'approved')} className="px-3 py-1 text-sm bg-green-600 hover:bg-green-700 rounded">Approve</button>
                        <button onClick={() => handleStatusUpdate(app.id, 'rejected')} className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 rounded">Reject</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
