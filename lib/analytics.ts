/**
 * Analytics helper functions
 */

import { pool } from './db/connection';

/**
 * Get analytics stats for a specific date range
 */
export async function getAnalyticsStats(startDate?: Date, endDate?: Date) {
  const connection = await pool.getConnection();

  try {
    const dateFilter = startDate && endDate
      ? `WHERE created_at BETWEEN ? AND ?`
      : '';
    const params = startDate && endDate ? [startDate, endDate] : [];

    // Total views
    const [totalResult]: any = await connection.execute(
      `SELECT COUNT(*) as count FROM page_views ${dateFilter}`,
      params
    );

    // Unique paths
    const [uniquePathsResult]: any = await connection.execute(
      `SELECT COUNT(DISTINCT path) as count FROM page_views ${dateFilter}`,
      params
    );

    // Average views per day
    const [avgResult]: any = await connection.execute(
      `SELECT AVG(daily_views) as avg FROM (
        SELECT DATE(created_at) as date, COUNT(*) as daily_views
        FROM page_views
        ${dateFilter}
        GROUP BY DATE(created_at)
      ) as daily_stats`,
      params
    );

    return {
      totalViews: totalResult[0].count,
      uniquePaths: uniquePathsResult[0].count,
      avgViewsPerDay: Math.round(avgResult[0].avg || 0),
    };
  } finally {
    connection.release();
  }
}

/**
 * Get top pages by views
 */
export async function getTopPages(limit: number = 10) {
  const connection = await pool.getConnection();

  try {
    const [results]: any = await connection.execute(
      `SELECT path, COUNT(*) as views
       FROM page_views
       GROUP BY path
       ORDER BY views DESC
       LIMIT ?`,
      [limit]
    );

    return results;
  } finally {
    connection.release();
  }
}

/**
 * Get daily views for the last N days
 */
export async function getDailyViews(days: number = 30) {
  const connection = await pool.getConnection();

  try {
    const [results]: any = await connection.execute(
      `SELECT
        DATE(created_at) as date,
        COUNT(*) as views
       FROM page_views
       WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL ? DAY)
       GROUP BY DATE(created_at)
       ORDER BY date ASC`,
      [days]
    );

    return results;
  } finally {
    connection.release();
  }
}

/**
 * Get traffic sources (referrers)
 */
export async function getTrafficSources(limit: number = 10) {
  const connection = await pool.getConnection();

  try {
    const [results]: any = await connection.execute(
      `SELECT
        COALESCE(referrer, 'Direct') as source,
        COUNT(*) as views
       FROM page_views
       GROUP BY referrer
       ORDER BY views DESC
       LIMIT ?`,
      [limit]
    );

    return results;
  } finally {
    connection.release();
  }
}

/**
 * Get hourly distribution (which hours are busiest)
 */
export async function getHourlyDistribution() {
  const connection = await pool.getConnection();

  try {
    const [results]: any = await connection.execute(
      `SELECT
        HOUR(created_at) as hour,
        COUNT(*) as views
       FROM page_views
       GROUP BY HOUR(created_at)
       ORDER BY hour ASC`
    );

    return results;
  } finally {
    connection.release();
  }
}

/**
 * Get views for a specific path
 */
export async function getPathViews(path: string) {
  const connection = await pool.getConnection();

  try {
    const [result]: any = await connection.execute(
      'SELECT COUNT(*) as count FROM page_views WHERE path = ?',
      [path]
    );

    return result[0].count;
  } finally {
    connection.release();
  }
}

/**
 * Clear old analytics data (older than X days)
 */
export async function cleanOldAnalytics(daysToKeep: number = 90) {
  const connection = await pool.getConnection();

  try {
    const [result]: any = await connection.execute(
      'DELETE FROM page_views WHERE created_at < DATE_SUB(CURDATE(), INTERVAL ? DAY)',
      [daysToKeep]
    );

    return result.affectedRows;
  } finally {
    connection.release();
  }
}
