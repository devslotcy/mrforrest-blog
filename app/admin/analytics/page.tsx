/**
 * Admin Analytics Page - Real-time traffic and statistics
 */

import { pool } from '@/lib/db/connection';
import {
  EyeIcon,
  ChartBarIcon,
  GlobeAltIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';
import AnalyticsCharts from '@/components/admin/AnalyticsCharts';

export const dynamic = 'force-dynamic';

async function getAnalyticsData() {
  const connection = await pool.getConnection();

  try {
    // Total views
    const [totalViewsResult]: any = await connection.execute(
      'SELECT COUNT(*) as count FROM page_views'
    );
    const totalViews = totalViewsResult[0].count;

    // Views today
    const [todayViewsResult]: any = await connection.execute(
      'SELECT COUNT(*) as count FROM page_views WHERE DATE(created_at) = CURDATE()'
    );
    const todayViews = todayViewsResult[0].count;

    // Views yesterday (for comparison)
    const [yesterdayViewsResult]: any = await connection.execute(
      'SELECT COUNT(*) as count FROM page_views WHERE DATE(created_at) = DATE_SUB(CURDATE(), INTERVAL 1 DAY)'
    );
    const yesterdayViews = yesterdayViewsResult[0].count;

    // Views this month
    const [monthViewsResult]: any = await connection.execute(
      'SELECT COUNT(*) as count FROM page_views WHERE MONTH(created_at) = MONTH(CURDATE()) AND YEAR(created_at) = YEAR(CURDATE())'
    );
    const monthViews = monthViewsResult[0].count;

    // Views last month (for comparison)
    const [lastMonthViewsResult]: any = await connection.execute(
      'SELECT COUNT(*) as count FROM page_views WHERE MONTH(created_at) = MONTH(DATE_SUB(CURDATE(), INTERVAL 1 MONTH)) AND YEAR(created_at) = YEAR(DATE_SUB(CURDATE(), INTERVAL 1 MONTH))'
    );
    const lastMonthViews = lastMonthViewsResult[0].count;

    // Unique sources count
    const [uniqueSourcesResult]: any = await connection.execute(
      'SELECT COUNT(DISTINCT referrer) as count FROM page_views'
    );
    const uniqueSources = uniqueSourcesResult[0].count;

    // Top pages
    const [topPages]: any = await connection.execute(`
      SELECT path, COUNT(*) as views
      FROM page_views
      GROUP BY path
      ORDER BY views DESC
      LIMIT 10
    `);

    // Views by day (last 30 days)
    const [dailyViews]: any = await connection.execute(`
      SELECT
        DATE(created_at) as date,
        COUNT(*) as views
      FROM page_views
      WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `);

    // Top referrers - clean up localhost for better display
    const [topReferrersRaw]: any = await connection.execute(`
      SELECT
        COALESCE(referrer, 'Direct') as source,
        COUNT(*) as views
      FROM page_views
      GROUP BY referrer
      ORDER BY views DESC
      LIMIT 10
    `);

    // Clean up referrers for display
    const topReferrers = topReferrersRaw.map((ref: any) => {
      let source = ref.source;

      // Clean up localhost references
      if (source.includes('localhost')) {
        source = 'Direct / Development';
      } else if (source !== 'Direct') {
        // Extract domain from URL
        try {
          const url = new URL(source);
          source = url.hostname.replace('www.', '');
        } catch {
          // If URL parsing fails, use as is
        }
      }

      return {
        source,
        views: ref.views
      };
    }).slice(0, 5); // Take top 5 after cleaning

    // Calculate percentage changes
    const todayChange = yesterdayViews > 0
      ? ((todayViews - yesterdayViews) / yesterdayViews * 100).toFixed(1)
      : '0';

    const monthChange = lastMonthViews > 0
      ? ((monthViews - lastMonthViews) / lastMonthViews * 100).toFixed(1)
      : '0';

    return {
      totalViews,
      todayViews,
      yesterdayViews,
      todayChange,
      monthViews,
      lastMonthViews,
      monthChange,
      uniqueSources,
      topPages,
      dailyViews,
      topReferrers,
    };
  } finally {
    connection.release();
  }
}

export default async function AnalyticsPage() {
  const data = await getAnalyticsData();

  const stats = [
    {
      name: 'Total Views',
      value: data.totalViews.toLocaleString(),
      icon: EyeIcon,
      color: 'bg-blue-500',
      change: null,
      subtext: 'All time',
    },
    {
      name: 'Today',
      value: data.todayViews.toLocaleString(),
      icon: ChartBarIcon,
      color: 'bg-green-500',
      change: `${parseFloat(data.todayChange) >= 0 ? '+' : ''}${data.todayChange}%`,
      subtext: 'vs yesterday',
    },
    {
      name: 'This Month',
      value: data.monthViews.toLocaleString(),
      icon: ArrowTrendingUpIcon,
      color: 'bg-purple-500',
      change: `${parseFloat(data.monthChange) >= 0 ? '+' : ''}${data.monthChange}%`,
      subtext: 'vs last month',
    },
    {
      name: 'Traffic Sources',
      value: data.uniqueSources,
      icon: GlobeAltIcon,
      color: 'bg-orange-500',
      change: null,
      subtext: 'Unique referrers',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Analytics</h1>
          <p className="mt-2 text-neutral-600">Real-time traffic and visitor statistics</p>
        </div>
        <div className="text-sm text-neutral-500">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const changeColor = stat.change
            ? parseFloat(stat.change) >= 0
              ? 'text-green-600'
              : 'text-red-600'
            : 'text-neutral-500';

          return (
            <div
              key={stat.name}
              className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-600">{stat.name}</p>
                  <p className="mt-2 text-3xl font-bold text-neutral-900">{stat.value}</p>
                  <p className={`mt-2 text-sm ${changeColor}`}>
                    {stat.change || stat.subtext}
                    {stat.change && <span className="text-neutral-500 ml-1">{stat.subtext}</span>}
                  </p>
                </div>
                <div className={`${stat.color} rounded-lg p-3 flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <AnalyticsCharts dailyViews={data.dailyViews} topReferrers={data.topReferrers} />

      {/* Top Pages Table */}
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">Top Pages</h2>
          <p className="mt-1 text-sm text-neutral-600">Most visited pages on your site</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Rank
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Page
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Views
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Share
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {data.topPages.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-neutral-500">
                    No page views yet. Start browsing your site to collect data!
                  </td>
                </tr>
              ) : (
                data.topPages.map((page: any, index: number) => {
                  const percentage = ((page.views / data.totalViews) * 100).toFixed(1);
                  return (
                    <tr key={page.path} className="hover:bg-neutral-50 transition">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-neutral-900">#{index + 1}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-neutral-900">{page.path}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-neutral-900 font-semibold">
                          {page.views.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-neutral-200 rounded-full h-2 max-w-[200px]">
                            <div
                              className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-neutral-600 font-medium min-w-[50px]">
                            {percentage}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
