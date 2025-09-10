import React, { useState, useEffect } from 'react';
import { BarChart3, FileText, Plus, Settings, Wifi, WifiOff, Factory } from 'lucide-react';
import CompanyInfo from './components/CompanyInfo';
import Dashboard from './components/Dashboard';
import BillForm from './components/BillForm';
import BillList from './components/BillList';
import PlantMaterialSelling from './components/PlantMaterialSelling';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import { getBills } from './utils/storage';
import { Bill } from './types';

type ActiveTab = 'dashboard' | 'bills' | 'create' | 'plant-material' | 'company';

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [bills, setBills] = useState<Bill[]>([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [updateAvailable, setUpdateAvailable] = useState(false);

  useEffect(() => {
    loadBills();
    
    // Handle online/offline status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    // Check for app updates
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        setUpdateAvailable(true);
      });
    }
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Handle URL parameters for shortcuts
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tab = urlParams.get('tab');
    if (tab && ['dashboard', 'bills', 'create', 'plant-material', 'company'].includes(tab)) {
      setActiveTab(tab as ActiveTab);
    }
  }, []);

  const loadBills = () => {
    setBills(getBills().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  const handleUpdateApp = () => {
    window.location.reload();
  };

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'bills', label: 'Bills', icon: FileText },
    { id: 'create', label: 'Create Bill', icon: Plus },
    { id: 'plant-material', label: 'Plant Material', icon: Factory },
    { id: 'company', label: 'Company Info', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Update Available Banner */}
      {updateAvailable && (
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-3 text-center">
          <div className="flex items-center justify-center space-x-4">
            <span>🎉 New version available!</span>
            <button
              onClick={handleUpdateApp}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-1 rounded-full text-sm font-medium transition-all"
            >
              Update Now
            </button>
          </div>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
               Raj Khodiyar Stone Industries
              </h1>
              <p className="text-gray-600 text-lg">Biling </p>
            </div>
            
            {/* Status Indicators */}
            <div className="flex items-center space-x-4 mt-4 lg:mt-0 justify-center lg:justify-end">
              <div className={`flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium ${
                isOnline ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
              }`}>
                {isOnline ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
                <span>{isOnline ? 'Online' : 'Offline'}</span>
              </div>
              
              <div className="bg-blue-100 text-blue-800 px-3 py-2 rounded-full text-sm font-medium">
                📊 {bills.length} Bills
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white rounded-xl shadow-lg p-3 mb-8 border border-gray-200">
          <nav className="flex flex-wrap gap-2 justify-center lg:justify-start">
            {navigation.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as ActiveTab)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg transform scale-105 border-2 border-blue-300'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="space-y-8 animate-fadeIn">
          {activeTab === 'company' && <CompanyInfo />}
          
          {activeTab === 'dashboard' && <Dashboard bills={bills} />}
          
          {activeTab === 'create' && (
            <BillForm onBillCreated={loadBills} />
          )}
          
          {activeTab === 'bills' && (
            <BillList bills={bills} onBillUpdated={loadBills} />
          )}
          
          {activeTab === 'plant-material' && (
            <PlantMaterialSelling />
          )}
        </div>

        {/* PWA Install Prompt */}
        <PWAInstallPrompt />
      </div>
    </div>
  );
}

export default App;