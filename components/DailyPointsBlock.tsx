import { getDailyPoints } from '@/lib/utils/dailyPoints';

export const DailyPointsBlock: React.FC = () => {
  const points = getDailyPoints();
  
  return (
    <div className="bg-card rounded-xl px-[14px] py-2 shadow-sm h-full flex flex-col justify-center">
      <h2 className="text-black text-sm font-medium">Daily Points</h2>
      <p className="text-[#999999] text-sm">{points}</p>
    </div>
  );
};

