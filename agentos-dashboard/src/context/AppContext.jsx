import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';

export const AppContext = createContext();
const API_BASE = 'http://localhost:4000';

export const AppProvider = ({ children }) => {
  const [systemStatus, setSystemStatus] = useState(null);
  const [agents, setAgents] = useState(null);
  const [erp, setErp] = useState(null);
  const [activityLog, setActivityLog] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [configuration, setConfiguration] = useState(null);
  const [integrationStatus, setIntegrationStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    try {
      const [sysRes, agentsRes, erpRes] = await Promise.all([
        axios.get(`${API_BASE}/systemStatus`),
        axios.get(`${API_BASE}/agents`),
        axios.get(`${API_BASE}/erp`)
      ]);
      setSystemStatus(sysRes.data);
      setAgents(agentsRes.data);
      setErp(erpRes.data);
    } catch (err) {
      console.error('Dashboard data fetch error:', err);
    }
  };

  const fetchActivityLog = async () => {
    try {
      const res = await axios.get(`${API_BASE}/activityLog`);
      setActivityLog(res.data);
    } catch (err) {
      console.error('Activity log fetch error:', err);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get(`${API_BASE}/analytics`);
      setAnalytics(res.data);
    } catch (err) {
      console.error('Analytics fetch error:', err);
    }
  };

  const fetchConfiguration = async () => {
    try {
      const res = await axios.get(`${API_BASE}/configuration`);
      setConfiguration(res.data);
    } catch (err) {
      console.error('Configuration fetch error:', err);
    }
  };

  const fetchIntegrationStatus = async () => {
    try {
      const res = await axios.get(`${API_BASE}/integrationStatus`);
      setIntegrationStatus(res.data);
    } catch (err) {
      console.error('Integration status fetch error:', err);
    }
  };

  const updateConfiguration = async (configData) => {
    try {
      const res = await axios.put(`${API_BASE}/configuration`, configData);
      setConfiguration(res.data);
      return res.data;
    } catch (err) {
      console.error('Configuration update error:', err);
      throw err;
    }
  };

  const runConnectionTest = async () => {
    try {
      const res = await axios.post(`${API_BASE}/integrationStatus/test`);
      setIntegrationStatus(res.data);
      return res.data;
    } catch (err) {
      console.error('Connection test error:', err);
      throw err;
    }
  };

  const fetchAll = async () => {
    try {
      setLoading(true);
      await Promise.all([
        fetchDashboardData(),
        fetchActivityLog(),
        fetchAnalytics(),
        fetchConfiguration(),
        fetchIntegrationStatus()
      ]);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchDashboardData, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AppContext.Provider value={{ 
      systemStatus, 
      agents, 
      erp, 
      activityLog,
      analytics,
      configuration,
      integrationStatus,
      loading, 
      error, 
      refresh: fetchAll,
      updateConfiguration,
      runConnectionTest
    }}>
      {children}
    </AppContext.Provider>
  );
};