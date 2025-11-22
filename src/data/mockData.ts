import { Worker, Equipment, Vehicle, Tag, Zone, Alert, FloorPlan } from '../types';

export const mockWorkers: Worker[] = [
  {
    id: '1',
    name: 'John Smith',
    tagId: 'TAG-001',
    position: { x: 150, y: 200 },
    zone: 'warehouse-a',
    status: 'active',
    lastSeen: new Date(),
    department: 'Logistics'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    tagId: 'TAG-002',
    position: { x: 300, y: 150 },
    zone: 'office',
    status: 'active',
    lastSeen: new Date(Date.now() - 5000),
    department: 'Management'
  },
  {
    id: '3',
    name: 'Mike Davis',
    tagId: 'TAG-003',
    position: { x: 450, y: 300 },
    zone: 'warehouse-b',
    status: 'alert',
    lastSeen: new Date(Date.now() - 30000),
    department: 'Operations'
  },
  {
    id: '4',
    name: 'Emily Chen',
    tagId: 'TAG-004',
    position: { x: 200, y: 400 },
    zone: 'loading-dock',
    status: 'active',
    lastSeen: new Date(Date.now() - 10000),
    department: 'Shipping'
  },
  {
    id: '5',
    name: 'David Wilson',
    tagId: 'TAG-005',
    position: { x: 350, y: 250 },
    zone: 'warehouse-a',
    status: 'active',
    lastSeen: new Date(Date.now() - 2000),
    department: 'Quality Control'
  }
];

export const mockEquipment: Equipment[] = [
  {
    id: '1',
    name: 'Forklift #1',
    type: 'forklift',
    tagId: 'EQP-001',
    position: { x: 200, y: 400 },
    zone: 'warehouse-a',
    status: 'operational',
    lastMaintenance: new Date(Date.now() - 86400000 * 7)
  },
  {
    id: '2',
    name: 'Conveyor Belt A1',
    type: 'conveyor',
    tagId: 'EQP-002',
    position: { x: 350, y: 250 },
    zone: 'warehouse-a',
    status: 'maintenance',
    lastMaintenance: new Date()
  },
  {
    id: '3',
    name: 'Pallet Jack #3',
    type: 'pallet_jack',
    tagId: 'EQP-003',
    position: { x: 500, y: 350 },
    zone: 'warehouse-b',
    status: 'operational',
    lastMaintenance: new Date(Date.now() - 86400000 * 3)
  },
  {
    id: '4',
    name: 'Scanner Station #2',
    type: 'scanner',
    tagId: 'EQP-004',
    position: { x: 150, y: 500 },
    zone: 'loading-dock',
    status: 'operational',
    lastMaintenance: new Date(Date.now() - 86400000 * 14)
  }
];

export const mockVehicles: Vehicle[] = [
  {
    id: '1',
    name: 'Delivery Truck #1',
    type: 'truck',
    tagId: 'VEH-001',
    position: { x: 100, y: 500 },
    zone: 'loading-dock',
    status: 'parked',
    batteryLevel: 85
  },
  {
    id: '2',
    name: 'AGV Cart #1',
    type: 'agv',
    tagId: 'VEH-002',
    position: { x: 400, y: 200 },
    zone: 'warehouse-b',
    status: 'moving',
    batteryLevel: 67
  },
  {
    id: '3',
    name: 'Maintenance Van',
    type: 'van',
    tagId: 'VEH-003',
    position: { x: 50, y: 450 },
    zone: 'loading-dock',
    status: 'charging',
    batteryLevel: 45
  }
];

export const mockTags: Tag[] = [
  {
    id: 'TAG-001',
    name: 'Worker Tag 001',
    type: 'worker',
    icon: 'user',
    batteryLevel: 92,
    isActive: true,
    assignedTo: 'John Smith'
  },
  {
    id: 'TAG-002',
    name: 'Worker Tag 002',
    type: 'worker',
    icon: 'user',
    batteryLevel: 76,
    isActive: true,
    assignedTo: 'Sarah Johnson'
  },
  {
    id: 'TAG-003',
    name: 'Worker Tag 003',
    type: 'worker',
    icon: 'user',
    batteryLevel: 88,
    isActive: true,
    assignedTo: 'Mike Davis'
  },
  {
    id: 'EQP-001',
    name: 'Equipment Tag 001',
    type: 'equipment',
    icon: 'settings',
    batteryLevel: 45,
    isActive: true,
    assignedTo: 'Forklift #1'
  },
  {
    id: 'EQP-002',
    name: 'Equipment Tag 002',
    type: 'equipment',
    icon: 'settings',
    batteryLevel: 78,
    isActive: true,
    assignedTo: 'Conveyor Belt A1'
  },
  {
    id: 'VEH-001',
    name: 'Vehicle Tag 001',
    type: 'vehicle',
    icon: 'truck',
    batteryLevel: 85,
    isActive: true,
    assignedTo: 'Delivery Truck #1'
  }
];

export const mockZones: Zone[] = [
  {
    id: 'warehouse-a',
    name: 'Warehouse A',
    color: '#3B82F6',
    coordinates: { x: 50, y: 100, width: 300, height: 200 },
    accessLevel: 'public',
    maxOccupancy: 20,
    currentOccupancy: 8
  },
  {
    id: 'warehouse-b',
    name: 'Warehouse B',
    color: '#10B981',
    coordinates: { x: 400, y: 200, width: 250, height: 180 },
    accessLevel: 'authorized',
    maxOccupancy: 15,
    currentOccupancy: 3
  },
  {
    id: 'office',
    name: 'Office Area',
    color: '#F59E0B',
    coordinates: { x: 200, y: 50, width: 200, height: 100 },
    accessLevel: 'restricted',
    maxOccupancy: 10,
    currentOccupancy: 5
  },
  {
    id: 'loading-dock',
    name: 'Loading Dock',
    color: '#EF4444',
    coordinates: { x: 50, y: 400, width: 200, height: 150 },
    accessLevel: 'authorized',
    maxOccupancy: 5,
    currentOccupancy: 2
  }
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'zone_breach',
    title: 'Unauthorized Zone Access',
    description: 'Worker Mike Davis entered restricted area without authorization',
    severity: 'high',
    timestamp: new Date(Date.now() - 300000),
    acknowledged: false,
    relatedEntity: 'Mike Davis'
  },
  {
    id: '2',
    type: 'low_battery',
    title: 'Low Battery Warning',
    description: 'Equipment Tag EQP-001 battery level below 50%',
    severity: 'medium',
    timestamp: new Date(Date.now() - 600000),
    acknowledged: true,
    relatedEntity: 'Forklift #1'
  },
  {
    id: '3',
    type: 'maintenance',
    title: 'Scheduled Maintenance Due',
    description: 'Conveyor Belt A1 requires scheduled maintenance',
    severity: 'low',
    timestamp: new Date(Date.now() - 1800000),
    acknowledged: false,
    relatedEntity: 'Conveyor Belt A1'
  },
  {
    id: '4',
    type: 'emergency',
    title: 'Emergency Button Activated',
    description: 'Emergency stop button pressed in Warehouse B',
    severity: 'critical',
    timestamp: new Date(Date.now() - 120000),
    acknowledged: false,
    relatedEntity: 'Warehouse B'
  },
  {
    id: '5',
    type: 'offline',
    title: 'Tag Offline',
    description: 'Worker tag TAG-006 has gone offline',
    severity: 'medium',
    timestamp: new Date(Date.now() - 900000),
    acknowledged: true,
    relatedEntity: 'TAG-006'
  }
];

export const mockFloorPlan: FloorPlan = {
  id: '1',
  name: 'Main Warehouse Floor',
  imageUrl: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg',
  width: 800,
  height: 600,
  scale: 10, // 10 pixels per meter
  isActive: true
};