/**
 * Format a number as currency
 */
export const formatCurrency = (amount: number): string => {
  return `$${amount.toFixed(2)}`;
};

/**
 * Format currency with a prefix for payments
 */
export const formatCurrencyWithPrefix = (amount: number, isPayment: boolean): string => {
  const prefix = isPayment ? '+' : '';
  return `${prefix}${formatCurrency(amount)}`;
};

