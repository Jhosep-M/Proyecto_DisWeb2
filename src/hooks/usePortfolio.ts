import { useState, useEffect } from 'react';
import type { WalletState } from '../types/wallet.types';
import { walletAPI } from '../services/api/walletAPI';

interface UsePortfolioOptions {
  forceMock?: boolean;
}

export const usePortfolio = (options?: UsePortfolioOptions) => {
  const [portfolio, setPortfolio] = useState<WalletState | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const forceMock = options?.forceMock;

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setIsLoading(true);
        
        if (forceMock) {
          // Forzar datos mock locales (sin llamar a la API)
          await new Promise(resolve => setTimeout(resolve, 800)); // Simular delay
          setPortfolio(getMockPortfolio());
        } else {
          // Usar la API (que internamente decide si usar mock o real)
          const data = await walletAPI.getPortfolio();
          setPortfolio(data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPortfolio();
  }, [forceMock]);

  return { portfolio, isLoading, error };
};

// Función auxiliar para datos mock (si los necesitas localmente)
const getMockPortfolio = (): WalletState => ({
  assets: [
    {
      id: 'bitcoin',
      symbol: 'btc',
      name: 'Bitcoin',
      amount: 0.5,
      currentPrice: 45000,
      valueUSD: 22500,
      change24h: 2.5,
      allocation: 45,
      icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png',
      blockchain: 'Bitcoin'
    },
    {
      id: 'ethereum',
      symbol: 'eth',
      name: 'Ethereum',
      amount: 3.2,
      currentPrice: 3000,
      valueUSD: 9600,
      change24h: -1.2,
      allocation: 25,
      icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
      blockchain: 'Ethereum'
    },
    {
      id: 'solana',
      symbol: 'sol',
      name: 'Solana',
      amount: 15,
      currentPrice: 100,
      valueUSD: 1500,
      change24h: 5.3,
      allocation: 10,
      icon: 'https://cryptologos.cc/logos/solana-sol-logo.png',
      blockchain: 'Solana'
    }
  ],
  transactions: [],
  summary: {
    totalValue: 33600,
    totalChange24h: 850,
    totalChangePercent: 2.59,
    availableBalance: 5000,
    investedAmount: 28600,
    profitLoss: 2200,
    profitLossPercent: 8.33
  },
  isLoading: false,
  error: null
});