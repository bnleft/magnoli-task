import Link from 'next/link';
import { formatDetailDate } from '@/lib/utils/dateFormat';
import { formatCurrency, formatCurrencyWithPrefix } from '@/lib/utils/currency';
import { TransactionType } from '@/lib/types/transaction';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import transactionsData from '@/lib/data/transactions.json';

interface TransactionDetailProps {
  params: Promise<{ id: string }>;
}

export default async function TransactionDetail({ params }: TransactionDetailProps) {
  const { id } = await params;
  const transaction = transactionsData.transactions.find(t => t.id === id);

  if (!transaction) {
    return null;
  }

  const isPayment = transaction.type === TransactionType.PAYMENT;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gray-100 pt-4 pb-8">
        <div className="max-w-md mx-auto px-1">
          <Link
            href="/"
            className="text-blue-500 mb-8 flex items-center w-fit"
          >
            <FontAwesomeIcon icon={faChevronLeft} className="text-2xl" />
          </Link>

          {/* Amount */}
          <div className="text-center mb-2">
            <h1 className="text-6xl font-bold text-black">
              {formatCurrencyWithPrefix(transaction.amount, isPayment)}
            </h1>
          </div>

          {/* Transaction Name and Date */}
          <div className="text-center">
            <p className="text-[#999999] text-base">{transaction.name}</p>
            <p className="text-[#999999] text-base">
              {formatDetailDate(transaction.date)}
            </p>
          </div>
        </div>
      </div>

      {/* Transaction Details Card */}
      <div className="max-w-md mx-auto px-4">
        <div className="bg-white rounded-xl px-[14px] py-3 shadow-sm">
          {/* Status */}
          <div className="mb-4">
            <h2 className="text-black text-base font-semibold">
              Status: {transaction.status}
            </h2>
            <p className="text-[#999999] text-base">{transaction.cardInfo}</p>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-200">
            <span className="text-black text-base font-semibold">Total</span>
            <span className="text-black text-base font-semibold">
              {formatCurrency(transaction.amount)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

