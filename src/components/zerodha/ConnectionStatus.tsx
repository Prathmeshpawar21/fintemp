/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/zerodha/ConnectionStatus.tsx
import React from 'react';
import { ZerodhaConnectionStatus } from '../../types/zerodha.types';
import { Wifi, WifiOff, Clock } from 'lucide-react';

interface Props {
  status: ZerodhaConnectionStatus;
}

const ConnectionStatus: React.FC<Props> = ({ status }) => {
  if (!status.is_connected) {
    return (
      <div className="flex items-center space-x-2 px-3 py-1.5 bg-gray-100 rounded-lg">
        <WifiOff className="w-4 h-4 text-gray-500" />
        <span className="text-xs text-gray-600">Not Connected</span>
      </div>
    );
  }

  if (!status.is_authenticated) {
    return (
      <div className="flex items-center space-x-2 px-3 py-1.5 bg-yellow-100 rounded-lg">
        <Clock className="w-4 h-4 text-yellow-600" />
        <span className="text-xs text-yellow-700">Authenticating...</span>
      </div>
    );
  }

  const formatTime = (timestamp?: string) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="flex items-center space-x-2 px-3 py-1.5 bg-green-100 rounded-lg">
      <div className="relative">
        <Wifi className="w-4 h-4 text-green-600" />
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-medium text-green-700">Connected</span>
        {/* {status.connected_at && (
          <span className="text-xs text-green-600">
            {formatTime(status.connected_at)}
          </span>
        )} */}
      </div>
    </div>
  );
};

export default ConnectionStatus;
