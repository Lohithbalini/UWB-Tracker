import React from 'react';
import { Zone } from '../../types';

interface ZoneOccupancyChartProps {
  zones: Zone[];
}

export const ZoneOccupancyChart: React.FC<ZoneOccupancyChartProps> = ({ zones }) => {
  return (
    <div className="space-y-4">
      {zones.map((zone) => {
        const occupancyPercentage = zone.maxOccupancy 
          ? (zone.currentOccupancy / zone.maxOccupancy) * 100 
          : 0;
        
        return (
          <div key={zone.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: zone.color }}
                ></div>
                <span className="text-sm font-medium text-gray-900">{zone.name}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-gray-900">
                  {zone.currentOccupancy}
                </span>
                <span className="text-sm text-gray-500">
                  /{zone.maxOccupancy || 'N/A'}
                </span>
              </div>
            </div>
            
            <div className="bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full transition-all duration-500"
                style={{ 
                  width: `${Math.min(occupancyPercentage, 100)}%`,
                  backgroundColor: zone.color
                }}
              ></div>
            </div>
            
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="capitalize">{zone.accessLevel} access</span>
              <span>{Math.round(occupancyPercentage)}% occupied</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};