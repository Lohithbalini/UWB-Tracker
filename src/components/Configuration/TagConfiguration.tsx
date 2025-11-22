import React, { useState } from 'react';
import { Tag, mockTags } from '../../data/mockData';
import { Plus, Edit, Trash2, Battery, User, Package, Truck, Settings, Wifi, Shield } from 'lucide-react';

const iconOptions = [
  { name: 'user', icon: User, label: 'User' },
  { name: 'package', icon: Package, label: 'Package' },
  { name: 'truck', icon: Truck, label: 'Truck' },
  { name: 'settings', icon: Settings, label: 'Settings' },
  { name: 'wifi', icon: Wifi, label: 'Wifi' }
];

const accessLevelOptions = [
  { value: 'public', label: 'Public Access', color: 'bg-green-100 text-green-800' },
  { value: 'restricted', label: 'Restricted Access', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'authorized', label: 'Authorized Only', color: 'bg-red-100 text-red-800' },
  { value: 'emergency', label: 'Emergency Personnel', color: 'bg-purple-100 text-purple-800' }
];

export const TagConfiguration: React.FC = () => {
  const [tags, setTags] = useState<Tag[]>(mockTags);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [editingTag, setEditingTag] = useState<string | null>(null);
  const [newTag, setNewTag] = useState<Partial<Tag & { accessLevel: string }>>({
    name: '',
    type: 'worker',
    icon: 'user',
    batteryLevel: 100,
    isActive: true,
    accessLevel: 'public'
  });

  const handleAddTag = () => {
    if (newTag.name) {
      const tag: Tag = {
        id: `TAG-${String(tags.length + 1).padStart(3, '0')}`,
        name: newTag.name,
        type: newTag.type as 'worker' | 'equipment' | 'vehicle',
        icon: newTag.icon || 'user',
        batteryLevel: newTag.batteryLevel || 100,
        isActive: newTag.isActive !== undefined ? newTag.isActive : true,
        assignedTo: newTag.assignedTo,
        accessLevel: newTag.accessLevel as 'public' | 'restricted' | 'authorized' | 'emergency'
      };
      
      setTags([...tags, tag]);
      setNewTag({
        name: '',
        type: 'worker',
        icon: 'user',
        batteryLevel: 100,
        isActive: true,
        accessLevel: 'public'
      });
      setIsAddingTag(false);
    }
  };

  const handleDeleteTag = (tagId: string) => {
    setTags(tags.filter(tag => tag.id !== tagId));
  };

  const getBatteryColor = (level: number) => {
    if (level > 60) return 'text-green-600';
    if (level > 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'worker': return 'bg-blue-100 text-blue-800';
      case 'equipment': return 'bg-green-100 text-green-800';
      case 'vehicle': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAccessLevelColor = (level: string) => {
    const option = accessLevelOptions.find(opt => opt.value === level);
    return option?.color || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Tag Configuration</h2>
          <p className="text-sm text-gray-600 mt-1">Manage UWB tags and their assignments</p>
        </div>
        <button
          onClick={() => setIsAddingTag(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Tag</span>
        </button>
      </div>

      {/* Add/Edit Tag Form */}
      {(isAddingTag || editingTag) && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {isAddingTag ? 'Add New Tag' : 'Edit Tag'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tag Name
              </label>
              <input
                type="text"
                value={newTag.name}
                onChange={(e) => setNewTag({ ...newTag, name: e.target.value })}
                placeholder="Enter tag name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tag Type
              </label>
              <select
                value={newTag.type}
                onChange={(e) => setNewTag({ ...newTag, type: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="worker">Worker</option>
                <option value="equipment">Equipment</option>
                <option value="vehicle">Vehicle</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Access Level
              </label>
              <select
                value={newTag.accessLevel}
                onChange={(e) => setNewTag({ ...newTag, accessLevel: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {accessLevelOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Icon
              </label>
              <div className="grid grid-cols-5 gap-2">
                {iconOptions.map((option) => {
                  const IconComponent = option.icon;
                  return (
                    <button
                      key={option.name}
                      onClick={() => setNewTag({ ...newTag, icon: option.name })}
                      className={`p-3 border rounded-lg flex items-center justify-center transition-colors ${
                        newTag.icon === option.name
                          ? 'border-blue-500 bg-blue-50 text-blue-600'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </button>
                  );
                })}
              </div>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assigned To (Optional)
              </label>
              <input
                type="text"
                value={newTag.assignedTo || ''}
                onChange={(e) => setNewTag({ ...newTag, assignedTo: e.target.value || undefined })}
                placeholder="Person, equipment, or vehicle name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center space-x-3">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={newTag.isActive}
                  onChange={(e) => setNewTag({ ...newTag, isActive: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Tag is active</span>
              </label>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => {
                  setIsAddingTag(false);
                  setEditingTag(null);
                  setNewTag({
                    name: '',
                    type: 'worker',
                    icon: 'user',
                    batteryLevel: 100,
                    isActive: true,
                    accessLevel: 'public'
                  });
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTag}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {isAddingTag ? 'Add Tag' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tags List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Configured Tags</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tag ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Access Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Battery
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tags.map((tag) => {
                const IconComponent = iconOptions.find(opt => opt.name === tag.icon)?.icon || User;
                
                return (
                  <tr key={tag.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <IconComponent className="w-4 h-4 text-gray-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-900">{tag.id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{tag.name}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full capitalize ${getTypeColor(tag.type)}`}>
                        {tag.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <Shield className="w-4 h-4 text-gray-500" />
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getAccessLevelColor(tag.accessLevel || 'public')}`}>
                          {accessLevelOptions.find(opt => opt.value === (tag.accessLevel || 'public'))?.label || 'Public Access'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-600">
                        {tag.assignedTo || 'Unassigned'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <Battery className={`w-4 h-4 ${getBatteryColor(tag.batteryLevel)}`} />
                        <span className={`text-sm font-medium ${getBatteryColor(tag.batteryLevel)}`}>
                          {tag.batteryLevel}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        tag.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {tag.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => setEditingTag(tag.id)}
                          className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteTag(tag.id)}
                          className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};