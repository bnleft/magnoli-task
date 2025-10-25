import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { 
  faApple, 
  faAmazon 
} from '@fortawesome/free-brands-svg-icons';
import { 
  faCreditCard, 
  faStore, 
  faBullseye, 
  faWifi, 
  faCoffee 
} from '@fortawesome/free-solid-svg-icons';
import { IconType } from '@/lib/types/transaction';
import { IconName } from '@/lib/constants/icons';
import { COLORS } from '@/lib/constants/colors';

interface TransactionIconProps {
  icon: string;
  iconType: IconType;
  iconColor: string;
}

const iconMap: Record<string, IconDefinition> = {
  [IconName.APPLE]: faApple,
  [IconName.AMAZON]: faAmazon,
  [IconName.CREDIT_CARD]: faCreditCard,
  [IconName.STORE]: faStore,
  [IconName.BULLSEYE]: faBullseye,
  [IconName.WIFI]: faWifi,
  [IconName.COFFEE]: faCoffee,
};

const IconContainer: React.FC<{ 
  iconColor: string; 
  children: React.ReactNode 
}> = ({ iconColor, children }) => {
  const isGradient = iconColor === COLORS.GRADIENT;
  const className = "w-12 h-12 rounded flex items-center justify-center";
  
  if (isGradient) {
    return (
      <div className={`${className} bg-linear-to-br from-purple-400 via-pink-400 to-yellow-400`}>
        {children}
      </div>
    );
  }
  
  return (
    <div className={className} style={{ backgroundColor: iconColor }}>
      {children}
    </div>
  );
};

export const TransactionIcon: React.FC<TransactionIconProps> = ({ icon, iconType, iconColor }) => {
  const iconDefinition = iconMap[icon] || faCreditCard;
  
  return (
    <IconContainer iconColor={iconColor}>
      <FontAwesomeIcon icon={iconDefinition} className="text-white text-2xl" />
    </IconContainer>
  );
};

