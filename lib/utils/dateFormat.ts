/**
 * Format transaction date
 * - For dates within the last week: show day name (e.g., "Yesterday", "Tuesday")
 * - For older dates: show formatted date (e.g., "10/1/22")
 */

import { DAY_NAMES, MILLISECONDS_PER_DAY } from '@/lib/constants/date';

export const formatTransactionDate = (dateString: string): string => {
  const transactionDate = new Date(dateString);
  const now = new Date();
  
  // Reset time to compare dates only
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const txDate = new Date(transactionDate.getFullYear(), transactionDate.getMonth(), transactionDate.getDate());
  
  const diffTime = today.getTime() - txDate.getTime();
  const diffDays = Math.floor(diffTime / MILLISECONDS_PER_DAY);
  
  if (diffDays === 0) {
    return 'Today';
  } else if (diffDays === 1) {
    return 'Yesterday';
  } else if (diffDays > 1 && diffDays < 7) {
    return DAY_NAMES[transactionDate.getDay()];
  } else {
    // Format as M/D/YY
    const month = transactionDate.getMonth() + 1;
    const day = transactionDate.getDate();
    const year = transactionDate.getFullYear().toString().slice(-2);
    return `${month}/${day}/${year}`;
  }
};

export const formatDetailDate = (dateString: string): string => {
  const date = new Date(dateString);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const year = date.getFullYear().toString().slice(-2);
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  
  return `${month}/${day}/${year}, ${hours}:${minutes}`;
};

