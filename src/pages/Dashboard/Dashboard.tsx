/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Dashboard/Dashboard.tsx
import React from 'react';
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign, 
  PieChart, 
  Target,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  TrendingUp as TrendUp,
  AlertCircle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface DashboardProps {
  onNavigate: (section: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const stats = [
    {
      label: 'Total Balance',
      value: '₹12,45,678',
      change: '+12.5%',
      // subtext: 'Across all accounts',
      isPositive: true,
      icon: DollarSign,
      iconBg: 'bg-gradient-to-br from-blue-100 to-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      label: 'Monthly Expenses',
      value: '₹45,230',
      change: '-8.2%',
      // subtext: 'vs last month',
      isPositive: true,
      icon: TrendingDown,
      iconBg: 'bg-gradient-to-br from-blue-100 to-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      label: 'Investments',
      value: '₹8,45,230',
      change: '+18.7%',
      // subtext: 'Portfolio growth',
      isPositive: true,
      icon: PieChart,
      iconBg: 'bg-gradient-to-br from-blue-100 to-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      label: 'Savings Goal',
      value: '68%',
      change: '₹2.3L saved',
      // subtext: 'On track',
      isPositive: true,
      icon: Target,
      iconBg: 'bg-gradient-to-br from-blue-100 to-blue-50',
      iconColor: 'text-blue-600'
    }
  ];

  const wealthData = [
    { month: 'Sep', value: 8.2, display: '₹8.2L' },
    { month: 'Oct', value: 9.1, display: '₹9.1L' },
    { month: 'Nov', value: 9.8, display: '₹9.8L' },
    { month: 'Dec', value: 10.5, display: '₹10.5L' },
    { month: 'Jan', value: 11.2, display: '₹11.2L' },
    { month: 'Feb', value: 12.4, display: '₹12.4L' }
  ];

  const insights = [
    {
      type: 'positive',
      icon: TrendUp,
      color: 'text-green-600',
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'Your savings rate increased by 15% this month. Great job!'
    },
    {
      type: 'warning',
      icon: AlertCircle,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'Entertainment expenses are 23% higher than last month'
    },
    {
      type: 'info',
      icon: Sparkles,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'You\'re on track to reach your ₹5L savings goal by June 2026'
    },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-3 py-2 rounded-lg shadow-lg border border-slate-200">
          <p className="text-sm font-semibold text-slate-900">{payload[0].payload.display}</p>
          <p className="text-xs text-slate-600">{payload[0].payload.month} 2025/26</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="p-6 max-w-[1600px] mx-auto space-y-6">
        
        <div>
          <h1 className="text-2xl font-semibold bg-gradient-to-r from-slate-900 to-blue-700 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Welcome back! Here's your financial overview
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            
            return (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${stat.iconBg} shadow-sm group-hover:scale-110 transition-transform`}>
                    <Icon className={`h-5 w-5 ${stat.iconColor}`} />
                  </div>
                  <span className={`inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg ${
                    stat.isPositive ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'
                  }`}>
                    {stat.isPositive ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-semibold text-slate-900 mb-1">{stat.value}</p>
                <p className="text-sm font-semibold text-slate-800 mb-0.5">{stat.label}</p>
                <p className="text-xs text-slate-500">{stat.subtext}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="lg:col-span-2 bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Wealth Growth</h3>
                <p className="text-sm text-slate-600 mt-1">Last 6 months performance</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-600">+51.2%</p>
                {/* <p className="text-xs text-slate-600 mt-1">Overall growth</p> */}
              </div>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={wealthData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis 
                    dataKey="month" 
                    stroke="#64748b"
                    style={{ fontSize: '12px', fontWeight: 500 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="#64748b"
                    style={{ fontSize: '12px' }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `₹${value}L`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    fill="url(#colorValue)"
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 5, stroke: '#fff' }}
                    activeDot={{ r: 7, strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="p-2 bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg">
                <Sparkles className="h-5 w-5 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">AI Insights</h3>
            </div>

            <div className="space-y-4">
              {insights.map((insight, idx) => {
                const Icon = insight.icon;
                return (
                  <div key={idx} className={`p-4 rounded-lg border ${insight.bg} ${insight.border}`}>
                    <div className="flex items-start gap-3">
                      <div className="p-1.5 rounded-lg bg-white/80 flex-shrink-0">
                        <Icon className={`h-4 w-4 ${insight.color}`} />
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {insight.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button className="w-full mt-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium">
              View All Insights
            </button>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="p-2 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg">
              <BarChart3 className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">This Month's Summary</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-xl border border-green-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-slate-700">Income</span>
                <div className="p-1.5 bg-white/80 rounded-lg shadow-sm">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
              </div>
              <p className="text-2xl font-semibold text-slate-900 mb-2">₹1,20,000</p>
              <p className="text-sm text-green-600 font-semibold flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                5% increase
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-5 rounded-xl border border-blue-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-slate-700">Expenses</span>
                <div className="p-1.5 bg-white/80 rounded-lg shadow-sm">
                  <TrendingDown className="h-4 w-4 text-blue-600" />
                </div>
              </div>
              <p className="text-2xl font-semibold text-slate-900 mb-2">₹45,230</p>
              <p className="text-sm text-green-600 font-semibold flex items-center gap-1">
                <ArrowDownRight className="w-3.5 h-3.5" />
                8% decrease
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-xl border border-purple-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-slate-700">Savings</span>
                <div className="p-1.5 bg-white/80 rounded-lg shadow-sm">
                  <DollarSign className="h-4 w-4 text-purple-600" />
                </div>
              </div>
              <p className="text-2xl font-semibold text-slate-900 mb-2">₹74,770</p>
              <p className="text-sm text-purple-600 font-semibold">62% savings rate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
