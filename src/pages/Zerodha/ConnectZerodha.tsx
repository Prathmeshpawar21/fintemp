/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Zerodha/ConnectZerodha.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useZerodha } from '../../hooks/useZerodha';
import { 
  Shield, 
  CheckCircle, 
  TrendingUp, 
  BarChart3, 
  Sparkles, 
  Lock, 
  Eye, 
  RefreshCw,
  ArrowLeft,
  HelpCircle,
  Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';

const ConnectZerodha: React.FC = () => {
  const navigate = useNavigate();
  const { connectionStatus, connect, checkStatus, loading, error } = useZerodha();
  const [isConnecting, setIsConnecting] = useState(false);
  const [loginUrl, setLoginUrl] = useState<string | null>(null);
  const [pollingInterval, setPollingInterval] = useState<NodeJS.Timeout | null>(null);

  // Check if already connected
  useEffect(() => {
    if (connectionStatus.is_authenticated) {
      navigate('/zerodha/dashboard');
    }
  }, [connectionStatus.is_authenticated, navigate]);

  // Start polling for connection status
  const startPolling = () => {
    const interval = setInterval(async () => {
      const status = await checkStatus();
      if (status?.is_authenticated) {
        stopPolling();
        toast.success('Successfully connected to Zerodha!');
        navigate('/zerodha/dashboard?connected=true');
      }
    }, 3000);

    setPollingInterval(interval);

    // Stop polling after 5 minutes
    setTimeout(() => {
      stopPolling();
      toast.error('Connection timeout. Please try again.');
      setIsConnecting(false);
      setLoginUrl(null);
    }, 300000);
  };

  const stopPolling = () => {
    if (pollingInterval) {
      clearInterval(pollingInterval);
      setPollingInterval(null);
    }
  };

  useEffect(() => {
    return () => {
      stopPolling();
    };
  }, [pollingInterval]);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      const url = await connect();
      if (url) {
        setLoginUrl(url);
        window.open(url, '_blank', 'width=600,height=800');
        startPolling();
        toast.success('Please complete the login in the new window');
      } else {
        toast.error('Failed to initiate connection');
        setIsConnecting(false);
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to connect');
      setIsConnecting(false);
    }
  };

  const handleCancelConnection = () => {
    stopPolling();
    setIsConnecting(false);
    setLoginUrl(null);
    toast.info('Connection cancelled');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Connect Zerodha</h1>
            </div>
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Side - Features */}
          <div className="order-2 lg:order-1">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Smart Portfolio Management with AI
              </h2>
              <p className="text-gray-600">
                Connect your Zerodha account to unlock powerful analytics, AI-powered insights,
                and personalized investment recommendations.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <FeatureItem
                icon={<BarChart3 className="w-5 h-5 text-blue-600" />}
                title="Real-time Portfolio Tracking"
                description="Monitor your holdings, P&L, and performance in real-time"
              />
              <FeatureItem
                icon={<TrendingUp className="w-5 h-5 text-green-600" />}
                title="Advanced Analytics"
                description="Get deep insights with risk metrics, diversification scores, and benchmark comparisons"
              />
              <FeatureItem
                icon={<Sparkles className="w-5 h-5 text-purple-600" />}
                title="AI Portfolio Advisor"
                description="Ask questions and get personalized investment recommendations"
              />
              <FeatureItem
                icon={<Shield className="w-5 h-5 text-orange-600" />}
                title="Secure & Private"
                description="Your data is encrypted and never shared with third parties"
              />
            </div>

            {/* Security Badge */}
            <div className="mt-8 p-5 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Lock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Bank-grade Security</h4>
                  <p className="text-sm text-gray-700">
                    We use OAuth 2.0 authentication. We never store your Zerodha password
                    and can only read your portfolio data (no trading access).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Connection Card */}
          <div className="order-1 lg:order-2 bg-white rounded-lg border border-gray-200 p-8 lg:sticky lg:top-8">
            {!isConnecting ? (
              <>
                {/* Connection Card - Initial State */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-4">
                    <Shield className="w-10 h-10 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Connect Your Account
                  </h3>
                  <p className="text-gray-600">
                    Securely link your Zerodha account to get started
                  </p>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                )}

                {/* Connect Button */}
                <button
                  onClick={handleConnect}
                  disabled={loading}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Connecting...</span>
                    </span>
                  ) : (
                    <span>Connect with Zerodha</span>
                  )}
                </button>

                {/* How it Works */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">How it works:</h4>
                  <ol className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        1
                      </span>
                      <span className="text-sm text-gray-700 pt-0.5">
                        Click "Connect with Zerodha" to open the login page
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        2
                      </span>
                      <span className="text-sm text-gray-700 pt-0.5">
                        Login with your Zerodha credentials
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        3
                      </span>
                      <span className="text-sm text-gray-700 pt-0.5">
                        Authorize access to view your portfolio
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        4
                      </span>
                      <span className="text-sm text-gray-700 pt-0.5">
                        Start managing your portfolio with AI insights
                      </span>
                    </li>
                  </ol>
                </div>
              </>
            ) : (
              <>
                {/* Connection Card - Waiting State */}
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
                    <RefreshCw className="w-10 h-10 text-blue-600 animate-spin" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Waiting for Authorization
                  </h3>
                  <p className="text-gray-600 mb-8">
                    Please complete the login process in the new window
                  </p>

                  {/* Status Indicators */}
                  <div className="space-y-4 mb-8">
                    <StatusItem
                      icon={<CheckCircle className="w-5 h-5 text-green-600" />}
                      text="Login window opened"
                      completed
                    />
                    <StatusItem
                      icon={<Eye className="w-5 h-5 text-blue-600" />}
                      text="Waiting for authorization..."
                      loading
                    />
                    <StatusItem
                      icon={<Shield className="w-5 h-5 text-gray-400" />}
                      text="Establishing secure connection"
                      pending
                    />
                  </div>

                  {/* Reopen Link */}
                  {loginUrl && (
                    <button
                      onClick={() => window.open(loginUrl, '_blank', 'width=600,height=800')}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-4 hover:underline"
                    >
                      Reopen login window
                    </button>
                  )}

                  {/* Cancel Button */}
                  <button
                    onClick={handleCancelConnection}
                    className="w-full py-3 border border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-colors"
                  >
                    Cancel Connection
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-white rounded-lg border border-gray-200 p-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900">
              Frequently Asked Questions
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FAQItem
              question="Is my data secure?"
              answer="Yes! We use bank-grade encryption and OAuth 2.0. We never store your password and only have read-only access to your portfolio."
            />
            <FAQItem
              question="Can you trade on my behalf?"
              answer="No. We only have permission to view your portfolio data. We cannot place orders or make any changes to your account."
            />
            <FAQItem
              question="Is this free?"
              answer="Yes, connecting your Zerodha account and accessing basic analytics is completely free."
            />
            <FAQItem
              question="Can I disconnect anytime?"
              answer="Absolutely! You can disconnect your account anytime from the dashboard. Your data will be deleted immediately."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Components
const FeatureItem: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({
  icon,
  title,
  description,
}) => (
  <div className="flex items-start gap-4 p-4 rounded-lg bg-white border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all">
    <div className="flex-shrink-0 p-2 bg-gray-50 rounded-lg">{icon}</div>
    <div>
      <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  </div>
);

const StatusItem: React.FC<{
  icon: React.ReactNode;
  text: string;
  completed?: boolean;
  loading?: boolean;
  pending?: boolean;
}> = ({ icon, text, completed, loading }) => (
  <div className="flex items-center justify-center gap-3">
    <div className={loading ? 'animate-pulse' : ''}>{icon}</div>
    <span
      className={`text-sm ${
        completed ? 'text-green-600 font-medium' : loading ? 'text-blue-600 font-medium' : 'text-gray-500'
      }`}
    >
      {text}
    </span>
  </div>
);

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => (
  <div className="p-5 rounded-lg bg-gray-50 border border-gray-200">
    <h4 className="font-semibold text-gray-900 mb-2">{question}</h4>
    <p className="text-sm text-gray-600">{answer}</p>
  </div>
);

export default ConnectZerodha;
