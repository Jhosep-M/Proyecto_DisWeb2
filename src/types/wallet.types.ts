export interface CryptoAsset {
  id: string;
  symbol: string;
  name: string;
  amount: number;
  currentPrice: number;
  valueUSD: number;
  change24h: number;
  allocation: number; // porcentaje en portfolio
  icon: string;
  blockchain: string;
}

export interface Transaction {
  id: string;
  type: 'BUY' | 'SELL' | 'DEPOSIT' | 'WITHDRAWAL';
  assetSymbol: string;
  amount: number;
  price: number;
  total: number;
  timestamp: Date;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  txHash?: string;
}

export interface PortfolioSummary {
  totalValue: number;
  totalChange24h: number;
  totalChangePercent: number;
  availableBalance: number;
  investedAmount: number;
  profitLoss: number;
  profitLossPercent: number;
}

export interface WalletState {
  assets: CryptoAsset[];
  transactions: Transaction[];
  summary: PortfolioSummary;
  isLoading: boolean;
  error: string | null;
}

export interface PriceUpdate {
  symbol: string;
  price: number;
  change24h: number;
}