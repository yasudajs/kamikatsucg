import React, { useState } from 'react';
import { AppProvider } from './store/AppContext';
import { MobileShell } from './components/layout/MobileShell';
import { HomeTab } from './features/home/HomeTab';
import { ScannerTab } from './features/scanner/ScannerTab';
import { MapTab } from './features/map/MapTab';
import { RebornTab } from './features/reborn/RebornTab';
import { ShopTab } from './features/shop/ShopTab';
import type { TabId } from './types/domain';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('home');

  return (
    <AppProvider>
      <MobileShell activeTab={activeTab} onChangeTab={setActiveTab}>
        {activeTab === 'home' && <HomeTab onNavigate={setActiveTab} />}
        {activeTab === 'scanner' && <ScannerTab onNavigate={setActiveTab} />}
        {activeTab === 'map' && <MapTab />}
        {activeTab === 'reborn' && <RebornTab />}
        {activeTab === 'shop' && <ShopTab />}
      </MobileShell>
    </AppProvider>
  );
};

export default App;
