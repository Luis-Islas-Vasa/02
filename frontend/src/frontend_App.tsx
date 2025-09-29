import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import axios from 'axios';

// Components
const HomePage = () => {
  const [backendStatus, setBackendStatus] = useState<{
    status: 'loading' | 'connected' | 'error';
    data?: any;
    error?: string;
  }>({
    status: 'loading'
  });

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await axios.get('/api/health', {
          timeout: 5000
        });

        setBackendStatus({
          status: 'connected',
          data: response.data
        });
      } catch (error: any) {
        console.error('Backend connection failed:', error);
        setBackendStatus({
          status: 'error',
          error: error.response?.data?.message || error.message || 'Connection failed'
        });
      }
    };

    checkBackend();

    // Check every 30 seconds
    const interval = setInterval(checkBackend, 30000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    switch (backendStatus.status) {
      case 'loading':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'connected':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'error':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = () => {
    switch (backendStatus.status) {
      case 'loading':
        return '⏳';
      case 'connected':
        return '✅';
      case 'error':
        return '❌';
      default:
        return '❓';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto w-20 h-20 bg-whatsapp-500 rounded-2xl flex items-center justify-center mb-6">
            <span className="text-3xl text-white">💬</span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            WhatsApp CRM
          </h1>
          <p className="text-gray-600 mb-8">
            Multi-Tenant CRM Platform
          </p>
        </div>

        {/* Status Cards */}
        <div className="space-y-4">
          {/* Frontend Status */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-green-200">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">⚛️</span>
              <div>
                <h3 className="font-semibold text-green-700">Frontend Running</h3>
                <p className="text-sm text-green-600">React + TypeScript + Tailwind CSS</p>
              </div>
            </div>
          </div>

          {/* Backend Status */}
          <div className={`bg-white p-6 rounded-xl shadow-md border ${getStatusColor()}`}>
            <div className="flex items-center space-x-3 mb-3">
              <span className="text-2xl">{getStatusIcon()}</span>
              <div>
                <h3 className="font-semibold">
                  Backend Status: {backendStatus.status === 'loading' ? 'Connecting...' : 
                                   backendStatus.status === 'connected' ? 'Connected' : 'Disconnected'}
                </h3>
                <p className="text-sm">
                  {backendStatus.status === 'connected' 
                    ? 'API and Database ready' 
                    : backendStatus.status === 'error'
                    ? `Error: ${backendStatus.error}`
                    : 'Testing connection...'}
                </p>
              </div>
            </div>

            {backendStatus.data && (
              <div className="mt-3 p-3 bg-gray-50 rounded-lg text-xs">
                <p><strong>Version:</strong> {backendStatus.data.version}</p>
                <p><strong>Uptime:</strong> {Math.round(backendStatus.data.uptime)} seconds</p>
                <p><strong>Environment:</strong> {backendStatus.data.env}</p>
                <p><strong>Timestamp:</strong> {new Date(backendStatus.data.timestamp).toLocaleString()}</p>
              </div>
            )}
          </div>

          {/* Database Status */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-blue-200">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🗄️</span>
              <div>
                <h3 className="font-semibold text-blue-700">Database</h3>
                <p className="text-sm text-blue-600">
                  PostgreSQL {backendStatus.status === 'connected' ? '(Connected)' : '(Checking...)'}
                </p>
              </div>
            </div>
          </div>

          {/* Socket.io Status */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-purple-200">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🔌</span>
              <div>
                <h3 className="font-semibold text-purple-700">Real-time</h3>
                <p className="text-sm text-purple-600">Socket.io Ready</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="text-center space-y-4">
          <p className="text-sm text-gray-500">
            System Status: {backendStatus.status === 'connected' ? 'All systems operational' : 
                           backendStatus.status === 'loading' ? 'Initializing...' : 'Backend connection issues'}
          </p>

          {backendStatus.status === 'connected' && (
            <div className="bg-green-100 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-800 font-medium">
                🎉 Ready for Coolify deployment!
              </p>
              <p className="text-xs text-green-600 mt-1">
                All services are running and healthy
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/health" element={<div>OK</div>} />
        </Routes>

        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              iconTheme: {
                primary: '#4ade80',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </div>
    </BrowserRouter>
  );
};

export default App;