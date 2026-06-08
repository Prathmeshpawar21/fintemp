/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Settings.tsx
import React, { useState } from 'react';
import { 
  Bell, Shield, Settings as SettingsIcon, Moon, Sun, Globe, DollarSign,
  Smartphone, Mail, Phone, Lock, Clock, Download, Database, Trash2,
  AlertTriangle, Info
} from 'lucide-react';

interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  budgetAlerts: boolean;
  goalReminders: boolean;
  transactionAlerts: boolean;
  weeklyReports: boolean;
  monthlyReports: boolean;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  biometricAuth: boolean;
  sessionTimeout: number;
  passwordLastChanged: string;
}

interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  language: string;
  currency: string;
  dateFormat: string;
  dataBackup: boolean;
  autoSync: boolean;
}

const Settings: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'notifications' | 'security' | 'app' | 'data'>('notifications');

  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    budgetAlerts: true,
    goalReminders: true,
    transactionAlerts: true,
    weeklyReports: true,
    monthlyReports: true
  });

  const [security, setSecurity] = useState<SecuritySettings>({
    twoFactorAuth: true,
    biometricAuth: false,
    sessionTimeout: 30,
    passwordLastChanged: '2024-01-15'
  });

  const [appSettings, setAppSettings] = useState<AppSettings>({
    theme: 'light',
    language: 'English',
    currency: 'INR',
    dateFormat: 'DD/MM/YYYY',
    dataBackup: true,
    autoSync: true
  });

  const handleExportData = () => {
    const data = {
      settings: { notifications, security, appSettings },
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'settings-backup.json';
    a.click();
  };

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
      />
      <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:bg-gradient-to-r peer-checked:from-blue-600 peer-checked:to-cyan-600 transition-all">
        <div className={`absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
      </div>
    </label>
  );

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-blue-700 bg-clip-text text-transparent">
          Settings
        </h1>
        <p className="text-slate-600 text-sm mt-1">Manage your preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg p-3 sticky top-6">
            <nav className="space-y-1">
              {[
                { id: 'notifications', label: 'Notifications', icon: Bell },
                { id: 'security', label: 'Security', icon: Shield },
                { id: 'app', label: 'App Settings', icon: SettingsIcon },
                { id: 'data', label: 'Data & Privacy', icon: Database }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Notifications Section */}
          {activeSection === 'notifications' && (
            <>
              <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg p-5">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Communication Channels</h2>
                <div className="space-y-3">
                  {[
                    { key: 'emailNotifications', label: 'Email Notifications', icon: Mail, description: 'Receive via email' },
                    { key: 'pushNotifications', label: 'Push Notifications', icon: Smartphone, description: 'Device notifications' },
                    { key: 'smsNotifications', label: 'SMS Notifications', icon: Phone, description: 'Important SMS alerts' }
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <item.icon className="h-4 w-4 text-slate-600" />
                        <div>
                          <p className="font-medium text-slate-900 text-sm">{item.label}</p>
                          <p className="text-xs text-slate-600">{item.description}</p>
                        </div>
                      </div>
                      <Toggle
                        checked={notifications[item.key as keyof NotificationSettings] as boolean}
                        onChange={(checked) => setNotifications(prev => ({ ...prev, [item.key]: checked }))}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg p-5">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Alert Types</h2>
                <div className="space-y-2">
                  {[
                    { key: 'budgetAlerts', label: 'Budget Alerts', description: 'Exceeded limits' },
                    { key: 'goalReminders', label: 'Goal Reminders', description: 'Goals progress' },
                    { key: 'transactionAlerts', label: 'Transaction Alerts', description: 'New transactions' },
                    { key: 'weeklyReports', label: 'Weekly Reports', description: 'Weekly summary' },
                    { key: 'monthlyReports', label: 'Monthly Reports', description: 'Monthly reports' }
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{item.label}</p>
                        <p className="text-xs text-slate-600">{item.description}</p>
                      </div>
                      <Toggle
                        checked={notifications[item.key as keyof NotificationSettings] as boolean}
                        onChange={(checked) => setNotifications(prev => ({ ...prev, [item.key]: checked }))}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Security Section */}
          {activeSection === 'security' && (
            <>
              <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg p-5">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Authentication</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Shield className="h-4 w-4 text-slate-600" />
                      <div>
                        <p className="font-medium text-slate-900 text-sm">Two-Factor Authentication</p>
                        <p className="text-xs text-slate-600">Extra security layer</p>
                      </div>
                    </div>
                    <Toggle
                      checked={security.twoFactorAuth}
                      onChange={(checked) => setSecurity(prev => ({ ...prev, twoFactorAuth: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Smartphone className="h-4 w-4 text-slate-600" />
                      <div>
                        <p className="font-medium text-slate-900 text-sm">Biometric Authentication</p>
                        <p className="text-xs text-slate-600">Fingerprint or Face ID</p>
                      </div>
                    </div>
                    <Toggle
                      checked={security.biometricAuth}
                      onChange={(checked) => setSecurity(prev => ({ ...prev, biometricAuth: checked }))}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg p-5">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Password & Sessions</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Lock className="h-4 w-4 text-slate-600" />
                      <div>
                        <p className="font-medium text-slate-900 text-sm">Password</p>
                        <p className="text-xs text-slate-600">
                          Last changed: {new Date(security.passwordLastChanged).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg text-xs font-medium hover:shadow-md transition-all">
                      Change
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-slate-600" />
                      <div>
                        <p className="font-medium text-slate-900 text-sm">Session Timeout</p>
                        <p className="text-xs text-slate-600">Auto logout</p>
                      </div>
                    </div>
                    <select
                      value={security.sessionTimeout}
                      onChange={(e) => setSecurity(prev => ({ ...prev, sessionTimeout: parseInt(e.target.value) }))}
                      className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value={15}>15 min</option>
                      <option value={30}>30 min</option>
                      <option value={60}>1 hour</option>
                      <option value={120}>2 hours</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-bold text-red-900 text-sm mb-1">Danger Zone</h3>
                    <p className="text-xs text-red-700 mb-3">These actions are irreversible</p>
                    <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-all flex items-center gap-2">
                      <Trash2 className="h-4 w-4" />
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* App Settings Section */}
          {activeSection === 'app' && (
            <>
              <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg p-5">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Appearance</h2>
                <div className="flex gap-2">
                  {[
                    { value: 'light', icon: Sun, label: 'Light' },
                    { value: 'dark', icon: Moon, label: 'Dark' },
                    { value: 'system', icon: SettingsIcon, label: 'System' }
                  ].map((theme) => (
                    <button
                      key={theme.value}
                      onClick={() => setAppSettings(prev => ({ ...prev, theme: theme.value as any }))}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all ${
                        appSettings.theme === theme.value
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <theme.icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{theme.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg p-5">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Localization</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Globe className="h-4 w-4 text-slate-600" />
                      <p className="font-medium text-slate-900 text-sm">Language</p>
                    </div>
                    <select
                      value={appSettings.language}
                      onChange={(e) => setAppSettings(prev => ({ ...prev, language: e.target.value }))}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option>English</option>
                      <option>हिंदी (Hindi)</option>
                      <option>தமிழ் (Tamil)</option>
                      <option>বাংলা (Bengali)</option>
                    </select>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="h-4 w-4 text-slate-600" />
                      <p className="font-medium text-slate-900 text-sm">Currency</p>
                    </div>
                    <select
                      value={appSettings.currency}
                      onChange={(e) => setAppSettings(prev => ({ ...prev, currency: e.target.value }))}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="INR">₹ INR</option>
                      <option value="USD">$ USD</option>
                      <option value="EUR">€ EUR</option>
                      <option value="GBP">£ GBP</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg p-5">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Data & Sync</h2>
                <div className="space-y-2">
                  {[
                    { key: 'dataBackup', label: 'Automatic Backup', description: 'Backup to cloud' },
                    { key: 'autoSync', label: 'Auto Sync', description: 'Sync across devices' }
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{item.label}</p>
                        <p className="text-xs text-slate-600">{item.description}</p>
                      </div>
                      <Toggle
                        checked={appSettings[item.key as keyof AppSettings] as boolean}
                        onChange={(checked) => setAppSettings(prev => ({ ...prev, [item.key]: checked }))}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Data & Privacy Section */}
          {activeSection === 'data' && (
            <>
              <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 shadow-lg p-5">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Data Management</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Download className="h-4 w-4 text-slate-600" />
                      <div>
                        <p className="font-medium text-slate-900 text-sm">Export Data</p>
                        <p className="text-xs text-slate-600">Download all settings</p>
                      </div>
                    </div>
                    <button
                      onClick={handleExportData}
                      className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg text-xs font-medium hover:shadow-md transition-all"
                    >
                      Export
                    </button>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Database className="h-4 w-4 text-slate-600" />
                        <div>
                          <p className="font-medium text-slate-900 text-sm">Storage Used</p>
                          <p className="text-xs text-slate-600">0.5 MB</p>
                        </div>
                      </div>
                      <span className="text-xs text-slate-500">Today</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-blue-900 text-sm mb-1">Privacy</h3>
                    <p className="text-xs text-blue-700">
                      Your settings are encrypted and stored locally. Only you have access.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-bold text-orange-900 text-sm mb-1">Reset Settings</h3>
                    <p className="text-xs text-orange-700 mb-3">
                      Reset all to defaults. This cannot be undone.
                    </p>
                    <button className="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700 transition-all">
                      Reset All
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
