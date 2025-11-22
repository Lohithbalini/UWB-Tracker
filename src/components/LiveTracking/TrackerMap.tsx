import React, { useState, useEffect } from 'react';
import { Users, Package, Truck, MapPin, Clock, Plus, Save, X, Square } from 'lucide-react';
import { mockWorkers, mockEquipment, mockVehicles } from '../../data/mockData';

interface Zone {
  id: string;
  name: string;
  color: string;
  coordinates: { x: number; y: number; width: number; height: number };
  accessLevel: 'public' | 'restricted' | 'authorized';
  maxOccupancy?: number;
  currentOccupancy: number;
}

interface TrackerMapProps {
  viewMode: 'map' | 'list';
  floorPlan: {
    id: string;
    name: string;
    imageUrl: string;
    width: number;
    height: number;
    scale: number;
    isActive: boolean;
  };
}

export const TrackerMap: React.FC<TrackerMapProps> = ({ viewMode, floorPlan }) => {
  const [selectedEntity, setSelectedEntity] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [workers, setWorkers] = useState(mockWorkers);
  const [equipment, setEquipment] = useState(mockEquipment);
  const [vehicles, setVehicles] = useState(mockVehicles);
  const [zones, setZones] = useState<Zone[]>([]);
  const [isCreatingZone, setIsCreatingZone] = useState(false);
  const [zoneStart, setZoneStart] = useState<{ x: number; y: number } | null>(null);
  const [zoneEnd, setZoneEnd] = useState<{ x: number; y: number } | null>(null);
  const [showZoneForm, setShowZoneForm] = useState(false);
  const [newZone, setNewZone] = useState({
    name: '',
    color: '#3B82F6',
    accessLevel: 'public' as 'public' | 'restricted' | 'authorized',
    maxOccupancy: 10
  });

  const colorOptions = [
    '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316'
  ];

  // Simulate real-time movement
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
      
      // Update worker positions with random movement
      setWorkers(prev => prev.map(worker => ({
        ...worker,
        position: {
          x: Math.max(50, Math.min(750, worker.position.x + (Math.random() - 0.5) * 20)),
          y: Math.max(50, Math.min(550, worker.position.y + (Math.random() - 0.5) * 20))
        },
        lastSeen: new Date()
      })));

      // Update equipment positions occasionally
      if (Math.random() > 0.7) {
        setEquipment(prev => prev.map(eq => ({
          ...eq,
          position: {
            x: Math.max(50, Math.min(750, eq.position.x + (Math.random() - 0.5) * 10)),
            y: Math.max(50, Math.min(550, eq.position.y + (Math.random() - 0.5) * 10))
          }
        })));
      }

      // Update vehicle positions
      if (Math.random() > 0.8) {
        setVehicles(prev => prev.map(vehicle => ({
          ...vehicle,
          position: {
            x: Math.max(50, Math.min(750, vehicle.position.x + (Math.random() - 0.5) * 15)),
            y: Math.max(50, Math.min(550, vehicle.position.y + (Math.random() - 0.5) * 15))
          },
          status: Math.random() > 0.5 ? 'moving' : 'parked'
        })));
      }
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isCreatingZone) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (!zoneStart) {
      setZoneStart({ x, y });
    } else {
      setZoneEnd({ x, y });
      setShowZoneForm(true);
    }
  };

  const handleSaveZone = () => {
    if (zoneStart && zoneEnd && newZone.name) {
      const zone: Zone = {
        id: `zone-${Date.now()}`,
        name: newZone.name,
        color: newZone.color,
        coordinates: {
          x: Math.min(zoneStart.x, zoneEnd.x),
          y: Math.min(zoneStart.y, zoneEnd.y),
          width: Math.abs(zoneEnd.x - zoneStart.x),
          height: Math.abs(zoneEnd.y - zoneStart.y)
        },
        accessLevel: newZone.accessLevel,
        maxOccupancy: newZone.maxOccupancy,
        currentOccupancy: 0
      };

      setZones(prev => [...prev, zone]);
      resetZoneCreation();
    }
  };

  const resetZoneCreation = () => {
    setIsCreatingZone(false);
    setZoneStart(null);
    setZoneEnd(null);
    setShowZoneForm(false);
    setNewZone({
      name: '',
      color: '#3B82F6',
      accessLevel: 'public',
      maxOccupancy: 10
    });
  };

  const deleteZone = (zoneId: string) => {
    setZones(prev => prev.filter(zone => zone.id !== zoneId));
  };

  if (viewMode === 'list') {
    return (
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Workers */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Workers</h3>
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                {workers.length}
              </span>
            </div>
            
            <div className="space-y-2">
              {workers.map(worker => (
                <div 
                  key={worker.id}
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => setSelectedEntity(worker.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{worker.name}</p>
                      <p className="text-sm text-gray-500">{worker.department}</p>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${
                      worker.status === 'active' ? 'bg-green-500' : 
                      worker.status === 'alert' ? 'bg-red-500' : 'bg-gray-400'
                    }`}></div>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
                    <span>Zone: {worker.zone}</span>
                    <span>{Math.floor((Date.now() - worker.lastSeen.getTime()) / 60000)}m ago</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Package className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">Equipment</h3>
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                {equipment.length}
              </span>
            </div>
            
            <div className="space-y-2">
              {equipment.map(eq => (
                <div 
                  key={eq.id}
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{eq.name}</p>
                      <p className="text-sm text-gray-500 capitalize">{eq.type}</p>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${
                      eq.status === 'operational' ? 'bg-green-500' : 
                      eq.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}></div>
                  </div>
                  <div className="mt-2 text-sm text-gray-500">
                    <span>Zone: {eq.zone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Vehicles */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Truck className="w-5 h-5 text-purple-600" />
              <h3 className="text-lg font-semibold text-gray-900">Vehicles</h3>
              <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
                {vehicles.length}
              </span>
            </div>
            
            <div className="space-y-2">
              {vehicles.map(vehicle => (
                <div 
                  key={vehicle.id}
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{vehicle.name}</p>
                      <p className="text-sm text-gray-500 capitalize">{vehicle.type}</p>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${
                      vehicle.status === 'moving' ? 'bg-green-500' : 
                      vehicle.status === 'parked' ? 'bg-blue-500' : 'bg-yellow-500'
                    }`}></div>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
                    <span>Zone: {vehicle.zone}</span>
                    {vehicle.batteryLevel && (
                      <span>Battery: {vehicle.batteryLevel}%</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Zone Creation Controls */}
      <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 z-20">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsCreatingZone(!isCreatingZone)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              isCreatingZone 
                ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
            }`}
          >
            {isCreatingZone ? <X className="w-4 h-4" /> : <Square className="w-4 h-4" />}
            <span className="text-sm font-medium">
              {isCreatingZone ? 'Cancel Zone' : 'Create Zone'}
            </span>
          </button>
          
          {zones.length > 0 && (
            <span className="text-sm text-gray-600">
              {zones.length} zone{zones.length !== 1 ? 's' : ''} created
            </span>
          )}
        </div>
        
        {isCreatingZone && (
          <div className="mt-3 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              {!zoneStart ? 'Click to set the first corner' : 'Click to set the second corner'}
            </p>
          </div>
        )}
      </div>

      {/* Zone Form Modal */}
      {showZoneForm && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30">
          <div className="bg-white rounded-lg shadow-xl p-6 w-96">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Zone</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Zone Name
                </label>
                <input
                  type="text"
                  value={newZone.name}
                  onChange={(e) => setNewZone({ ...newZone, name: e.target.value })}
                  placeholder="Enter zone name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Access Level
                </label>
                <select
                  value={newZone.accessLevel}
                  onChange={(e) => setNewZone({ ...newZone, accessLevel: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="public">Public</option>
                  <option value="restricted">Restricted</option>
                  <option value="authorized">Authorized Only</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Zone Color
                </label>
                <div className="flex items-center space-x-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      onClick={() => setNewZone({ ...newZone, color })}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        newZone.color === color ? 'border-gray-400 scale-110' : 'border-gray-200'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Occupancy
                </label>
                <input
                  type="number"
                  value={newZone.maxOccupancy}
                  onChange={(e) => setNewZone({ ...newZone, maxOccupancy: parseInt(e.target.value) || 10 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex items-center justify-end space-x-3 mt-6">
              <button
                onClick={resetZoneCreation}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveZone}
                disabled={!newZone.name.trim()}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-4 h-4" />
                <span>Save Zone</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Map Container */}
      <div 
        className={`relative bg-gray-50 min-h-[600px] overflow-hidden ${
          isCreatingZone ? 'cursor-crosshair' : 'cursor-default'
        }`}
        onClick={handleMapClick}
      >
        {/* Floor Plan Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ 
            backgroundImage: `url(${floorPlan.imageUrl})`,
            backgroundSize: 'cover'
          }}
        ></div>

        {/* Created Zones */}
        {zones.map(zone => (
          <div key={zone.id} className="relative">
            <div
              className="absolute border-2 border-dashed opacity-60 hover:opacity-80 transition-opacity"
              style={{
                left: zone.coordinates.x,
                top: zone.coordinates.y,
                width: zone.coordinates.width,
                height: zone.coordinates.height,
                borderColor: zone.color,
                backgroundColor: `${zone.color}20`
              }}
            >
              <div 
                className="absolute top-2 left-2 px-2 py-1 rounded text-xs font-medium text-white flex items-center space-x-2"
                style={{ backgroundColor: zone.color }}
              >
                <span>{zone.name}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteZone(zone.id);
                  }}
                  className="hover:bg-white hover:bg-opacity-20 rounded p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Zone Creation Preview */}
        {isCreatingZone && zoneStart && zoneEnd && (
          <div
            className="absolute border-2 border-dashed border-blue-500 bg-blue-500 bg-opacity-20"
            style={{
              left: Math.min(zoneStart.x, zoneEnd.x),
              top: Math.min(zoneStart.y, zoneEnd.y),
              width: Math.abs(zoneEnd.x - zoneStart.x),
              height: Math.abs(zoneEnd.y - zoneStart.y)
            }}
          />
        )}

        {/* Zone Creation Start Point */}
        {isCreatingZone && zoneStart && !zoneEnd && (
          <div
            className="absolute w-2 h-2 bg-blue-500 rounded-full"
            style={{
              left: zoneStart.x - 4,
              top: zoneStart.y - 4
            }}
          />
        )}

        {/* Workers */}
        {workers.map(worker => (
          <div
            key={worker.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-1000"
            style={{ left: worker.position.x, top: worker.position.y }}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedEntity(worker.id);
            }}
          >
            <div className={`w-4 h-4 rounded-full border-2 border-white shadow-lg transition-colors ${
              worker.status === 'active' ? 'bg-green-500' : 
              worker.status === 'alert' ? 'bg-red-500' : 'bg-gray-400'
            }`}>
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-lg text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                {worker.name}
              </div>
            </div>
            <div className="absolute w-2 h-2 bg-green-300 rounded-full opacity-50 animate-ping"></div>
          </div>
        ))}

        {/* Equipment */}
        {equipment.map(eq => (
          <div
            key={eq.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-1000"
            style={{ left: eq.position.x, top: eq.position.y }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`w-5 h-5 rounded border-2 border-white shadow-lg transition-colors ${
              eq.status === 'operational' ? 'bg-green-500' : 
              eq.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
            }`}>
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-lg text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                {eq.name}
              </div>
            </div>
          </div>
        ))}

        {/* Vehicles */}
        {vehicles.map(vehicle => (
          <div
            key={vehicle.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-1000"
            style={{ left: vehicle.position.x, top: vehicle.position.y }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`w-6 h-4 rounded border-2 border-white shadow-lg transition-colors ${
              vehicle.status === 'moving' ? 'bg-green-500' : 
              vehicle.status === 'parked' ? 'bg-blue-500' : 'bg-yellow-500'
            }`}>
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-lg text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                {vehicle.name}
              </div>
            </div>
            {vehicle.status === 'moving' && (
              <div className="absolute w-3 h-3 bg-green-400 rounded-full opacity-60 animate-pulse"></div>
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 space-y-3">
        <h4 className="font-semibold text-gray-900 text-sm">Legend</h4>
        <div className="space-y-2 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Active/Moving</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span>Maintenance/Charging</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-3 bg-blue-500 rounded"></div>
            <span>Parked Vehicle</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>Alert/Offline</span>
          </div>
        </div>
        <div className="pt-2 border-t border-gray-200">
          <p className="text-xs text-gray-500">Floor Plan: {floorPlan.name}</p>
          {zones.length > 0 && (
            <p className="text-xs text-gray-500">{zones.length} custom zones</p>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>Last updated: {lastUpdate.toLocaleTimeString()}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            <span>{workers.length + equipment.length + vehicles.length} tracked</span>
          </div>
        </div>
      </div>
    </div>
  );
};