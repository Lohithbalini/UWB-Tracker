import React, { useEffect, useState } from 'react';
import { FloorPlanUpload } from './FloorPlanUpload';
import { TrackerMap } from './TrackerMap';
import { Upload, Map, Eye, Settings, Image } from 'lucide-react';

const initialFloorPlans = [
  {
    id: '1',
    name: 'Main Warehouse Floor',
    imageUrl: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg',
    width: 800,
    height: 600,
    scale: 10,
    isActive: true
  },
  {
    id: '2',
    name: 'Storage Area Layout',
    imageUrl: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg',
    width: 900,
    height: 700,
    scale: 12,
    isActive: false
  },
  {
    id: '3',
    name: 'Office Complex',
    imageUrl: 'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg',
    width: 1000,
    height: 800,
    scale: 8,
    isActive: false
  }
];

export const LiveTrackingView: React.FC = () => {
  const [showUpload, setShowUpload] = useState(false);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [floorPlans, setFloorPlans] = useState(initialFloorPlans);
  const [selectedFloorPlan, setSelectedFloorPlan] = useState(initialFloorPlans[0]);

    useEffect(() => {
      const saved = localStorage.getItem("FloorPlan");
      if (saved) setFloorPlans(JSON.parse(saved));
    }, []);
  const handleSaveFloorPlan = (newFloorPlan: any) => {
    setFloorPlans(prev => [...prev, newFloorPlan]);
    localStorage.setItem("FloorPlan", JSON.stringify([...floorPlans,newFloorPlan]));
    setSelectedFloorPlan(newFloorPlan);
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowUpload(!showUpload)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Floor Plan</span>
            </button>
            
            <div className="flex items-center space-x-2">
              <Image className="w-4 h-4 text-gray-500" />
              <select
                value={selectedFloorPlan.id}
                onChange={(e) => {
                  const plan = floorPlans.find(p => p.id === e.target.value);
                  if (plan) setSelectedFloorPlan(plan);
                }}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {floorPlans.map(plan => (
                  <option key={plan.id} value={plan.id}>{plan.name}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                  viewMode === 'map' 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Map className="w-4 h-4" />
                <span>Map View</span>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Eye className="w-4 h-4" />
                <span>List View</span>
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Live tracking active</span>
            </div>
            
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Floor Plan Upload */}
      {showUpload && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <FloorPlanUpload 
            onClose={() => setShowUpload(false)} 
            onSave={handleSaveFloorPlan}
          />
        </div>
      )}

      {/* Tracking View */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <TrackerMap viewMode={viewMode} floorPlan={selectedFloorPlan} />
      </div>
    </div>
  );
};