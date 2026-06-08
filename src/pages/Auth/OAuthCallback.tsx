/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import React, { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const OAuthCallback: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loginWithToken } = useAuth();           // ✅ use new loginWithToken
  const processedRef = useRef(false);

  useEffect(() => {
    const processCallback = async () => {
      if (processedRef.current) return;
      processedRef.current = true;

      const error = searchParams.get('error');
      const token = searchParams.get('token');     // ✅ backend sends 'token', not 'code'

      if (error) {
        toast.error('Google login cancelled or failed');
        navigate('/login', { replace: true });
        return;
      }

      if (!token) {
        // ✅ Log what params actually arrived for debugging
        console.error('❌ No token in callback URL. Params:', Object.fromEntries(searchParams));
        toast.error('Invalid OAuth callback - no token received');
        navigate('/login', { replace: true });
        return;
      }

      try {
        await loginWithToken(token);               // ✅ save token + fetch /auth/me
        toast.success('Google login successful!');
        window.location.href = '/dashboard';       // hard redirect to reset React state
      } catch (err: any) {
        console.error('OAuth callback error:', err);
        toast.error(err?.message || 'OAuth authentication failed');
        navigate('/login', { replace: true });
      }
    };

    processCallback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner size="lg" />
        <p className="mt-4 text-slate-600">Completing Google sign-in...</p>
        <p className="mt-2 text-sm text-slate-500">Please wait while we verify your account</p>
      </div>
    </div>
  );
};

export default OAuthCallback;