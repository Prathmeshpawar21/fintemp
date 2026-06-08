/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Analytics/Analytics.tsx
import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Download,
  Eye,
  EyeOff,
  Target,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  PiggyBank,
  Lightbulb,
  Info,
  BarChart3
} from 'lucide-react';

interface ChartData {
  category: string;
  amount: number;
  percentage: number;
  color: string;
  budgeted?: number;
  trend?: 'up' | 'down' | 'neutral';
}

interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  savings: number;
  investmentReturns?: number;
}

interface FinancialInsight {
  title: string;
  description: string;
  type: 'success' | 'warning' | 'info';
  icon: React.ElementType;
}

const Analytics: React.FC = () => {
  const [hideAmounts, setHideAmounts] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const spendingData: ChartData[] = [
    { category: 'Rent/EMI', amount: 25000, percentage: 42, color: 'bg-blue-500', budgeted: 25000, trend: 'neutral' },
    { category: 'Groceries', amount: 8200, percentage: 14, color: 'bg-green-500', budgeted: 8000, trend: 'up' },
    { category: 'Transportation', amount: 5000, percentage: 8, color: 'bg-yellow-500', budgeted: 6000, trend: 'down' },
    { category: 'Entertainment', amount: 4500, percentage: 8, color: 'bg-purple-500', budgeted: 3000, trend: 'up' },
    { category: 'Utilities', amount: 3200, percentage: 5, color: 'bg-orange-500', budgeted: 3500, trend: 'down' },
    { category: 'Shopping', amount: 3800, percentage: 6, color: 'bg-pink-500', budgeted: 4000, trend: 'down' },
    { category: 'Healthcare', amount: 2100, percentage: 4, color: 'bg-teal-500', budgeted: 2500, trend: 'down' },
    { category: 'Investments', amount: 15000, percentage: 25, color: 'bg-indigo-500', budgeted: 15000, trend: 'neutral' }
  ];

  const monthlyTrends: MonthlyData[] = [
    { month: 'Aug 2024', income: 130000, expenses: 52000, savings: 33000, investmentReturns: 1200 },
    { month: 'Sep 2024', income: 130000, expenses: 54500, savings: 30500, investmentReturns: 1450 },
    { month: 'Oct 2024', income: 87000, expenses: 51800, savings: 35200, investmentReturns: 1680 },
    { month: 'Nov 2024', income: 130000, expenses: 55200, savings: 29800, investmentReturns: 1890 },
    { month: 'Dec 2024', income: 90000, expenses: 48500, savings: 41500, investmentReturns: 2100 },
    { month: 'Jan 2025', income: 130000, expenses: 52300, savings: 32700, investmentReturns: 2350 }
  ];

  const insights: FinancialInsight[] = [
    {
      title: 'Great Savings Month!',
      description: 'You saved 38.5% of your income - above recommended 30%',
      type: 'success',
      icon: TrendingUp
    },
    {
      title: 'Entertainment Overspend',
      description: 'Entertainment exceeded budget by ₹1,500 (50% over)',
      type: 'warning',
      icon: AlertTriangle
    },
    {
      title: 'Investment Returns',
      description: 'Your portfolio grew by 12.3% this month',
      type: 'success',
      icon: Target
    },
    {
      title: 'Transportation Savings',
      description: 'Saved ₹1,000 by using metro more often',
      type: 'success',
      icon: CheckCircle
    }
  ];

  const currentMonth = monthlyTrends[monthlyTrends.length - 1];
  const previousMonth = monthlyTrends[monthlyTrends.length - 2];
  const totalBudgeted = spendingData.reduce((sum, item) => sum + (item.budgeted || 0), 0);
  const totalSpent = spendingData.reduce((sum, item) => sum + item.amount, 0);
  const budgetVariance = ((totalSpent - totalBudgeted) / totalBudgeted) * 100;

  const expenseChange = ((currentMonth.expenses - previousMonth.expenses) / previousMonth.expenses) * 100;
  const savingsChange = ((currentMonth.savings - previousMonth.savings) / previousMonth.savings) * 100;

  const financialHealthScore = useMemo(() => {
    const savingsRate = (currentMonth.savings / currentMonth.income) * 100;
    const budgetAdherence = Math.max(0, 100 - Math.abs(budgetVariance));
    const expenseControl = expenseChange < 0 ? 100 : Math.max(0, 100 - Math.abs(expenseChange));
    
    return Math.round((savingsRate * 0.4 + budgetAdherence * 0.3 + expenseControl * 0.3));
  }, [currentMonth, budgetVariance, expenseChange]);

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Attention';
  };

  const getTrendIcon = (trend: string | undefined) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-3.5 w-3.5 text-red-500" />;
      case 'down': return <TrendingDown className="h-3.5 w-3.5 text-green-500" />;
      default: return null;
    }
  };

  const exportCSV = () => {
    const headers = ['Category', 'Budgeted', 'Spent', '% of Income'];
    const csvContent = [
      headers.join(','),
      ...spendingData.map(item => [
        item.category,
        item.budgeted || 0,
        item.amount,
        `${((item.amount / currentMonth.income) * 100).toFixed(1)}%`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `analytics-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="p-6 max-w-[1600px] mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold bg-gradient-to-r from-slate-900 to-blue-700 bg-clip-text text-transparent">
              Financial Analytics
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Track spending patterns and financial health
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 bg-white/80 backdrop-blur-xl border border-white/60 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">Last 3 Months</option>
              <option value="year">This Year</option>
            </select>

            <button
              onClick={() => setHideAmounts(!hideAmounts)}
              className="p-2 bg-white/80 backdrop-blur-xl border border-white/60 text-slate-600 rounded-xl hover:shadow-lg transition-all"
              title={hideAmounts ? 'Show amounts' : 'Hide amounts'}
            >
              {hideAmounts ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
            
            <button
              onClick={exportCSV}
              className="p-2 bg-white/80 backdrop-blur-xl border border-white/60 text-slate-600 rounded-xl hover:shadow-lg transition-all"
              title="Export CSV"
            >
              <Download className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 shadow-sm group-hover:scale-110 transition-transform">
                <DollarSign className="h-5 w-5 text-blue-600" />
              </div>
              <span className="inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg text-green-700 bg-green-100">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +12.5%
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">
              {hideAmounts ? '₹••••••' : '₹1,56,700'}
            </p>
            <p className="text-sm text-slate-600">Net Worth</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-green-100 to-green-50 shadow-sm group-hover:scale-110 transition-transform">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <span className="inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg text-green-700 bg-green-100">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +3.2%
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">
              {hideAmounts ? '₹••••••' : `₹${currentMonth.income.toLocaleString()}`}
            </p>
            <p className="text-sm text-slate-600">Monthly Income</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-red-100 to-red-50 shadow-sm group-hover:scale-110 transition-transform">
                <TrendingDown className="h-5 w-5 text-red-600" />
              </div>
              <span className={`inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg ${
                expenseChange < 0 ? 'text-green-700 bg-green-100' : 'text-orange-700 bg-orange-100'
              }`}>
                {expenseChange < 0 ? <ArrowDownRight className="h-3 w-3 mr-1" /> : <ArrowUpRight className="h-3 w-3 mr-1" />}
                {Math.abs(expenseChange).toFixed(1)}%
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">
              {hideAmounts ? '₹••••••' : `₹${currentMonth.expenses.toLocaleString()}`}
            </p>
            <p className="text-sm text-slate-600">
              {((currentMonth.expenses / currentMonth.income) * 100).toFixed(1)}% of income
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-purple-100 to-purple-50 shadow-sm group-hover:scale-110 transition-transform">
                <PiggyBank className="h-5 w-5 text-purple-600" />
              </div>
              <span className={`inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg ${
                savingsChange >= 0 ? 'text-green-700 bg-green-100' : 'text-orange-700 bg-orange-100'
              }`}>
                {savingsChange >= 0 ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                {Math.abs(savingsChange).toFixed(1)}%
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">
              {((currentMonth.savings / currentMonth.income) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-slate-600">
              {hideAmounts ? '₹••••••' : `₹${currentMonth.savings.toLocaleString()}`} saved
            </p>
          </div>
        </div>

        {/* Financial Health Score */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg">
                  <Zap className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Financial Health Score</h3>
                  <p className="text-sm text-slate-600">Based on savings, budget adherence & expense control</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                  <p className="text-sm text-slate-600 mb-1">Savings Rate</p>
                  <p className="text-xl font-semibold text-green-600">
                    {((currentMonth.savings / currentMonth.income) * 100).toFixed(1)}%
                  </p>
                  <div className="w-full bg-green-200 rounded-full h-1.5 mt-2">
                    <div 
                      className="bg-green-500 h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(((currentMonth.savings / currentMonth.income) * 100) / 50 * 100, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-sm text-slate-600 mb-1">Budget Adherence</p>
                  <p className={`text-xl font-semibold ${budgetVariance <= 5 ? 'text-blue-600' : 'text-orange-600'}`}>
                    {Math.max(0, 100 - Math.abs(budgetVariance)).toFixed(0)}%
                  </p>
                  <div className="w-full bg-blue-200 rounded-full h-1.5 mt-2">
                    <div 
                      className={`h-1.5 rounded-full transition-all duration-500 ${budgetVariance <= 5 ? 'bg-blue-500' : 'bg-orange-500'}`}
                      style={{ width: `${Math.max(0, 100 - Math.abs(budgetVariance))}%` }}
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-lg border border-purple-200">
                  <p className="text-sm text-slate-600 mb-1">Expense Control</p>
                  <p className={`text-xl font-semibold ${expenseChange <= 0 ? 'text-purple-600' : 'text-red-600'}`}>
                    {expenseChange <= 0 ? '100' : Math.max(0, 100 - Math.abs(expenseChange)).toFixed(0)}%
                  </p>
                  <div className="w-full bg-purple-200 rounded-full h-1.5 mt-2">
                    <div 
                      className={`h-1.5 rounded-full transition-all duration-500 ${expenseChange <= 0 ? 'bg-purple-500' : 'bg-red-500'}`}
                      style={{ width: `${expenseChange <= 0 ? 100 : Math.max(0, 100 - Math.abs(expenseChange))}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="relative inline-flex items-center justify-center mb-3">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="6" fill="none" className="text-slate-200" />
                  <circle
                    cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round"
                    className={getHealthColor(financialHealthScore)}
                    style={{
                      strokeDasharray: `${2 * Math.PI * 40}`,
                      strokeDashoffset: `${2 * Math.PI * 40 * (1 - financialHealthScore / 100)}`,
                      transition: 'stroke-dashoffset 1s ease-in-out'
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-3xl font-bold ${getHealthColor(financialHealthScore)}`}>
                    {financialHealthScore}
                  </span>
                  <span className="text-xs text-slate-500">/100</span>
                </div>
              </div>
              <p className={`text-lg font-semibold ${getHealthColor(financialHealthScore)}`}>
                {getHealthLabel(financialHealthScore)}
              </p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          
          {/* Spending Breakdown */}

          <div className="xl:col-span-2 bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Spending Breakdown</h3>
                <p className="text-sm text-slate-600">
                  {hideAmounts ? '₹••••••' : `₹${currentMonth.income.toLocaleString()}`} salary allocation
                </p>
              </div>
            </div>
            
            {/* <div className="space-y-3">
              {spendingData.map((item, index) => (
                <div key={index} className="p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${item.color}`} />
                      <span className="font-medium text-slate-900">{item.category}</span>
                      {getTrendIcon(item.trend)}
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900">
                        {hideAmounts ? '₹••••' : `₹${item.amount.toLocaleString()}`}
                      </p>
                      <p className="text-sm text-slate-600">{item.percentage}%</p>
                    </div>
                  </div>
                  
                  <div className="w-full bg-slate-200 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full ${item.color} transition-all duration-500`}
                      style={{ width: `${(item.amount / currentMonth.income) * 100}%` }}
                    />
                  </div>
                  
                  {item.budgeted && (
                    <div className="flex items-center justify-between text-xs text-slate-600 mt-2">
                      <span>Budget: ₹{item.budgeted.toLocaleString()}</span>
                      <span className={item.amount > item.budgeted ? 'text-red-600' : 'text-green-600'}>
                        {item.amount > item.budgeted ? '+' : '−'}₹{Math.abs(item.amount - item.budgeted).toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div> */}

            {/* Summary */}
            <div className="mt-5 grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                <p className="text-sm text-slate-600 mb-1">Budgeted</p>
                <p className="text-lg font-semibold text-slate-900">
                  {hideAmounts ? '₹••••••' : `₹${totalBudgeted.toLocaleString()}`}
                </p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200">
                <p className="text-sm text-slate-600 mb-1">Spent</p>
                <p className="text-lg font-semibold text-slate-900">
                  {hideAmounts ? '₹••••••' : `₹${totalSpent.toLocaleString()}`}
                </p>
              </div>
              <div className={`text-center p-4 rounded-lg border ${
                budgetVariance <= 0 ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200' : 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-200'
              }`}>
                <p className="text-sm text-slate-600 mb-1">Variance</p>
                <p className={`text-lg font-semibold ${budgetVariance <= 0 ? 'text-green-600' : 'text-orange-600'}`}>
                  {budgetVariance <= 0 ? 'Under' : 'Over'} {Math.abs(budgetVariance).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>

          {/* Monthly Trends */}
          {/* <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Monthly Trends</h3>
                <p className="text-sm text-slate-600">Last 6 months</p>
              </div>
              <div className="p-2 bg-gradient-to-br from-slate-100 to-slate-50 rounded-lg">
                <BarChart3 className="h-5 w-5 text-slate-600" />
              </div>
            </div>
            
            <div className="space-y-4">
              {monthlyTrends.slice(-6).map((month, index) => (
                <div key={index} className="p-4 rounded-lg bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-slate-800">{month.month}</span>
                    <span className="text-sm text-slate-600 font-medium">
                      Net: {hideAmounts ? '₹••••' : `₹${month.savings.toLocaleString()}`}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="flex items-center gap-1.5 text-slate-600">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          Income
                        </span>
                        <span className="font-medium text-slate-900">
                          {hideAmounts ? '₹••••' : `₹${month.income.toLocaleString()}`}
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1">
                        <div className="bg-green-500 h-1 rounded-full" style={{ width: `${(month.income / 150000) * 100}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="flex items-center gap-1.5 text-slate-600">
                          <div className="w-2 h-2 bg-slate-500 rounded-full" />
                          Expenses
                        </span>
                        <span className="font-medium text-slate-900">
                          {hideAmounts ? '₹••••' : `₹${month.expenses.toLocaleString()}`}
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1">
                        <div className="bg-slate-500 h-1 rounded-full" style={{ width: `${(month.expenses / 150000) * 100}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="flex items-center gap-1.5 text-slate-600">
                          <div className="w-2 h-2 bg-blue-500 rounded-full" />
                          Savings
                        </span>
                        <span className="font-medium text-slate-900">
                          {hideAmounts ? '₹••••' : `₹${month.savings.toLocaleString()}`}
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1">
                        <div className="bg-blue-500 h-1 rounded-full" style={{ width: `${(month.savings / 150000) * 100}%` }} />
                      </div>
                    </div>

                    {month.investmentReturns && (
                      <div className="pt-2 border-t border-slate-200">
                        <div className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-1.5 text-purple-600">
                            <Target className="h-3 w-3" />
                            Returns
                          </span>
                          <span className="font-medium text-purple-600">
                            +{hideAmounts ? '₹•••' : `₹${month.investmentReturns.toLocaleString()}`}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div> */}

        </div>

        {/* Smart Insights */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 bg-gradient-to-br from-yellow-100 to-yellow-50 rounded-lg">
              <Lightbulb className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Smart Insights</h3>
              <p className="text-sm text-slate-600">AI-powered financial analysis</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.map((insight, index) => (
              <div 
                key={index} 
                className={`p-4 rounded-lg border ${
                  insight.type === 'success' ? 'bg-green-50 border-green-200' :
                  insight.type === 'warning' ? 'bg-orange-50 border-orange-200' :
                  'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    insight.type === 'success' ? 'bg-green-100' : 
                    insight.type === 'warning' ? 'bg-orange-100' : 
                    'bg-blue-100'
                  }`}>
                    <insight.icon className={`h-4 w-4 ${
                      insight.type === 'success' ? 'text-green-600' : 
                      insight.type === 'warning' ? 'text-orange-600' : 
                      'text-blue-600'
                    }`} />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 mb-1">{insight.title}</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{insight.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Monthly Summary */}
          <div className="mt-5 p-5 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 rounded-lg flex-shrink-0">
                <Calendar className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-semibold text-purple-900 mb-2">Monthly Summary</h4>
                <p className="text-sm text-purple-800 leading-relaxed">
                  You spent {((currentMonth.expenses / currentMonth.income) * 100).toFixed(1)}% and saved {((currentMonth.savings / currentMonth.income) * 100).toFixed(1)}% of your income.
                  {((currentMonth.savings / currentMonth.income) * 100) >= 30 
                    ? ' Excellent financial discipline! 🎉' 
                    : ' Consider increasing savings to 30%+ for better security. 💪'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Analytics;
