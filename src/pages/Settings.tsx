import React, { useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';

const Settings: React.FC = () => {
  const [generalSettings, setGeneralSettings] = useState({
    storeName: 'RetroMart',
    email: 'admin@retromart.com',
    phone: '(555) 123-4567',
    currency: 'USD',
    timezone: 'America/New_York',
  });
  
  const [notifications, setNotifications] = useState({
    orderConfirmation: true,
    lowStock: true,
    newCustomer: true,
    productReview: false,
    marketingUpdates: true,
  });
  
  const handleGeneralChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setGeneralSettings(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleNotificationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setNotifications(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-pixel text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your store settings</p>
      </div>
      
      <div className="space-y-8">
        <Card title="General Settings">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Store Name
              </label>
              <input
                type="text"
                name="storeName"
                value={generalSettings.storeName}
                onChange={handleGeneralChange}
                className="block w-full px-3 py-2 border-3 border-black rounded-md shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={generalSettings.email}
                onChange={handleGeneralChange}
                className="block w-full px-3 py-2 border-3 border-black rounded-md shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                name="phone"
                value={generalSettings.phone}
                onChange={handleGeneralChange}
                className="block w-full px-3 py-2 border-3 border-black rounded-md shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Currency
              </label>
              <select
                name="currency"
                value={generalSettings.currency}
                onChange={handleGeneralChange}
                className="block w-full px-3 py-2 border-3 border-black rounded-md shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="USD">US Dollar (USD)</option>
                <option value="EUR">Euro (EUR)</option>
                <option value="GBP">British Pound (GBP)</option>
                <option value="JPY">Japanese Yen (JPY)</option>
                <option value="CAD">Canadian Dollar (CAD)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Timezone
              </label>
              <select
                name="timezone"
                value={generalSettings.timezone}
                onChange={handleGeneralChange}
                className="block w-full px-3 py-2 border-3 border-black rounded-md shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="America/New_York">Eastern Time (ET)</option>
                <option value="America/Chicago">Central Time (CT)</option>
                <option value="America/Denver">Mountain Time (MT)</option>
                <option value="America/Los_Angeles">Pacific Time (PT)</option>
                <option value="Europe/London">Greenwich Mean Time (GMT)</option>
                <option value="Europe/Paris">Central European Time (CET)</option>
              </select>
            </div>
          </div>
          
          <div className="mt-6">
            <Button variant="primary">
              Save Changes
            </Button>
          </div>
        </Card>
        
        <Card title="Notification Settings">
          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => {
              const label = key
                .replace(/([A-Z])/g, ' $1')
                .replace(/^./, str => str.toUpperCase());
              
              return (
                <div key={key} className="flex items-center justify-between py-2 px-3 rounded-md hover:bg-neutral-50">
                  <span className="font-medium">{label}</span>
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name={key}
                      checked={value}
                      onChange={handleNotificationChange}
                      className="sr-only peer"
                    />
                    <div className="relative w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-500 rounded-full peer border-3 border-black peer-checked:bg-primary-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-2 after:border-black after:rounded-full after:h-4 after:w-4 after:transition-all shadow-retro-sm"></div>
                  </label>
                </div>
              );
            })}
          </div>
          
          <div className="mt-6">
            <Button variant="primary">
              Save Notification Settings
            </Button>
          </div>
        </Card>
        
        <Card title="Account Security" className="bg-error-50">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Change Password</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    className="block w-full px-3 py-2 border-3 border-black rounded-md shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    New Password
                  </label>
                  <input
                    type="password"
                    className="block w-full px-3 py-2 border-3 border-black rounded-md shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    className="block w-full px-3 py-2 border-3 border-black rounded-md shadow-retro-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
              <div className="mt-4">
                <Button variant="primary">
                  Update Password
                </Button>
              </div>
            </div>
            
            <div className="pt-6 border-t-2 border-error-200">
              <h3 className="text-lg font-medium text-error-800 mb-2">Danger Zone</h3>
              <p className="text-sm text-error-600 mb-4">
                Once you delete your account, there is no going back. Please be certain.
              </p>
              <Button variant="error">
                Delete Account
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Settings;