import React, { useState } from 'react';
import { Zone, mockZones } from '../../data/mockData';
import { Plus, Edit, Trash2, Map, Users } from 'lucide-react';

const accessLevelColors = {
  public: 'bg-green-100 text-green-800',
  restricted: 'bg-yellow-100 text-yellow-800',
  authorized: 'bg-red-100 text-red-800'
};

export const ZoneConfiguration: React.FC = () => {
  const [zones, setZones] = useState<Zone[]>(mockZones);
  const [isAddingZone, setIsAddingZone] = useState(false);
  const [editingZone, setEditingZone] = useState<string | null>(null);
  const [newZone, setNewZone] = useState<Partial<Zone>>({
    name: '',
    color: '#3B82F6',
    accessLevel: 'public',
    coordinates: { x: 0, y: 0, width: 100, height: 100 },
    maxOccupancy: 10,
    currentOccupancy: 0
  });

  const colorOptions = [
    '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316'
  ];

  const handleAddZone = () => {
    if (newZone.name) {
      const zone: Zone = {
        id: `zone-${zones.length + 1}`,
        name: newZone.name,
        color: newZone.color || '#3B82F6',
        accessLevel: newZone.accessLevel as 'public' | 'restricted' | 'authorized',
        coordinates: newZone.coordinates || { x: 0, y: 0, width: 100, height: 100 },
        maxOccupancy: newZone.maxOccupancy,
        currentOccupancy: newZone.currentOccupancy || 0
      };
      
      setZones([...zones, zone]);
      setNewZone({
        name: '',
        color: '#3B82F6',
        accessLevel: 'public',
        coordinates: { x: 0, y: 0, width: 100, height: 100 },
        maxOccupancy: 10,
        currentOccupancy: 0
      });
      setIsAddingZone(false);
    }
  };

  const handleDeleteZone = (zoneId: string) => {
    setZones(zones.filter(zone => zone.id !== zoneId));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Zone Configuration</h2>
          <p className="text-sm text-gray-600 mt-1">Define and manage warehouse zones</p>
        </div>
        <button
          onClick={() => setIsAddingZone(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Zone</span>
        </button>
      </div>

      {/* Add/Edit Zone Form */}
      {(isAddingZone || editingZone) && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {isAddingZone ? 'Add New Zone' : 'Edit Zone'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                value={newZone.maxOccupancy || ''}
                onChange={(e) => setNewZone({ ...newZone, maxOccupancy: parseInt(e.target.value) || undefined })}
                placeholder="Maximum number of people"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Zone Coordinates (pixels on floor plan)
            </label>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">X Position</label>
                <input
                  type="number"
                  value={newZone.coordinates?.x || 0}
                  onChange={(e) => setNewZone({ 
                    ...newZone, 
                    coordinates: { 
                      ...newZone.coordinates!, 
                      x: parseInt(e.target.value) || 0 
                    } 
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Y Position</label>
                <input
                  type="number"
                  value={newZone.coordinates?.y || 0}
                  onChange={(e) => setNewZone({ 
                    ...newZone, 
                    coordinates: { 
                      ...newZone.coordinates!, 
                      y: parseInt(e.target.value) || 0 
                    } 
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Width</label>
                <input
                  type="number"
                  value={newZone.coordinates?.width || 100}
                  onChange={(e) => setNewZone({ 
                    ...newZone, 
                    coordinates: { 
                      ...newZone.coordinates!, 
                      width: parseInt(e.target.value) || 100 
                    } 
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Height</label>
                <input
                  type="number"
                  value={newZone.coordinates?.height || 100}
                  onChange={(e) => setNewZone({ 
                    ...newZone, 
                    coordinates: { 
                      ...newZone.coordinates!, 
                      height: parseInt(e.target.value) || 100 
                    } 
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-end space-x-3 mt-6">
            <button
              onClick={() => {
                setIsAddingZone(false);
                setEditingZone(null);
                setNewZone({
                  name: '',
                  color: '#3B82F6',
                  accessLevel: 'public',
                  coordinates: { x: 0, y: 0, width: 100, height: 100 },
                  maxOccupancy: 10,
                  currentOccupancy: 0
                });
              }}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAddZone}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {isAddingZone ? 'Add Zone' : 'Save Changes'}
            </button>
          </div>
        </div>
      )}

      {/* Zones List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Configured Zones</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {zones.map((zone) => (
            <div key={zone.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: zone.color }}
                  ></div>
                  <h4 className="font-semibold text-gray-900">{zone.name}</h4>
                </div>
                
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setEditingZone(zone.id)}
                    className="p-1 text-gray-400 hover:text-blue-600 rounded hover:bg-blue-50 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteZone(zone.id)}
                    className="p-1 text-gray-400 hover:text-red-600 rounded hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Access Level:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${accessLevelColors[zone.accessLevel]}`}>
                    {zone.accessLevel}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Occupancy:</span>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">
                      {zone.currentOccupancy}/{zone.maxOccupancy || 'N/A'}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Size:</span>
                  <span className="font-medium">
                    {zone.coordinates.width} × {zone.coordinates.height}px
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Position:</span>
                  <span className="font-medium">
                    ({zone.coordinates.x}, {zone.coordinates.y})
                  </span>
                </div>
              </div>
              
              {zone.maxOccupancy && (
                <div className="mt-3">
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${Math.min((zone.currentOccupancy / zone.maxOccupancy) * 100, 100)}%`,
                        backgroundColor: zone.color
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {Math.round((zone.currentOccupancy / zone.maxOccupancy) * 100)}% occupied
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};