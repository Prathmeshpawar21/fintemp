/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import ReactGA from 'react-ga4';

// Initialize GA4 from env variable — never hardcode measurement IDs
// Staging and production use different IDs via VITE_GA_MEASUREMENT_ID
export const initGA = (): void => {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!measurementId) {
    console.warn('⚠️ VITE_GA_MEASUREMENT_ID not set — GA tracking disabled');
    return;
  }
  ReactGA.initialize(measurementId, {
    gaOptions: {
      send_page_view: false, // We send manually via trackPageView
    },
  });
};

export const trackPageView = (path: string): void => {
  ReactGA.send({
    hitType: 'pageview',
    page: path,
  });
};
