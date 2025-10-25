import { CardBalance } from '@/lib/types/transaction';
import { formatCurrency } from '@/lib/utils/currency';

interface CardBalanceBlockProps {
  cardBalance: CardBalance;
}

export const CardBalanceBlock: React.FC<CardBalanceBlockProps> = ({ cardBalance }) => {
  const available = cardBalance.limit - cardBalance.balance;
  
  return (
    <div className="bg-card rounded-xl px-[14px] py-2 shadow-sm h-full">
      <h2 className="text-black text-sm font-medium">Card Balance</h2>
      <p className="text-2xl font-bold text-black">
        {formatCurrency(cardBalance.balance)}
      </p>
      <p className="text-[#999999] text-sm font-medium">
        {formatCurrency(available)} Available
      </p>
    </div>
  );
};

