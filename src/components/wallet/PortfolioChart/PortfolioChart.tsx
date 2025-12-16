import React from 'react';
import type { CryptoAsset } from '../../../types/wallet.types';

interface PortfolioChartProps {
  data: CryptoAsset[];
}

export const PortfolioChart: React.FC<PortfolioChartProps> = ({ data }) => {
  // Colores para el gráfico
  const colors = [
    '#3B82F6', // blue-500
    '#10B981', // green-500
    '#F59E0B', // yellow-500
    '#EF4444', // red-500
    '#8B5CF6', // purple-500
    '#EC4899', // pink-500
  ];

  // Calcular total para porcentajes
  const total = data.reduce((sum, asset) => sum + asset.valueUSD, 0);

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Distribución del Portfolio</h2>
        <span className="text-sm text-gray-500">Total: ${total.toLocaleString()}</span>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Gráfico de dona */}
        <div className="lg:w-1/2">
          <div className="relative h-64 w-64 mx-auto">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              {data.map((asset, index) => {
                
                const startAngle = index === 0 ? 0 : 
                  data.slice(0, index).reduce((sum, a) => sum + (a.valueUSD / total) * 360, 0);
                const angle = (asset.valueUSD / total) * 360;
                
                // Coordenadas para arco SVG
                const startRad = (startAngle - 90) * Math.PI / 180;
                const endRad = (startAngle + angle - 90) * Math.PI / 180;
                
                const x1 = 50 + 40 * Math.cos(startRad);
                const y1 = 50 + 40 * Math.sin(startRad);
                const x2 = 50 + 40 * Math.cos(endRad);
                const y2 = 50 + 40 * Math.sin(endRad);
                
                const largeArc = angle > 180 ? 1 : 0;
                
                return (
                  <path
                    key={asset.id}
                    d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                    fill={colors[index % colors.length]}
                    className="opacity-80 hover:opacity-100 transition-opacity"
                  />
                );
              })}
              <circle cx="50" cy="50" r="20" fill="white" />
            </svg>
          </div>
        </div>
        
        {/* Leyenda */}
        <div className="lg:w-1/2">
          <div className="space-y-4">
            {data.map((asset, index) => {
              // Calcular porcentaje aquí para usarlo en la leyenda
              const percentage = (asset.valueUSD / total) * 100;
              
              return (
                <div key={asset.id} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div 
                      className="h-4 w-4 rounded-full mr-3"
                      style={{ backgroundColor: colors[index % colors.length] }}
                    />
                    <div>
                      <div className="font-medium">{asset.name}</div>
                      <div className="text-sm text-gray-500">{asset.symbol.toUpperCase()}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${asset.valueUSD.toLocaleString()}</div>
                    <div className="text-sm text-gray-500">
                      {percentage.toFixed(1)}% {/* ← Usar la variable percentage */}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Stats adicionales */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-sm text-blue-700">Mayor holding</div>
                <div className="font-semibold">
                  {data.length > 0 ? data[0].name : 'N/A'}
                </div>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <div className="text-sm text-green-700">Mejor desempeño</div>
                <div className="font-semibold text-green-600">
                  {data.length > 0 
                    ? `${Math.max(...data.map(a => a.change24h)).toFixed(1)}%` 
                    : 'N/A'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioChart;