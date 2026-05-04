import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

// This is a server component, so we can fetch data directly
export default async function LeaderboardPage() {
  const cookieStore = cookies();
  const supabase = createServerComponentClient({ cookies: () => cookieStore });

  const { data: ambassadors, error } = await supabase
    .from('ambassadors')
    .select('full_name, points')
    .order('points', { ascending: false })
    .limit(100); // Let's show the top 100

  if (error) {
    return <p className="text-red-500">Could not load leaderboard: {error.message}</p>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-red-500">Ambassador Leaderboard</h1>
        
        <div className="bg-gray-800 shadow-lg rounded-lg overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Rank</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Ambassador</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {ambassadors.map((ambassador, index) => (
                <tr key={index} className="hover:bg-gray-700/50">
                  <td className="px-6 py-4 whitespace-nowrap text-lg font-bold">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">{ambassador.full_name || 'Unnamed Ambassador'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-red-400 font-semibold">
                    {ambassador.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {ambassadors.length === 0 && (
          <p className="text-center py-8">The leaderboard is empty. Start completing tasks to earn points!</p>
        )}
      </div>
    </div>
  );
}
