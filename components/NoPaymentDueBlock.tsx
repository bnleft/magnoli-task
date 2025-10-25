import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { getPreviousMonthName } from '@/lib/utils/monthName';

export const NoPaymentDueBlock: React.FC = () => {
  const previousMonth = getPreviousMonthName();
  const message = `You've paid your ${previousMonth} balance.`;
  
  return (
    <div className="bg-card rounded-xl px-[14px] py-2 shadow-sm flex flex-col justify-between relative h-full">
      <div className="leading-tight">
        <h2 className="text-black text-sm font-medium leading-tight">No Payment Due</h2>
        <p className="text-[#999999] text-sm leading-tight -mt-0.5">{message}</p>
      </div>
      <div className="flex justify-end mt-12">
        <div className="w-15 h-15 rounded-full bg-[#EDEDEE] border-[0.5px] border-[#DDDDDD] flex items-center justify-center">
          <FontAwesomeIcon icon={faCheck} className="text-black text-2xl" />
        </div>
      </div>
    </div>
  );
};

