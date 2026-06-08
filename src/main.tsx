/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App'

import AOS from 'aos'
import 'aos/dist/aos.css'
import { initGA } from './utils/ga'

// Initialize GA4 — reads VITE_GA_MEASUREMENT_ID from env
initGA()

// Initialize AOS with optimized settings
AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 100,
  delay: 50,
  disable: false,
  anchorPlacement: 'top-bottom',
  mirror: false,
})

window.addEventListener('load', () => {
  AOS.refresh()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
