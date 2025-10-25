export enum TransactionType {
  CREDIT = "Credit",
  PAYMENT = "Payment",
}

export enum IconType {
  BRAND = "brand",
  SOLID = "solid",
}

export interface Transaction {
  id: string;
  type: TransactionType;
  name: string;
  description: string;
  amount: number;
  date: string;
  pending: boolean;
  authorizedUser?: string;
  status: string;
  cardInfo: string;
  icon: string;
  iconType: IconType;
  iconColor: string;
  cashbackPercent?: number;
}

export interface CardBalance {
  balance: number;
  limit: number;
}

export interface WalletData {
  cardBalance: CardBalance;
  transactions: Transaction[];
}

