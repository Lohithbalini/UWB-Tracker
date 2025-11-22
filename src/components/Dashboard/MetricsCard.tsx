import React from 'react';
import { DivideIcon as LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface MetricsCardProps {
  title: string;
  value: string;
  total: number;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'purple' | 'red' | 'yellow';
  trend?: number;
}

const colorClasses = {
  blue: 'bg-blue-500 text-blue-600 bg-blue-50',
  green: 'bg-green-500 text-green-600 bg-green-50',
  purple: 'bg-purple-500 text-purple-600 bg-purple-50',
  red: 'bg-red-500 text-red-600 bg-red-50',
  yellow: 'bg-yellow-500 text-yellow-600 bg-yellow-50'
};

export const MetricsCard: React.FC<MetricsCardProps> = ({
  title,
  value,
  total,
  icon: Icon,
  color,
  trend
}) => {
  const [bgColor, textColor, lightBg] = colorClasses[color].split(' ');

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className={`p-3 rounded-lg ${lightBg}`}>
          <Icon className={`w-6 h-6 ${textColor}`} />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 ${
            trend > 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            {trend > 0 ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span className="text-sm font-medium">{Math.abs(trend)}%</span>
          </div>
        )}
      </div>
      
      <div className="mt-4">
        <h3 className="text-2xl font-bold text-gray-900">
          {value}
          <span className="text-sm font-normal text-gray-500 ml-1">/ {total}</span>
        </h3>
        <p className="text-sm text-gray-600 mt-1">{title}</p>
      </div>
      
      <div className="mt-4">
        <div className="bg-gray-200 rounded-full h-2">
          <div 
            className={`${bgColor} h-2 rounded-full transition-all duration-500`}
            style={{ width: `${(parseInt(value) / total) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};