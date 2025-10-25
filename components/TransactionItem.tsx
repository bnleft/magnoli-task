import { Transaction, TransactionType } from '@/lib/types/transaction';
import { TransactionIcon } from './TransactionIcon';
import { formatTransactionDate } from '@/lib/utils/dateFormat';
import { formatCurrencyWithPrefix } from '@/lib/utils/currency';
import { COLORS } from '@/lib/constants/colors';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';

interface TransactionItemProps {
  transaction: Transaction;
  onClick: () => void;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction, onClick }) => {
  const formattedDate = formatTransactionDate(transaction.date);
  const isPayment = transaction.type === TransactionType.PAYMENT;
  
  return (
    <div 
      onClick={onClick}
      className="flex items-start gap-3 px-[14px] py-2 bg-card hover:bg-gray-50 cursor-pointer transition-colors"
    >
      <div className="self-center">
        <TransactionIcon 
          icon={transaction.icon}
          iconType={transaction.iconType}
          iconColor={transaction.iconColor}
        />
      </div>
      
      <div className="flex-1 min-w-0 flex flex-col gap-0">
        <div className="flex items-center justify-between gap-4 mb-0">
          <h3 className="text-lg font-semibold text-black flex-1 min-w-0 truncate">{transaction.name}</h3>
          <span className="text-lg font-medium text-black shrink-0">
            {formatCurrencyWithPrefix(transaction.amount, isPayment)}
          </span>
        </div>
        
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col text-sm text-gray-500 flex-1 min-w-0">
            {transaction.pending && (
              <span className="truncate">Pending - {transaction.description}</span>
            )}
            {!transaction.pending && (
              <span className="truncate">{transaction.description}</span>
            )}
            <div className="flex items-center gap-1">
              {transaction.authorizedUser && (
                <span className="shrink-0">{transaction.authorizedUser} – </span>
              )}
              <span className="shrink-0">{formattedDate}</span>
            </div>
          </div>
          
          {transaction.cashbackPercent && (
            <span className="text-xs text-gray-500 rounded px-1 mt-1 shrink-0" style={{ backgroundColor: COLORS.BACKGROUND }}>
              {transaction.cashbackPercent}%
            </span>
          )}
        </div>
      </div>
      
      <div className="flex items-center py-1.5">
        <FontAwesomeIcon icon={faChevronRight} className="text-gray-400 text-base shrink-0" />
      </div>
    </div>
  );
};

