/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Goals/GoalTracker.tsx
import React, { useState, useMemo } from 'react';
import { 
  Target, 
  Plus, 
  Calendar, 
  TrendingUp, 
  Award, 
  Trash2,
  Zap,
  Clock,
  PiggyBank,
  AlertTriangle,
  CheckCircle,
  Info,
  X,
  Save,
  DollarSign
} from 'lucide-react';

interface FinancialGoal {
  id: number;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  createdDate: string;
  monthlyContribution?: number;
  autoSave?: boolean;
  description?: string;
}

interface GoalInsight {
  type: 'success' | 'warning' | 'info';
  message: string;
}

const GoalTracker: React.FC = () => {
  const [goals, setGoals] = useState<FinancialGoal[]>([
    {
      id: 1,
      name: 'Emergency Fund',
      targetAmount: 500000,
      currentAmount: 325000,
      targetDate: '2024-12-31',
      category: 'Safety Net',
      priority: 'high',
      createdDate: '2024-01-01',
      monthlyContribution: 25000,
      autoSave: true,
      description: '6 months of salary for financial security'
    },
    {
      id: 2,
      name: 'Europe Vacation',
      targetAmount: 200000,
      currentAmount: 130000,
      targetDate: '2024-08-15',
      category: 'Travel',
      priority: 'medium',
      createdDate: '2024-01-01',
      monthlyContribution: 15000,
      autoSave: false,
      description: '15-day Europe trip'
    },
    {
      id: 3,
      name: 'House Down Payment',
      targetAmount: 1000000,
      currentAmount: 280000,
      targetDate: '2025-06-30',
      category: 'Real Estate',
      priority: 'high',
      createdDate: '2024-01-01',
      monthlyContribution: 35000,
      autoSave: true,
      description: '20% down payment for 2BHK'
    },
    {
      id: 4,
      name: 'New Car',
      targetAmount: 800000,
      currentAmount: 195000,
      targetDate: '2024-10-31',
      category: 'Vehicle',
      priority: 'medium',
      createdDate: '2024-01-01',
      monthlyContribution: 20000,
      autoSave: false,
      description: 'Mid-range SUV'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState<FinancialGoal | null>(null);
  const [monthlySalary, setMonthlySalary] = useState(130000);
  
  const [newGoal, setNewGoal] = useState({
    name: '',
    targetAmount: '',
    currentAmount: '0',
    targetDate: '',
    category: '',
    priority: 'medium' as 'high' | 'medium' | 'low',
    monthlyContribution: '',
    autoSave: false,
    description: ''
  });

  const categories = [
    'Safety Net', 'Travel', 'Real Estate', 'Vehicle', 'Investment', 
    'Education', 'Healthcare', 'Wedding', 'Business', 'Gadgets', 'Other'
  ];

  const getProgressPercentage = (goal: FinancialGoal) => {
    return Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  };

  const getDaysRemaining = (targetDate: string) => {
    const today = new Date();
    const target = new Date(targetDate);
    const timeDiff = target.getTime() - today.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
  };

  const getRequiredMonthlyAmount = (goal: FinancialGoal) => {
    const remaining = goal.targetAmount - goal.currentAmount;
    const daysRemaining = getDaysRemaining(goal.targetDate);
    const monthsRemaining = Math.max(daysRemaining / 30, 1);
    return remaining / monthsRemaining;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return 'bg-green-500';
    if (percentage >= 75) return 'bg-blue-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  const totalGoalAmount = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const totalSavedAmount = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const totalMonthlyContribution = goals.reduce((sum, goal) => sum + (goal.monthlyContribution || 0), 0);
  const overallProgress = totalGoalAmount > 0 ? (totalSavedAmount / totalGoalAmount) * 100 : 0;
  const completedGoals = goals.filter(goal => getProgressPercentage(goal) >= 100).length;

  const goalInsights = useMemo((): GoalInsight[] => {
    const insights: GoalInsight[] = [];
    const totalMonthlyContributions = goals.reduce((sum, goal) => sum + (goal.monthlyContribution || 0), 0);
    const contributionPercentage = (totalMonthlyContributions / monthlySalary) * 100;

    if (contributionPercentage > 50) {
      insights.push({
        type: 'warning',
        message: `You're allocating ${contributionPercentage.toFixed(1)}% of salary to goals.`
      });
    } else if (contributionPercentage < 20) {
      insights.push({
        type: 'info',
        message: `You're saving ${contributionPercentage.toFixed(1)}% for goals. Consider increasing.`
      });
    } else {
      insights.push({
        type: 'success',
        message: `Great balance! ${contributionPercentage.toFixed(1)}% allocated to goals.`
      });
    }

    const urgentGoals = goals.filter(goal => {
      const daysRemaining = getDaysRemaining(goal.targetDate);
      const progressPercentage = getProgressPercentage(goal);
      return daysRemaining > 0 && daysRemaining <= 90 && progressPercentage < 75;
    });

    if (urgentGoals.length > 0) {
      insights.push({
        type: 'warning',
        message: `${urgentGoals.length} goals need attention - deadlines approaching.`
      });
    }

    const completed = goals.filter(goal => getProgressPercentage(goal) >= 100);
    if (completed.length > 0) {
      insights.push({
        type: 'success',
        message: `Congratulations! ${completed.length} goals completed!`
      });
    }

    return insights;
  }, [goals, monthlySalary]);

  const handleAddGoal = () => {
    if (!newGoal.name || !newGoal.targetAmount || !newGoal.targetDate || !newGoal.category) {
      return;
    }

    const goal: FinancialGoal = {
      id: Math.max(...goals.map(g => g.id), 0) + 1,
      name: newGoal.name,
      targetAmount: parseFloat(newGoal.targetAmount),
      currentAmount: parseFloat(newGoal.currentAmount) || 0,
      targetDate: newGoal.targetDate,
      category: newGoal.category,
      priority: newGoal.priority,
      createdDate: new Date().toISOString().split('T')[0],
      monthlyContribution: parseFloat(newGoal.monthlyContribution) || 0,
      autoSave: newGoal.autoSave,
      description: newGoal.description
    };

    setGoals([...goals, goal]);
    resetForm();
  };

  const handleUpdateGoal = (updatedGoal: FinancialGoal) => {
    setGoals(goals.map(goal => goal.id === updatedGoal.id ? updatedGoal : goal));
    setEditingGoal(null);
  };

  const handleDeleteGoal = (goalId: number) => {
    setGoals(goals.filter(goal => goal.id !== goalId));
  };

  const addContribution = (goalId: number, amount: number) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        return { ...goal, currentAmount: goal.currentAmount + amount };
      }
      return goal;
    }));
  };

  const resetForm = () => {
    setNewGoal({
      name: '',
      targetAmount: '',
      currentAmount: '0',
      targetDate: '',
      category: '',
      priority: 'medium',
      monthlyContribution: '',
      autoSave: false,
      description: ''
    });
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="p-6 max-w-[1600px] mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold bg-gradient-to-r from-slate-900 to-blue-700 bg-clip-text text-transparent">
              Financial Goals
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Track {goals.length} goals • {completedGoals} completed • ₹{totalMonthlyContribution.toLocaleString()}/month
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:shadow-xl transition-all text-sm font-semibold"
          >
            <Plus className="h-4 w-4 inline mr-2" />
            Add Goal
          </button>
        </div>

        {/* Salary Allocation */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-slate-900 mb-3">Monthly Allocation</h2>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  value={monthlySalary}
                  onChange={(e) => setMonthlySalary(parseFloat(e.target.value) || 0)}
                  className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Monthly salary"
                />
                <span className="text-slate-600 font-medium">₹/month</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200">
              <p className="text-sm text-slate-600 mb-1">Total Saved</p>
              <p className="text-2xl font-bold text-green-600">₹{totalSavedAmount.toLocaleString()}</p>
              <p className="text-sm text-slate-600 mt-1">{((totalMonthlyContribution / monthlySalary) * 100).toFixed(1)}% allocated</p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 shadow-sm group-hover:scale-110 transition-transform">
                <Target className="h-5 w-5 text-blue-600" />
              </div>
              <span className="inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg text-blue-700 bg-blue-100">
                Active
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">{goals.length}</p>
            <p className="text-sm text-slate-600">{completedGoals} completed</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-green-100 to-green-50 shadow-sm group-hover:scale-110 transition-transform">
                <PiggyBank className="h-5 w-5 text-green-600" />
              </div>
              <span className="inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg text-green-700 bg-green-100">
                Saved
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">₹{totalSavedAmount.toLocaleString()}</p>
            <p className="text-sm text-slate-600">of ₹{totalGoalAmount.toLocaleString()}</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-purple-100 to-purple-50 shadow-sm group-hover:scale-110 transition-transform">
                <Award className="h-5 w-5 text-purple-600" />
              </div>
              <span className="inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg text-purple-700 bg-purple-100">
                Progress
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">{overallProgress.toFixed(1)}%</p>
            <p className="text-sm text-slate-600">Overall completion</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-orange-100 to-orange-50 shadow-sm group-hover:scale-110 transition-transform">
                <Calendar className="h-5 w-5 text-orange-600" />
              </div>
              <span className="inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg text-orange-700 bg-orange-100">
                Monthly
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">₹{totalMonthlyContribution.toLocaleString()}</p>
            <p className="text-sm text-slate-600">Contribution</p>
          </div>
        </div>

        {/* AI Insights */}
        {goalInsights.length > 0 && (
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="p-2 bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg">
                <Zap className="h-5 w-5 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Goal Insights</h3>
            </div>
            <div className="space-y-3">
              {goalInsights.map((insight, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${
                    insight.type === 'success' ? 'bg-green-50 border-green-200' :
                    insight.type === 'warning' ? 'bg-orange-50 border-orange-200' :
                    'bg-blue-50 border-blue-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 rounded-lg bg-white/80 flex-shrink-0">
                      {insight.type === 'success' && <CheckCircle className="h-4 w-4 text-green-600" />}
                      {insight.type === 'warning' && <AlertTriangle className="h-4 w-4 text-orange-600" />}
                      {insight.type === 'info' && <Info className="h-4 w-4 text-blue-600" />}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{insight.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Form */}
        {showAddForm && (
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-slate-900">Create New Goal</h3>
              <button 
                onClick={() => setShowAddForm(false)} 
                className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-lg transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">Goal Name</label>
                <input
                  type="text"
                  value={newGoal.name}
                  onChange={(e) => setNewGoal({...newGoal, name: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Dream Home"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Target Amount (₹)</label>
                <input
                  type="number"
                  value={newGoal.targetAmount}
                  onChange={(e) => setNewGoal({...newGoal, targetAmount: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="500000"
                  step="1000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Current Amount (₹)</label>
                <input
                  type="number"
                  value={newGoal.currentAmount}
                  onChange={(e) => setNewGoal({...newGoal, currentAmount: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0"
                  step="1000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Target Date</label>
                <input
                  type="date"
                  value={newGoal.targetDate}
                  onChange={(e) => setNewGoal({...newGoal, targetDate: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Monthly Contribution (₹)</label>
                <input
                  type="number"
                  value={newGoal.monthlyContribution}
                  onChange={(e) => setNewGoal({...newGoal, monthlyContribution: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="10000"
                  step="1000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                <select
                  value={newGoal.category}
                  onChange={(e) => setNewGoal({...newGoal, category: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Priority</label>
                <select
                  value={newGoal.priority}
                  onChange={(e) => setNewGoal({...newGoal, priority: e.target.value as 'high' | 'medium' | 'low'})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">Description (Optional)</label>
                <textarea
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({...newGoal, description: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={2}
                  placeholder="Why is this goal important?"
                />
              </div>

              <div className="md:col-span-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newGoal.autoSave}
                    onChange={(e) => setNewGoal({...newGoal, autoSave: e.target.checked})}
                    className="mr-2 text-blue-600 rounded"
                  />
                  <span className="text-sm font-medium text-slate-700">Enable automatic monthly contributions</span>
                </label>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={handleAddGoal}
                className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
              >
                <Plus className="h-4 w-4 inline mr-2" />
                Create Goal
              </button>
              <button
                onClick={resetForm}
                className="px-6 py-2.5 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-all text-sm font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Goals Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {goals.map((goal) => {
            const progress = getProgressPercentage(goal);
            const daysRemaining = getDaysRemaining(goal.targetDate);
            const isCompleted = progress >= 100;
            const isOverdue = daysRemaining < 0 && !isCompleted;
            const requiredMonthly = getRequiredMonthlyAmount(goal);

            return (
              <div key={goal.id} className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl hover:shadow-2xl transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h3 className="text-lg font-semibold text-slate-900">{goal.name}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(goal.priority)}`}>
                        {goal.priority.toUpperCase()}
                      </span>
                      {goal.autoSave && (
                        <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full font-medium">Auto</span>
                      )}
                    </div>
                    
                    <p className="text-sm text-slate-600 mb-2">{goal.category}</p>
                    {goal.description && (
                      <p className="text-sm text-slate-500 mb-3">{goal.description}</p>
                    )}
                    
                    <div className="flex items-center gap-3 text-sm">
                      <span className="flex items-center text-slate-600">
                        <Calendar className="h-3.5 w-3.5 mr-1" />
                        {new Date(goal.targetDate).toLocaleDateString()}
                      </span>
                      <span className={`flex items-center font-medium ${
                        isOverdue ? 'text-red-600' : 
                        daysRemaining <= 30 ? 'text-orange-600' : 
                        'text-green-600'
                      }`}>
                        <Clock className="h-3.5 w-3.5 mr-1" />
                        {isOverdue ? `${Math.abs(daysRemaining)}d overdue` : 
                         isCompleted ? 'Completed!' :
                         `${daysRemaining}d left`}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingGoal(goal)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    >
                      <Save className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteGoal(goal.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Progress</span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-semibold text-slate-900">{progress.toFixed(1)}%</span>
                      {isCompleted && <Award className="h-5 w-5 text-yellow-500" />}
                    </div>
                  </div>
                  
                  <div className="w-full bg-slate-200 rounded-full h-2.5 mb-2">
                    <div
                      className={`h-2.5 rounded-full transition-all duration-500 ${getProgressColor(progress)}`}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">₹{goal.currentAmount.toLocaleString()}</span>
                    <span className="font-semibold text-slate-900">₹{goal.targetAmount.toLocaleString()}</span>
                  </div>
                </div>

                {/* Actions */}
                {!isCompleted ? (
                  <div className="space-y-3">
                    <div className="bg-gradient-to-br from-slate-50 to-blue-50 p-4 rounded-lg border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700">Quick Add</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => addContribution(goal.id, 1000)}
                            className="bg-blue-100 hover:bg-blue-200 text-blue-600 text-xs px-2 py-1 rounded transition-colors font-medium"
                          >
                            +₹1K
                          </button>
                          <button
                            onClick={() => addContribution(goal.id, 5000)}
                            className="bg-blue-100 hover:bg-blue-200 text-blue-600 text-xs px-2 py-1 rounded transition-colors font-medium"
                          >
                            +₹5K
                          </button>
                          <button
                            onClick={() => addContribution(goal.id, 10000)}
                            className="bg-blue-100 hover:bg-blue-200 text-blue-600 text-xs px-2 py-1 rounded transition-colors font-medium"
                          >
                            +₹10K
                          </button>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Remaining</span>
                        <span className="font-semibold text-slate-900">
                          ₹{(goal.targetAmount - goal.currentAmount).toLocaleString()}
                        </span>
                      </div>
                      
                      {daysRemaining > 0 && (
                        <div className="flex items-center justify-between text-sm mt-1">
                          <span className="text-slate-600">Required/month</span>
                          <span className={`font-medium ${
                            requiredMonthly > (goal.monthlyContribution || 0) ? 'text-red-600' : 'text-green-600'
                          }`}>
                            ₹{Math.ceil(requiredMonthly).toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>

                    {goal.monthlyContribution && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Monthly Contribution</span>
                        <span className="font-semibold text-blue-600">₹{goal.monthlyContribution.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center justify-center gap-2">
                      <Award className="h-6 w-6 text-green-600" />
                      <span className="text-green-800 font-semibold">Goal Achieved! 🎉</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {goals.length === 0 && (
          <div className="text-center py-12 bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 shadow-xl">
            <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-8 w-8 text-slate-400" />
            </div>
            <p className="text-slate-600 font-medium mb-2">No goals yet</p>
            <p className="text-sm text-slate-500 mb-6">Start by creating your first financial goal</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-semibold"
            >
              Create Your First Goal
            </button>
          </div>
        )}

        {/* Edit Modal */}
        {editingGoal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-semibold text-slate-900">Update Goal</h3>
                  <button
                    onClick={() => setEditingGoal(null)}
                    className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-lg transition-all"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Current Amount (₹)</label>
                    <input
                      type="number"
                      value={editingGoal.currentAmount}
                      onChange={(e) => setEditingGoal({...editingGoal, currentAmount: parseFloat(e.target.value) || 0})}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      step="1000"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Target Amount (₹)</label>
                    <input
                      type="number"
                      value={editingGoal.targetAmount}
                      onChange={(e) => setEditingGoal({...editingGoal, targetAmount: parseFloat(e.target.value) || 0})}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      step="1000"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Target Date</label>
                    <input
                      type="date"
                      value={editingGoal.targetDate}
                      onChange={(e) => setEditingGoal({...editingGoal, targetDate: e.target.value})}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Monthly Contribution (₹)</label>
                    <input
                      type="number"
                      value={editingGoal.monthlyContribution || 0}
                      onChange={(e) => setEditingGoal({...editingGoal, monthlyContribution: parseFloat(e.target.value) || 0})}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      step="1000"
                    />
                  </div>
                </div>
                
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => handleUpdateGoal(editingGoal)}
                    className="flex-1 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
                  >
                    <Save className="h-4 w-4 inline mr-2" />
                    Update Goal
                  </button>
                  <button
                    onClick={() => setEditingGoal(null)}
                    className="px-6 py-2.5 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-all text-sm font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoalTracker;
