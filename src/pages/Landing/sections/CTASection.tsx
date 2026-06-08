/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Landing/sections/CTASection.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <div className="cta-card glass-card" data-aos="zoom-in">
          {/* Background Effects */}
          <div className="cta-background">
            <div className="cta-orb orb-1"></div>
            <div className="cta-orb orb-2"></div>
            <div className="cta-grid"></div>
          </div>

          {/* Content */}
          <div className="cta-content">
            <div className="cta-badge">
              <Sparkles className="h-4 w-4" />
              <span>Start Your Journey Today</span>
            </div>

            <h2 className="cta-title">
              Ready to Transform Your{' '}
              <span className="gradient-text">Financial Future?</span>
            </h2>

            <p className="cta-subtitle">
              Join 10,000+ users who've already discovered the power of
              AI-driven financial planning. Get started in less than 2 minutes.
            </p>

            <div className="cta-buttons">
              <Link to="/register" className="btn-cta-primary">
                <span>Start Free Analysis</span>
                <ArrowRight className="h-5 w-5" />
                <div className="btn-shine"></div>
              </Link>
              <Link to="/pricing" className="btn-cta-secondary">
                <span>View Pricing</span>
              </Link>
            </div>

            <p className="cta-note">
              No credit card required • Free forever • Upgrade anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
