'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { WalletData } from '@/lib/types/transaction';
import { CardBalanceBlock } from '@/components/CardBalanceBlock';
import { NoPaymentDueBlock } from '@/components/NoPaymentDueBlock';
import { DailyPointsBlock } from '@/components/DailyPointsBlock';
import { TransactionItem } from '@/components/TransactionItem';
import transactionsData from '@/lib/data/transactions.json';

export default function Home() {
  const [walletData] = useState<WalletData>(transactionsData as WalletData);
  const router = useRouter();

  const handleTransactionClick = (transactionId: string) => {
    router.push(`/transaction/${transactionId}`);
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="max-w-md mx-auto px-4 pt-8">
        {/* Card Balance, Daily Points, and No Payment Due */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex flex-col gap-2">
            <CardBalanceBlock cardBalance={walletData.cardBalance} />
            <DailyPointsBlock />
          </div>
          <div className="flex flex-col">
            <NoPaymentDueBlock />
          </div>
        </div>

        {/* Latest Transactions */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-2 px-[2px]">Latest Transactions</h2>
          <div className="bg-white rounded-xl overflow-hidden shadow-sm">
            {walletData.transactions.slice(0, 10).map((transaction, index) => (
              <div key={transaction.id}>
              <TransactionItem
                transaction={transaction}
                onClick={() => handleTransactionClick(transaction.id)}
              />
                {index < walletData.transactions.slice(0, 10).length - 1 && (
                  <div className="pl-[14px]">
                    <div className="border-b border-[#EEEEEE]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
