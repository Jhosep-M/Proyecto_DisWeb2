// QuickActions.tsx - VERSIÓN MEJORADA
import React from 'react';
import { Plus, ArrowUpDown, Download, RefreshCw, TrendingUp, BarChart3 } from 'lucide-react';

export const QuickActions: React.FC = () => {
  const actions = [
    {
      id: 'buy',
      label: 'Comprar',
      icon: <Plus className="h-5 w-5" />,
      color: 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700',
      onClick: () => console.log('Comprar clicked')
    },
    {
      id: 'sell',
      label: 'Vender',
      icon: <ArrowUpDown className="h-5 w-5" />,
      color: 'bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700',
      onClick: () => console.log('Vender clicked')
    },
    {
      id: 'deposit',
      label: 'Depositar',
      icon: <Download className="h-5 w-5" />,
      color: 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700',
      onClick: () => console.log('Depositar clicked')
    },
    {
      id: 'trade',
      label: 'Intercambiar',
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700',
      onClick: () => console.log('Intercambiar clicked')
    }
  ];

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Acciones Rápidas</h3>
        <button 
          onClick={() => window.location.reload()}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
          title="Actualizar datos"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mb-6">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={action.onClick}
            className={`${action.color} text-white p-4 rounded-xl flex flex-col items-center justify-center transition-all duration-200 hover:shadow-md hover:-translate-y-0.5`}
          >
            <div className="mb-2">{action.icon}</div>
            <span className="text-sm font-medium">{action.label}</span>
          </button>
        ))}
      </div>
      
      <div className="pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium text-gray-700">Resumen del Día</h4>
          <BarChart3 className="h-4 w-4 text-gray-400" />
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Trades realizados:</span>
            <div className="flex items-center">
              <span className="font-semibold mr-2">3</span>
              <div className="h-2 w-2 bg-green-500 rounded-full"></div>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Ganancia neta:</span>
            <span className="text-sm font-semibold text-green-600">+$425.50</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Volumen 24h:</span>
            <span className="text-sm font-semibold">$12,450</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Rendimiento:</span>
            <span className="text-sm font-semibold text-green-600">+2.8%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;