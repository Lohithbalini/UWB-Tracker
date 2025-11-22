import React from 'react';
import { 
  LayoutDashboard, 
  MapPin, 
  History, 
  Settings, 
  AlertTriangle,
  Tag,
  Map,
  Shield,
  Activity,
  Building,
  Layers2
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'live-tracking', label: 'Live Tracking', icon: MapPin },
  { id: 'Floorview', label: 'floor-view', icon: Layers2 },
  { id: 'history', label: 'History Playback', icon: History },
  { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
  { id: 'tag-config', label: 'Tag Configuration', icon: Tag },
  { id: 'zone-config', label: 'Zone Configuration', icon: Map },
  { id: 'access-config', label: 'Access Control', icon: Shield },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="bg-gray-900 text-white w-64 min-h-screen flex flex-col">
      <div className="p-6 flex-1">
        <div className="flex items-center space-x-3 mb-8">
          <div>
            <img src="../navtech logo.webp" alt="404 error" />

          </div>
          <div>
            <h2 className="text-xl font-bold">UWB Tracker</h2>
            <p className="npm run dev
            text-gray-400">Warehouse Management</p>
          </div>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
      
      <div className="p-6 border-t border-gray-700 mt-auto">
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-300">System Status</span>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          </div>
          <p className="text-xs text-gray-400">All systems operational</p>
          <div className="mt-3 bg-gray-700 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
          <p className="text-xs text-gray-400 mt-1">85% network coverage</p>
        </div>
      </div>
    </aside>
  );
};