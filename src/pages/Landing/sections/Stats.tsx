/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Landing/sections/Stats.tsx
import React from 'react';
import { Users, TrendingUp, Shield, Star, Quote } from 'lucide-react';

const Stats: React.FC = () => {
  const stats = [
    {
      icon: Users,
      value: '1k+',
      label: 'Active Users',
      suffix: 'and growing',
    },
    {
      icon: TrendingUp,
      value: '$5M+',
      label: 'Assets Tracked',
      suffix: 'in portfolios',
    },
    {
      icon: Shield,
      value: '100%',
      label: 'Secure',
      suffix: 'encrypted data',
    },
    {
      icon: Star,
      value: '4.9',
      label: 'User Rating',
      suffix: 'from 500+ reviews',
    },
  ];

  return (
    <section id="stats" className="stats-section">
      <div className="stats-container">
        {/* Background Effects */}
        <div className="stats-background">
          <div className="stats-orb orb-1"></div>
          <div className="stats-orb orb-2"></div>
        </div>

        {/* Main Content Wrapper */}
        <div className="stats-content">
          {/* Stats Grid */}
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="stat-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="stat-icon-wrapper">
                  <stat.icon className="stat-icon" />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-suffix">{stat.suffix}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="testimonial-section" data-aos="fade-up" data-aos-delay="500">
            <div className="testimonial-card">
              <div className="testimonial-quote-icon">
                <Quote className="h-8 w-8" />
              </div>
              
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="star-icon" />
                ))}
              </div>
              
              <p className="testimonial-text">
                "OmniAI transformed how I manage my investments. The AI insights
                helped me optimize my portfolio and increased my returns by 35% in
                just 6 months!"
              </p>
              
              <div className="testimonial-author">
                <div className="author-avatar">
                  <Users className="h-5 w-5" />
                </div>
                <div className="author-info">
                  <div className="author-name">Rajat Sharma</div>
                  <div className="author-role">Senior Software Engineer, Mumbai</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
