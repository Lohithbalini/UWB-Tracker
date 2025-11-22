import React from 'react';
import { MetricsCard } from './MetricsCard';
import { ActivityChart } from './ActivityChart';
import { ZoneOccupancyChart } from './ZoneOccupancyChart';
import { Users, Package, Truck, AlertTriangle, TrendingUp, Clock, Shield, Battery, MapPin, Activity } from 'lucide-react';
import { mockWorkers, mockEquipment, mockVehicles, mockAlerts, mockZones } from '../../data/mockData';

export const Dashboard: React.FC = () => {
  const activeWorkers = mockWorkers.filter(w => w.status === 'active').length;
  const operationalEquipment = mockEquipment.filter(e => e.status === 'operational').length;
  const activeVehicles = mockVehicles.filter(v => v.status !== 'offline').length;
  const criticalAlerts = mockAlerts.filter(a => !a.acknowledged && a.severity === 'high').length;

  const recentActivities = [
    {
      id: '1',
      type: 'worker_entry',
      message: 'John Smith entered Warehouse A',
      time: '2 minutes ago',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      id: '2',
      type: 'equipment_alert',
      message: 'Forklift #1 maintenance required',
      time: '5 minutes ago',
      icon: Package,
      color: 'text-yellow-600'
    },
    {
      id: '3',
      type: 'zone_breach',
      message: 'Unauthorized access in restricted zone',
      time: '8 minutes ago',
      icon: AlertTriangle,
      color: 'text-red-600'
    },
    {
      id: '4',
      type: 'vehicle_movement',
      message: 'Delivery Truck #1 arrived at loading dock',
      time: '12 minutes ago',
      icon: Truck,
      color: 'text-green-600'
    },
    {
      id: '5',
      type: 'worker_exit',
      message: 'Sarah Johnson left Office Area',
      time: '15 minutes ago',
      icon: Users,
      color: 'text-blue-600'
    }
  ];

  const systemMetrics = [
    {
      label: 'Network Coverage',
      value: 98,
      icon: Shield,
      color: 'text-green-500',
      bgColor: 'bg-green-100'
    },
    {
      label: 'Avg Battery Level',
      value: 71,
      icon: Battery,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-100'
    },
    {
      label: 'Active Tags',
      value: 93,
      icon: Package,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100'
    },
    {
      label: 'System Uptime',
      value: 99.9,
      icon: Activity,
      color: 'text-green-500',
      bgColor: 'bg-green-100'
    }
  ];

  const zoneActivity = [
    { zone: 'Warehouse A', workers: 8, equipment: 3, activity: 'High' },
    { zone: 'Warehouse B', workers: 3, equipment: 1, activity: 'Medium' },
    { zone: 'Office Area', workers: 5, equipment: 0, activity: 'Low' },
    { zone: 'Loading Dock', workers: 2, equipment: 2, activity: 'Medium' }
  ];

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricsCard
          title="Active Workers"
          value={activeWorkers.toString()}
          total={mockWorkers.length}
          icon={Users}
          color="blue"
          trend={5}
        />
        <MetricsCard
          title="Equipment Online"
          value={operationalEquipment.toString()}
          total={mockEquipment.length}
          icon={Package}
          color="green"
          trend={-2}
        />
        <MetricsCard
          title="Vehicles Tracked"
          value={activeVehicles.toString()}
          total={mockVehicles.length}
          icon={Truck}
          color="purple"
          trend={12}
        />
        <MetricsCard
          title="Critical Alerts"
          value={criticalAlerts.toString()}
          total={mockAlerts.length}
          icon={AlertTriangle}
          color="red"
          trend={-8}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Activity Overview</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>Last 24 hours</span>
            </div>
          </div>
          <ActivityChart />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Zone Occupancy</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <TrendingUp className="w-4 h-4" />
              <span>Real-time</span>
            </div>
          </div>
          <ZoneOccupancyChart zones={mockZones} />
        </div>
      </div>

      {/* Enhanced Activity & System Health */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const IconComponent = activity.icon;
              return (
                <div key={activity.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`p-2 rounded-lg ${activity.color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                    <IconComponent className={`w-4 h-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.message}</p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
          <div className="space-y-4">
            {systemMetrics.map((metric, index) => {
              const IconComponent = metric.icon;
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`p-1 rounded ${metric.bgColor}`}>
                        <IconComponent className={`w-4 h-4 ${metric.color}`} />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                    </div>
                    <span className={`text-sm font-semibold ${metric.color}`}>
                      {metric.value}%
                    </span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${metric.color.replace('text-', 'bg-')}`}
                      style={{ width: `${metric.value}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Zone Activity Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Zone Activity Summary</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <MapPin className="w-4 h-4" />
            <span>Current Status</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {zoneActivity.map((zone, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <h4 className="font-semibold text-gray-900 mb-3">{zone.zone}</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Workers:</span>
                  <span className="font-medium">{zone.workers}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Equipment:</span>
                  <span className="font-medium">{zone.equipment}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Activity:</span>
                  <span className={`font-medium ${
                    zone.activity === 'High' ? 'text-red-600' :
                    zone.activity === 'Medium' ? 'text-yellow-600' : 'text-green-600'
                  }`}>
                    {zone.activity}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};