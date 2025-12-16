import React, { useState } from 'react';
import { BalanceCard } from '../../components/wallet/BalanceCard/BalanceCard';
import { AssetTable } from '../../components/wallet/AssetTable/AssetTable';
import { PortfolioChart } from '../../components/wallet/PortfolioChart/PortfolioChart';
import { QuickActions } from '../../components/wallet/QuickActions/QuickActions';
import { usePortfolio } from '../../hooks/usePortfolio';
import type { CryptoAsset } from '../../types/wallet.types';
import { Wallet, TrendingUp, DollarSign, ArrowUpDown, Plus, FileDown } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { portfolio, isLoading, error } = usePortfolio();
  const [selectedAsset, setSelectedAsset] = useState<CryptoAsset | null>(null);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <h3 className="text-red-800 font-medium">Error cargando datos</h3>
        <p className="text-red-600 text-sm mt-1">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Mejorado - Sin sección duplicada */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-gray-900">Resumen del Portfolio</h1>
    <p className="text-gray-600">Análisis detallado de tus inversiones en criptomonedas</p>
        </div>
        
        {/* Acciones del Dashboard (no duplicadas con Sidebar) */}
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <Plus className="h-4 w-4" />
            Nueva Transacción
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <FileDown className="h-4 w-4" />
            Exportar
          </button>
        </div>
      </div>

      {/* Balance Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <BalanceCard
          title="Valor Total"
          amount={portfolio?.summary.totalValue || 0}
          change={portfolio?.summary.totalChange24h || 0}
          changePercent={portfolio?.summary.totalChangePercent || 0}
          icon={Wallet}
        />
        <BalanceCard
          title="Balance Disponible"
          amount={portfolio?.summary.availableBalance || 0}
          change={0}
          changePercent={0}
          icon={DollarSign}
        />
        <BalanceCard
          title="Invertido"
          amount={portfolio?.summary.investedAmount || 0}
          change={0}
          changePercent={0}
          icon={TrendingUp}
        />
        <BalanceCard
          title="Ganancias/Pérdidas"
          amount={portfolio?.summary.profitLoss || 0}
          change={portfolio?.summary.profitLossPercent || 0}
          changePercent={portfolio?.summary.profitLossPercent || 0}
          icon={ArrowUpDown}
        />
      </div>

      {/* Chart and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PortfolioChart data={portfolio?.assets || []} />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>

      {/* Assets Table */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Tus Activos</h2>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            Ver todos →
          </button>
        </div>
        <AssetTable
          assets={portfolio?.assets || []}
          onAssetClick={setSelectedAsset}
        />
      </div>

      {/* Asset Details Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold">{selectedAsset.name}</h3>
                <p className="text-gray-600">{selectedAsset.symbol.toUpperCase()}</p>
              </div>
              <button
                onClick={() => setSelectedAsset(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Precio:</span>
                <span className="font-semibold">
                  ${selectedAsset.currentPrice.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cantidad:</span>
                <span className="font-semibold">{selectedAsset.amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Valor:</span>
                <span className="font-semibold">
                  ${selectedAsset.valueUSD.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">24h cambio:</span>
                <span className={`font-semibold ${selectedAsset.change24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {selectedAsset.change24h >= 0 ? '+' : ''}{selectedAsset.change24h}%
                </span>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button className="flex-1 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700">
                Comprar más
              </button>
              <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50">
                Vender
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;