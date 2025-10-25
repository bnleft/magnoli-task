/**
 * Calculate daily points based on the current day of the season
 * 
 * Season start dates:
 * - Spring: March 1
 * - Summer: June 1
 * - Autumn/Fall: September 1
 * - Winter: December 1
 * 
 * Formula:
 * - Day 1 of season: 2 points
 * - Day 2 of season: 3 points
 * - Day 3+: 100% of (day - 2) points + 60% of (day - 1) points
 * 
 * Points are rounded and displayed as "K" format if > 1000
 */

import { SEASON_START_MONTHS, POINTS_CONFIG } from '@/lib/constants/points';
import { MILLISECONDS_PER_DAY } from '@/lib/constants/date';

const getSeason = (date: Date): { startMonth: number; startDay: number } => {
  const month = date.getMonth();
  
  // Find the most recent season start
  let startMonth: number = SEASON_START_MONTHS[0];
  for (let i = SEASON_START_MONTHS.length - 1; i >= 0; i--) {
    if (month >= SEASON_START_MONTHS[i]) {
      startMonth = SEASON_START_MONTHS[i];
      break;
    }
  }
  
  return { startMonth, startDay: 1 };
};

const getDayOfSeason = (date: Date): number => {
  // Normalize date to midnight to avoid timezone issues
  const normalizedDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  
  const season = getSeason(normalizedDate);
  const seasonStart = new Date(normalizedDate.getFullYear(), season.startMonth, season.startDay);
  
  // If current date is before the season start in the same year,
  // use the previous year's last season
  if (normalizedDate < seasonStart) {
    const prevSeasonMonth = SEASON_START_MONTHS[SEASON_START_MONTHS.length - 1];
    const prevYear = normalizedDate.getFullYear() - 1;
    const prevSeasonStart = new Date(prevYear, prevSeasonMonth, 1);
    
    const diffTime = normalizedDate.getTime() - prevSeasonStart.getTime();
    const diffDays = Math.floor(diffTime / MILLISECONDS_PER_DAY);
    return diffDays + 1;
  }
  
  const diffTime = normalizedDate.getTime() - seasonStart.getTime();
  const diffDays = Math.floor(diffTime / MILLISECONDS_PER_DAY);
  return diffDays + 1;
};

const calculatePoints = (day: number): number => {
  if (day === 1) return POINTS_CONFIG.DAY_1;
  if (day === 2) return POINTS_CONFIG.DAY_2;
  
  // Use dynamic programming to calculate points
  let prevPrev: number = POINTS_CONFIG.DAY_1;
  let prev: number = POINTS_CONFIG.DAY_2;
  
  for (let i = 3; i <= day; i++) {
    const current = prevPrev + (prev * POINTS_CONFIG.MULTIPLIER_PREV);
    prevPrev = prev;
    prev = current;
  }
  
  return Math.round(prev);
};

const formatPoints = (points: number): string => {
  if (points > POINTS_CONFIG.THRESHOLD_K_FORMAT) {
    return `${Math.round(points / POINTS_CONFIG.THRESHOLD_K_FORMAT)}K`;
  }
  return points.toString();
};

export const getDailyPoints = (date: Date = new Date()): string => {
  const dayOfSeason = getDayOfSeason(date);
  const points = calculatePoints(dayOfSeason);
  return formatPoints(points);
};

