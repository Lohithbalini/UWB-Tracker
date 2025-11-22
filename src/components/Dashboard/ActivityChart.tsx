import React from 'react';

export const ActivityChart: React.FC = () => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const data = hours.map(hour => ({
    hour: `${hour.toString().padStart(2, '0')}:00`,
    workers: Math.floor(Math.random() * 30) + 10,
    equipment: Math.floor(Math.random() * 15) + 5,
    vehicles: Math.floor(Math.random() * 8) + 2
  }));

  const maxValue = Math.max(...data.map(d => Math.max(d.workers, d.equipment, d.vehicles)));

  return (
    <div className="h-64">
      <div className="flex items-end justify-between h-48 space-x-1">
        {data.slice(-12).map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center space-y-1">
            <div className="relative w-full flex flex-col justify-end h-full space-y-1">
              <div 
                className="bg-blue-500 rounded-t opacity-80"
                style={{ height: `${(item.workers / maxValue) * 100}%`, minHeight: '2px' }}
                title={`Workers: ${item.workers}`}
              ></div>
              <div 
                className="bg-green-500 rounded-t opacity-80"
                style={{ height: `${(item.equipment / maxValue) * 100}%`, minHeight: '2px' }}
                title={`Equipment: ${item.equipment}`}
              ></div>
              <div 
                className="bg-purple-500 rounded-t opacity-80"
                style={{ height: `${(item.vehicles / maxValue) * 100}%`, minHeight: '2px' }}
                title={`Vehicles: ${item.vehicles}`}
              ></div>
            </div>
            <span className="text-xs text-gray-500 transform -rotate-45 origin-center">
              {item.hour}
            </span>
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-center space-x-6 mt-4">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded"></div>
          <span className="text-sm text-gray-600">Workers</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span className="text-sm text-gray-600">Equipment</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-purple-500 rounded"></div>
          <span className="text-sm text-gray-600">Vehicles</span>
        </div>
      </div>
    </div>
  );
};