import { fetchYieldPools } from '@/lib/api';
import { YieldDashboard } from '@/components/YieldDashboard';

export const dynamic = 'force-dynamic';
export const revalidate = 300; // Revalidate every 5 minutes

export default async function Home() {
  let pools;

  try {
    pools = await fetchYieldPools();
  } catch (error) {
    console.error('Failed to fetch yield pools:', error);
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold mb-2">Failed to load yield data</h1>
          <p className="text-zinc-500 mb-4">Please try refreshing the page</p>
          <a
            href="/"
            className="inline-block px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
          >
            Refresh
          </a>
        </div>
      </div>
    );
  }

  return <YieldDashboard initialPools={pools} />;
}
