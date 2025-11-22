
import React, { useState, useEffect } from 'react';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { Dashboard } from './components/Dashboard/Dashboard';
import { LiveTrackingView } from './components/LiveTracking/LiveTrackingView';
import { Floorview } from "./components/floorview/floor-view";
import { TagConfiguration } from './components/Configuration/TagConfiguration';
import { ZoneConfiguration } from './components/Configuration/ZoneConfiguration';
import { AccessLimitConfiguration } from './components/Configuration/AccessLimitConfiguration';
import { AlertsPanel } from './components/Alerts/AlertsPanel';
import { HistoryPlayback } from './components/History/HistoryPlayback';

const LOCAL_TAB_KEY = 'activeTab';

function App() {
  const [activeTab, setActiveTab] = useState(() => {
    // Read from localStorage on initial render
    return localStorage.getItem(LOCAL_TAB_KEY) || 'dashboard';
  });

  useEffect(() => {
    // Save current tab to localStorage on change
    localStorage.setItem(LOCAL_TAB_KEY, activeTab);
  }, [activeTab]);

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard';
      case 'live-tracking': return 'Live Tracking';
      case 'Floorview': return 'Floor-view';
      case 'history': return 'History Playback';
      case 'alerts': return 'Alerts & Notifications';
      case 'tag-config': return 'Tag Configuration';
      case 'zone-config': return 'Zone Configuration';
      case 'access-config': return 'Access Control';
      default: return 'UWB Tracker';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'live-tracking': return <LiveTrackingView />;
      case 'Floorview': return <Floorview />;
      case 'history': return <HistoryPlayback />;
      case 'alerts': return <AlertsPanel />;
      case 'tag-config': return <TagConfiguration />;
      case 'zone-config': return <ZoneConfiguration />;
      case 'access-config': return <AccessLimitConfiguration />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col">
        <Header title={getPageTitle()} />

        <main className="flex-1 p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;