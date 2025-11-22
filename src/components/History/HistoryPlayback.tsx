import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Calendar, Clock, User, Package, Truck } from 'lucide-react';
import { mockWorkers, mockEquipment, mockVehicles } from '../../data/mockData';

export const HistoryPlayback: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedEntity, setSelectedEntity] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const allEntities = [
    ...mockWorkers.map(w => ({ ...w, type: 'worker' as const })),
    ...mockEquipment.map(e => ({ ...e, type: 'equipment' as const })),
    ...mockVehicles.map(v => ({ ...v, type: 'vehicle' as const }))
  ];

  const generateMockHistory = () => {
    const points = [];
    const startTime = new Date(selectedDate + 'T08:00:00');
    
    for (let i = 0; i < 480; i += 5) { // Every 5 minutes for 8 hours
      const timestamp = new Date(startTime.getTime() + i * 60 * 1000);
      points.push({
        timestamp,
        position: {
          x: 100 + Math.random() * 600,
          y: 100 + Math.random() * 400
        },
        zone: ['warehouse-a', 'warehouse-b', 'office', 'loading-dock'][Math.floor(Math.random() * 4)]
      });
    }
    
    return points;
  };

  const historyPoints = selectedEntity ? generateMockHistory() : [];
  const maxTime = historyPoints.length - 1;

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setPlaybackTime(0);
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  const getEntityIcon = (type: string) => {
    switch (type) {
      case 'worker': return User;
      case 'equipment': return Package;
      case 'vehicle': return Truck;
      default: return User;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">History Playback</h2>
        <p className="text-sm text-gray-600 mt-1">Review historical movement patterns and paths</p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              Select Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Entity
            </label>
            <select
              value={selectedEntity}
              onChange={(e) => setSelectedEntity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Choose entity to track</option>
              {allEntities.map((entity) => {
                const IconComponent = getEntityIcon(entity.type);
                return (
                  <option key={entity.id} value={entity.id}>
                    {entity.name} ({entity.type})
                  </option>
                );
              })}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Playback Speed
            </label>
            <select
              value={playbackSpeed}
              onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={0.5}>0.5x</option>
              <option value={1}>1x</option>
              <option value={2}>2x</option>
              <option value={4}>4x</option>
              <option value={8}>8x</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Range
            </label>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>08:00 - 16:00</span>
            </div>
          </div>
        </div>

        {/* Playback Controls */}
        {selectedEntity && (
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={handleReset}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
              
              <button
                onClick={handlePlayPause}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              
              <div className="text-sm text-gray-600">
                Speed: {playbackSpeed}x
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>08:00</span>
                <span className="font-medium">
                  {formatTime(480 + (playbackTime * 5))} - {selectedDate}
                </span>
                <span>16:00</span>
              </div>
              
              <div className="relative">
                <input
                  type="range"
                  min={0}
                  max={maxTime}
                  value={playbackTime}
                  onChange={(e) => setPlaybackTime(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Start</span>
                  <span>End</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Playback Visualization */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {selectedEntity ? (
          <div className="relative bg-gray-50 min-h-[600px]">
            {/* Floor Plan Background */}
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-20"
              style={{ 
                backgroundImage: 'url(https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg)',
                backgroundSize: 'cover'
              }}
            ></div>

            {/* Historical Path */}
            {historyPoints.slice(0, playbackTime + 1).map((point, index) => (
              <div key={index}>
                {/* Path line */}
                {index > 0 && (
                  <svg 
                    className="absolute top-0 left-0 w-full h-full pointer-events-none"
                    style={{ zIndex: 1 }}
                  >
                    <line
                      x1={historyPoints[index - 1].position.x}
                      y1={historyPoints[index - 1].position.y}
                      x2={point.position.x}
                      y2={point.position.y}
                      stroke="#3B82F6"
                      strokeWidth="2"
                      
                      opacity="0.6"
                    />
                  </svg>
                )}
                
                {/* Position marker */}
                <div
                  className="absolute w-2 h-2 bg-blue-500 rounded-full opacity-60"
                  style={{
                    left: point.position.x - 4,
                    top: point.position.y - 4,
                    zIndex: 2
                  }}
                ></div>
              </div>
            ))}

            {/* Current Position */}
            {historyPoints[playbackTime] && (
              <div
                className="absolute w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg animate-pulse"
                style={{
                  left: historyPoints[playbackTime].position.x - 8,
                  top: historyPoints[playbackTime].position.y - 8,
                  zIndex: 10
                }}
              >
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-lg text-xs whitespace-nowrap">
                  Current Position
                </div>
              </div>
            )}

            {/* Legend */}
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 space-y-2">
              <h4 className="font-semibold text-gray-900 text-sm">Legend</h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Historical Path</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>Current Position</span>
                </div>
              </div>
            </div>

            {/* Current Zone Info */}
            {historyPoints[playbackTime] && (
              <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
                <div className="text-sm">
                  <p className="font-medium text-gray-900">
                    {allEntities.find(e => e.id === selectedEntity)?.name}
                  </p>
                  <p className="text-gray-600">
                    Zone: {historyPoints[playbackTime].zone}
                  </p>
                  <p className="text-gray-500 text-xs">
                    {historyPoints[playbackTime].timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-12 text-center">
            <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Select Entity and Date</h3>
            <p className="text-gray-500">
              Choose an entity and date to view historical movement patterns
            </p>
          </div>
        )}
      </div>

      {/* Movement Summary */}
      {selectedEntity && historyPoints.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Movement Summary</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{historyPoints.length}</p>
              <p className="text-sm text-gray-600">Total Positions</p>
            </div>
            
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {new Set(historyPoints.map(p => p.zone)).size}
              </p>
              <p className="text-sm text-gray-600">Zones Visited</p>
            </div>
            
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">8h</p>
              <p className="text-sm text-gray-600">Total Duration</p>
            </div>
            
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">
                {Math.round(Math.random() * 2000 + 1000)}m
              </p>
              <p className="text-sm text-gray-600">Distance Traveled</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};