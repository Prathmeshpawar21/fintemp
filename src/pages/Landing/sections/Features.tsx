/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Landing/sections/Features.tsx
import React from 'react';
import {
  Brain,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  Coins,
  PieChart,
  Target,
  Bell,
} from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Insights',
      description:
        'Fine-tuned LLM models analyze your portfolio, salary, and income sources to provide actionable financial intelligence.',
    },
    {
      icon: TrendingUp,
      title: 'Stock Account Integration',
      description:
        'Connect your Zerodha, Groww, and other trading accounts for real-time portfolio tracking and analysis.',
    },
    {
      icon: BarChart3,
      title: 'Portfolio Analytics',
      description:
        'Visualize your investments with advanced charts, risk metrics, sector allocation, and performance benchmarks.',
    },
    {
      icon: Coins,
      title: 'Income Source Tracking',
      description:
        'Monitor all income streams including salary, dividends, interest, and passive income in one unified dashboard.',
    },
    {
      icon: Shield,
      title: 'Bank-Grade Security',
      description:
        'Enterprise-level encryption, OAuth authentication, and secure API connections protect your financial data.',
    },
    {
      icon: Zap,
      title: 'Real-Time Alerts',
      description:
        'Get instant notifications for portfolio changes, market movements, and AI-generated insights.',
    },
    {
      icon: PieChart,
      title: 'Asset Allocation',
      description:
        'Optimize your portfolio with AI recommendations on diversification and risk management strategies.',
    },
    {
      icon: Target,
      title: 'Goal-Based Planning',
      description:
        'Set financial goals and track progress with AI-powered projections and milestone tracking.',
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description:
        'Receive personalized alerts for investment opportunities, tax optimization, and expense anomalies.',
    },
  ];

  return (
    <section id="features" className="features-section">
      <div className="features-container">
        {/* Section Header */}
        <div className="section-header" data-aos="fade-up">
          <span className="section-badge">Features</span>
          <h2 className="section-title">
            Everything You Need for{' '}
            <span className="gradient-text">Financial Intelligence</span>
          </h2>
          <p className="section-subtitle">
            Our AI platform connects to your accounts and provides insights that
            traditional finance apps can't match
          </p>
        </div>

        {/* Features Grid */}
        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <div className="feature-icon-wrapper">
                <feature.icon className="feature-icon" />
              </div>
              <div className="feature-content">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
