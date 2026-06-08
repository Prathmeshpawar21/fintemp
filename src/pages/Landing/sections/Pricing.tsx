/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Landing/sections/Pricing.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles, Zap, Rocket } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Basic',
      price: '$9',
      period: '/month',
      description: 'Perfect for beginners',
      features: [
        'Portfolio tracking',
        '10 AI consultations/month',
        'Basic analytics',
        'Email support',
      ],
      cta: 'Get Started',
      highlighted: false,
      icon: Zap,
    },
    {
      name: 'Standard',
      price: '$29',
      period: '/month',
      description: 'Most popular choice',
      features: [
        'Everything in Basic',
        '50 AI consultations/month',
        'Advanced analytics',
        'Priority support',
        'Custom reports',
      ],
      cta: 'Start Free Trial',
      highlighted: true,
      icon: Sparkles,
    },
    {
      name: 'Pro',
      price: '$49',
      period: '/month',
      description: 'For professional investors',
      features: [
        'Everything in Standard',
        'Unlimited AI consultations',
        'Tax optimization',
        '24/7 dedicated support',
        'API access',
        'Financial advisor',
      ],
      cta: 'Contact Sales',
      highlighted: false,
      icon: Rocket,
    },
  ];

  return (
    <section id="pricing" className="pricing-section">
      <div className="pricing-container">
        {/* Section Header */}
        <div className="section-header" data-aos="fade-up">
          <span className="section-badge">Pricing</span>
          <h2 className="section-title">
            Choose Your <span className="gradient-text">Perfect Plan</span>
          </h2>
          <p className="section-subtitle">
            Start free and upgrade as your portfolio grows
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <GlassCard
              key={index}
              className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              {plan.highlighted && (
                <div className="popular-badge">
                  <Sparkles className="h-4 w-4" />
                  <span>Most Popular</span>
                </div>
              )}

              <div className="pricing-header">
                <div className={`pricing-icon ${plan.highlighted ? 'highlighted' : ''}`}>
                  <plan.icon className="h-6 w-6" />
                </div>
                <h3 className="pricing-name">{plan.name}</h3>
                <p className="pricing-description">{plan.description}</p>
              </div>

              <div className="pricing-price">
                <span className="price-amount">{plan.price}</span>
                <span className="price-period">{plan.period}</span>
              </div>

              <ul className="pricing-features">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="pricing-feature">
                    <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/register"
                className={`pricing-cta ${plan.highlighted ? 'primary' : 'secondary'}`}
              >
                <span>{plan.cta}</span>
                {plan.highlighted && <div className="btn-shine"></div>}
              </Link>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
