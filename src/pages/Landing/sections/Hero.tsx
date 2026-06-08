/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Landing/sections/Hero.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, TrendingUp, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="hero-section">
      {/* Animated Background */}
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="grid-overlay"></div>
      </div>

      <div className="hero-container">
        {/* Badge */}
        <div className="hero-badge" data-aos="fade-down">
          <Sparkles className="h-4 w-4" />
          <span>Powered by Advanced AI LLMs</span>
          <div className="badge-glow"></div>
        </div>

        {/* Main Headline */}
        <h1 className="hero-title" data-aos="fade-up" data-aos-delay="100">
          Take Control of Your{' '}
          <span className="gradient-text">Financial Future</span>
        </h1>

        {/* Subheadline */}
        <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="200">
          Connect your trading accounts, get AI-powered insights on your
          portfolio, salary, and income sources. Make smarter financial
          decisions with intelligence fine-tuned for finance.
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta" data-aos="fade-up" data-aos-delay="300">
          <Link to="/register" className="btn-hero-primary">
            <span>Start Free Analysis</span>
            <ArrowRight className="h-5 w-5" />
            <div className="btn-shine"></div>
          </Link>
          <a href="#features" className="btn-hero-secondary">
            <span>See How It Works</span>
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="hero-trust" data-aos="fade-up" data-aos-delay="400">
          <div className="trust-item">
            <Shield className="h-5 w-5 text-green-600" />
            <span>Bank-Grade Security</span>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-item">
            <TrendingUp className="h-5 w-5 trust-icon-primary" />
            <span>Real-Time Portfolio Insights</span>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-item">
            <Zap className="h-5 w-5 text-yellow-600" />
            <span>AI-Powered Analysis</span>
          </div>
        </div>

        {/* Floating Dashboard Preview */}
        <div className="hero-preview" data-aos="zoom-in" data-aos-delay="500">
          <div className="preview-card glass-card">
            <div className="preview-header">
              <div className="preview-dots">
                <span className="dot-red"></span>
                <span className="dot-yellow"></span>
                <span className="dot-green"></span>
              </div>
              <span className="preview-title">Portfolio Dashboard</span>
            </div>
            <div className="preview-content">
              <div className="preview-stat">
                <span className="stat-label">Total Portfolio Value</span>
                <span className="stat-value gradient-text">₹12,45,678</span>
                <span className="stat-change positive">+23.5% ↑</span>
              </div>
              <div className="preview-chart">
                <div className="chart-bar" style={{ height: '60%' }}></div>
                <div className="chart-bar" style={{ height: '80%' }}></div>
                <div className="chart-bar" style={{ height: '45%' }}></div>
                <div className="chart-bar" style={{ height: '90%' }}></div>
                <div className="chart-bar" style={{ height: '70%' }}></div>
                <div className="chart-bar" style={{ height: '95%' }}></div>
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default Hero;
