import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const Configuration = () => {
  const { configuration, updateConfiguration, loading, error } = useContext(AppContext);
  const [formData, setFormData] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  React.useEffect(() => {
    if (configuration) {
      setFormData(configuration);
    }
  }, [configuration]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await updateConfiguration(formData);
      setSaveMessage('Configuration saved successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (err) {
      setSaveMessage('Error saving configuration');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-cyan-400 text-lg">Loading configuration...</div>
    </div>
  );

  if (error) return (
    <div className="flex items-center justify-center h-64">
      <div className="text-red-400 text-lg">Error loading configuration</div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">Configuration</h1>
        <p className="text-gray-400 mt-2">Customize AgentOS settings</p>
      </div>

      <div className="bg-[#132A4E] p-6 rounded-2xl shadow-md border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-6">System Configuration</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ERP Connection Settings */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-purple-400 mb-4">ERP Connection Settings</h3>
            
            <div>
              <label className="block text-gray-300 mb-2">ERP System</label>
              <select 
                value={formData.erpSystem || ''}
                onChange={(e) => handleInputChange('erpSystem', e.target.value)}
                className="w-full p-3 bg-[#0A1A32] border border-gray-600 rounded-lg text-white"
              >
                <option value="SAP">SAP</option>
                <option value="Oracle">Oracle</option>
                <option value="Microsoft Dynamics">Microsoft Dynamics</option>
                <option value="NetSuite">NetSuite</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-300 mb-2">API Endpoint</label>
              <input 
                type="text" 
                value={formData.apiEndpoint || ''}
                onChange={(e) => handleInputChange('apiEndpoint', e.target.value)}
                className="w-full p-3 bg-[#0A1A32] border border-gray-600 rounded-lg text-white"
                placeholder="https://erp.company.com/api"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Sync Interval (minutes)</label>
              <input 
                type="number" 
                value={formData.syncInterval || ''}
                onChange={(e) => handleInputChange('syncInterval', parseInt(e.target.value))}
                className="w-full p-3 bg-[#0A1A32] border border-gray-600 rounded-lg text-white"
                min="1"
                max="60"
              />
            </div>
          </div>

          {/* Agent Settings */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-purple-400 mb-4">Agent Settings</h3>
            
            <div>
              <label className="block text-gray-300 mb-2">Auto Restock Threshold</label>
              <input 
                type="number" 
                value={formData.autoRestockThreshold || ''}
                onChange={(e) => handleInputChange('autoRestockThreshold', parseInt(e.target.value))}
                className="w-full p-3 bg-[#0A1A32] border border-gray-600 rounded-lg text-white"
                min="1"
                max="100"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Auto Approval Limit (₹)</label>
              <input 
                type="number" 
                value={formData.autoApprovalLimit || ''}
                onChange={(e) => handleInputChange('autoApprovalLimit', parseInt(e.target.value))}
                className="w-full p-3 bg-[#0A1A32] border border-gray-600 rounded-lg text-white"
                min="0"
                step="100"
              />
            </div>

            <div className="flex items-center">
              <input 
                type="checkbox" 
                checked={formData.notifications || false}
                onChange={(e) => handleInputChange('notifications', e.target.checked)}
                className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 rounded focus:ring-purple-500"
              />
              <label className="ml-2 text-gray-300">Enable Notifications</label>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-between items-center">
          {saveMessage && (
            <div className={`text-sm ${
              saveMessage.includes('Error') ? 'text-red-400' : 'text-green-400'
            }`}>
              {saveMessage}
            </div>
          )}
          <button 
            onClick={handleSave}
            disabled={saving}
            className="bg-purple-700 hover:bg-purple-600 text-white px-6 py-3 rounded-lg transition-colors disabled:opacity-50 ml-auto"
          >
            {saving ? 'Saving...' : 'Save Configuration'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Configuration;