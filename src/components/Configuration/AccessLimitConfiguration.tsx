import React, { useState } from 'react';
import { Shield, User, Clock, MapPin, Plus, Edit, Trash2 } from 'lucide-react';

interface AccessRule {
  id: string;
  name: string;
  userGroups: string[];
  allowedZones: string[];
  timeRestrictions: {
    days: string[];
    startTime: string;
    endTime: string;
  };
  isActive: boolean;
}

const mockAccessRules: AccessRule[] = [
  {
    id: '1',
    name: 'Standard Workers',
    userGroups: ['warehouse-staff', 'logistics'],
    allowedZones: ['warehouse-a', 'warehouse-b', 'loading-dock'],
    timeRestrictions: {
      days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
      startTime: '08:00',
      endTime: '18:00'
    },
    isActive: true
  },
  {
    id: '2',
    name: 'Management Access',
    userGroups: ['management', 'supervisors'],
    allowedZones: ['office', 'warehouse-a', 'warehouse-b', 'loading-dock'],
    timeRestrictions: {
      days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
      startTime: '00:00',
      endTime: '23:59'
    },
    isActive: true
  },
  {
    id: '3',
    name: 'Night Shift Security',
    userGroups: ['security'],
    allowedZones: ['office', 'warehouse-a', 'warehouse-b', 'loading-dock'],
    timeRestrictions: {
      days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
      startTime: '22:00',
      endTime: '06:00'
    },
    isActive: true
  }
];

const dayOptions = [
  { value: 'monday', label: 'Mon' },
  { value: 'tuesday', label: 'Tue' },
  { value: 'wednesday', label: 'Wed' },
  { value: 'thursday', label: 'Thu' },
  { value: 'friday', label: 'Fri' },
  { value: 'saturday', label: 'Sat' },
  { value: 'sunday', label: 'Sun' }
];

const userGroupOptions = [
  'warehouse-staff', 'logistics', 'management', 'supervisors', 'security', 'maintenance', 'visitors'
];

const zoneOptions = [
  'warehouse-a', 'warehouse-b', 'office', 'loading-dock', 'storage', 'break-room', 'parking'
];

export const AccessLimitConfiguration: React.FC = () => {
  const [accessRules, setAccessRules] = useState<AccessRule[]>(mockAccessRules);
  const [isAddingRule, setIsAddingRule] = useState(false);
  const [editingRule, setEditingRule] = useState<string | null>(null);
  const [newRule, setNewRule] = useState<Partial<AccessRule>>({
    name: '',
    userGroups: [],
    allowedZones: [],
    timeRestrictions: {
      days: [],
      startTime: '09:00',
      endTime: '17:00'
    },
    isActive: true
  });

  const handleAddRule = () => {
    if (newRule.name && newRule.userGroups?.length && newRule.allowedZones?.length) {
      const rule: AccessRule = {
        id: `rule-${accessRules.length + 1}`,
        name: newRule.name,
        userGroups: newRule.userGroups,
        allowedZones: newRule.allowedZones,
        timeRestrictions: newRule.timeRestrictions!,
        isActive: newRule.isActive !== undefined ? newRule.isActive : true
      };
      
      setAccessRules([...accessRules, rule]);
      setNewRule({
        name: '',
        userGroups: [],
        allowedZones: [],
        timeRestrictions: {
          days: [],
          startTime: '09:00',
          endTime: '17:00'
        },
        isActive: true
      });
      setIsAddingRule(false);
    }
  };

  const handleDeleteRule = (ruleId: string) => {
    setAccessRules(accessRules.filter(rule => rule.id !== ruleId));
  };

  const toggleRuleStatus = (ruleId: string) => {
    setAccessRules(accessRules.map(rule => 
      rule.id === ruleId ? { ...rule, isActive: !rule.isActive } : rule
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Access Control Configuration</h2>
          <p className="text-sm text-gray-600 mt-1">Define access rules and restrictions for different user groups</p>
        </div>
        <button
          onClick={() => setIsAddingRule(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Access Rule</span>
        </button>
      </div>

      {/* Add/Edit Rule Form */}
      {(isAddingRule || editingRule) && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {isAddingRule ? 'Add New Access Rule' : 'Edit Access Rule'}
          </h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rule Name
              </label>
              <input
                type="text"
                value={newRule.name}
                onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                placeholder="Enter rule name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                User Groups
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {userGroupOptions.map((group) => (
                  <label key={group} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={newRule.userGroups?.includes(group) || false}
                      onChange={(e) => {
                        const updatedGroups = e.target.checked
                          ? [...(newRule.userGroups || []), group]
                          : (newRule.userGroups || []).filter(g => g !== group);
                        setNewRule({ ...newRule, userGroups: updatedGroups });
                      }}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700 capitalize">
                      {group.replace('-', ' ')}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Allowed Zones
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {zoneOptions.map((zone) => (
                  <label key={zone} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={newRule.allowedZones?.includes(zone) || false}
                      onChange={(e) => {
                        const updatedZones = e.target.checked
                          ? [...(newRule.allowedZones || []), zone]
                          : (newRule.allowedZones || []).filter(z => z !== zone);
                        setNewRule({ ...newRule, allowedZones: updatedZones });
                      }}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700 capitalize">
                      {zone.replace('-', ' ')}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time Restrictions
              </label>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-2">Allowed Days</label>
                  <div className="flex space-x-2">
                    {dayOptions.map((day) => (
                      <label key={day.value} className="flex flex-col items-center">
                        <input
                          type="checkbox"
                          checked={newRule.timeRestrictions?.days.includes(day.value) || false}
                          onChange={(e) => {
                            const updatedDays = e.target.checked
                              ? [...(newRule.timeRestrictions?.days || []), day.value]
                              : (newRule.timeRestrictions?.days || []).filter(d => d !== day.value);
                            setNewRule({ 
                              ...newRule, 
                              timeRestrictions: { 
                                ...newRule.timeRestrictions!, 
                                days: updatedDays 
                              } 
                            });
                          }}
                          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <span className="text-xs text-gray-600 mt-1">{day.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Start Time</label>
                    <input
                      type="time"
                      value={newRule.timeRestrictions?.startTime || '09:00'}
                      onChange={(e) => setNewRule({ 
                        ...newRule, 
                        timeRestrictions: { 
                          ...newRule.timeRestrictions!, 
                          startTime: e.target.value 
                        } 
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">End Time</label>
                    <input
                      type="time"
                      value={newRule.timeRestrictions?.endTime || '17:00'}
                      onChange={(e) => setNewRule({ 
                        ...newRule, 
                        timeRestrictions: { 
                          ...newRule.timeRestrictions!, 
                          endTime: e.target.value 
                        } 
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={newRule.isActive}
                  onChange={(e) => setNewRule({ ...newRule, isActive: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Rule is active</span>
              </label>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    setIsAddingRule(false);
                    setEditingRule(null);
                    setNewRule({
                      name: '',
                      userGroups: [],
                      allowedZones: [],
                      timeRestrictions: {
                        days: [],
                        startTime: '09:00',
                        endTime: '17:00'
                      },
                      isActive: true
                    });
                  }}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddRule}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {isAddingRule ? 'Add Rule' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Access Rules List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Access Rules</h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {accessRules.map((rule) => (
            <div key={rule.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <h4 className="text-lg font-semibold text-gray-900">{rule.name}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      rule.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {rule.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <User className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">User Groups</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {rule.userGroups.map((group) => (
                          <span 
                            key={group}
                            className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full capitalize"
                          >
                            {group.replace('-', ' ')}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">Allowed Zones</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {rule.allowedZones.map((zone) => (
                          <span 
                            key={zone}
                            className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full capitalize"
                          >
                            {zone.replace('-', ' ')}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">Time Restrictions</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <p>{rule.timeRestrictions.startTime} - {rule.timeRestrictions.endTime}</p>
                        <p className="text-xs">
                          {rule.timeRestrictions.days.map(day => 
                            dayOptions.find(d => d.value === day)?.label
                          ).join(', ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleRuleStatus(rule.id)}
                    className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                      rule.isActive
                        ? 'bg-red-100 text-red-800 hover:bg-red-200'
                        : 'bg-green-100 text-green-800 hover:bg-green-200'
                    }`}
                  >
                    {rule.isActive ? 'Disable' : 'Enable'}
                  </button>
                  <button
                    onClick={() => setEditingRule(rule.id)}
                    className="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteRule(rule.id)}
                    className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};