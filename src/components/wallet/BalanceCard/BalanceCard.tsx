import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface BalanceCardProps {
  title: string;
  amount: number;
  change: number;
  changePercent: number;
  icon: LucideIcon; // ← Componente LucideIcon
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  title,
  amount,
  change,
  changePercent,
  icon: Icon // ← Renombrado a Icon con mayúscula
}) => {
  const isPositive = change >= 0;
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold mt-2">{formattedAmount}</h3>
        </div>
        <div className="p-3 rounded-full bg-primary-50 text-primary-600">
          <Icon className="h-6 w-6" /> {/* ← Usar como componente */}
        </div>
      </div>
      
      <div className="mt-4 flex items-center">
        {isPositive ? (
          <TrendingUp className="h-4 w-4 text-green-500 mr-2" />
        ) : (
          <TrendingDown className="h-4 w-4 text-red-500 mr-2" />
        )}
        <span className={`text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? '+' : ''}${Math.abs(change).toLocaleString()} ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
        </span>
        <span className="text-xs text-gray-500 ml-2">24h</span>
      </div>
    </div>
  );
};

export default BalanceCard;