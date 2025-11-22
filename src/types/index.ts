export interface Worker {
  id: string;
  name: string;
  tagId: string;
  position: { x: number; y: number };
  zone: string;
  status: 'active' | 'inactive' | 'alert';
  lastSeen: Date;
  department: string;
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  tagId: string;
  position: { x: number; y: number };
  zone: string;
  status: 'operational' | 'maintenance' | 'offline';
  lastMaintenance: Date;
}

export interface Vehicle {
  id: string;
  name: string;
  type: string;
  tagId: string;
  position: { x: number; y: number };
  zone: string;
  status: 'moving' | 'parked' | 'charging';
  batteryLevel?: number;
}

export interface Tag {
  id: string;
  name: string;
  type: 'worker' | 'equipment' | 'vehicle';
  icon: string;
  batteryLevel: number;
  isActive: boolean;
  assignedTo?: string;
  accessLevel?: 'public' | 'restricted' | 'authorized' | 'emergency';
}

export interface Zone {
  id: string;
  name: string;
  color: string;
  coordinates: { x: number; y: number; width: number; height: number };
  accessLevel: 'public' | 'restricted' | 'authorized';
  maxOccupancy?: number;
  currentOccupancy: number;
}

export interface Alert {
  id: string;
  type: 'zone_breach' | 'low_battery' | 'offline' | 'emergency' | 'maintenance';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  acknowledged: boolean;
  relatedEntity: string;
}

export interface FloorPlan {
  id: string;
  name: string;
  imageUrl: string;
  width: number;
  height: number;
  scale: number; // pixels per meter
  isActive: boolean;
}

export interface HistoryPoint {
  timestamp: Date;
  position: { x: number; y: number };
  zone: string;
}

export interface TrackerHistory {
  entityId: string;
  entityType: 'worker' | 'equipment' | 'vehicle';
  points: HistoryPoint[];
}