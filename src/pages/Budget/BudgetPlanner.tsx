/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Budget/BudgetPlanner.tsx
import React, { useState, useMemo } from 'react';
import { 
  PiggyBank, 
  TrendingUp, 
  TrendingDown,
  AlertCircle, 
  CheckCircle, 
  Plus, 
  Target,
  DollarSign,
  Zap,
  X,
  Save,
  RefreshCw,
  AlertTriangle,
  Info
} from 'lucide-react';

interface BudgetCategory {
  id: number;
  name: string;
  budgeted: number;
  spent: number;
  color: string;
  isEssential?: boolean;
}

interface BudgetInsight {
  type: 'warning' | 'success' | 'info';
  message: string;
}

const BudgetPlanner: React.FC = () => {
  const [budgetCategories, setBudgetCategories] = useState<BudgetCategory[]>([
    { id: 1, name: 'Rent/EMI', budgeted: 25000, spent: 25000, color: 'bg-blue-500', isEssential: true },
    { id: 2, name: 'Groceries', budgeted: 8000, spent: 6200, color: 'bg-green-500', isEssential: true },
    { id: 3, name: 'Transportation', budgeted: 5000, spent: 4200, color: 'bg-yellow-500', isEssential: true },
    { id: 4, name: 'Entertainment', budgeted: 4000, spent: 5500, color: 'bg-purple-500', isEssential: false },
    { id: 5, name: 'Utilities', budgeted: 3000, spent: 2800, color: 'bg-orange-500', isEssential: true },
    { id: 6, name: 'Shopping', budgeted: 6000, spent: 7200, color: 'bg-pink-500', isEssential: false },
    { id: 7, name: 'Healthcare', budgeted: 2000, spent: 1200, color: 'bg-teal-500', isEssential: true },
    { id: 8, name: 'Investments', budgeted: 15000, spent: 15000, color: 'bg-indigo-500', isEssential: true }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<BudgetCategory | null>(null);
  const [salaryAmount, setSalaryAmount] = useState(130000);
  const [newCategory, setNewCategory] = useState({ 
    name: '', 
    budgeted: '', 
    color: 'bg-gray-500',
    isEssential: false
  });

  const totalBudgeted = budgetCategories.reduce((sum, cat) => sum + cat.budgeted, 0);
  const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);
  const remainingBudget = totalBudgeted - totalSpent;
  const totalSavings = salaryAmount - totalSpent;
  const savingsRate = ((totalSavings / salaryAmount) * 100);

  const essentialCategories = budgetCategories.filter(cat => cat.isEssential);
  const nonEssentialCategories = budgetCategories.filter(cat => !cat.isEssential);
  const essentialSpent = essentialCategories.reduce((sum, cat) => sum + cat.spent, 0);
  const nonEssentialSpent = nonEssentialCategories.reduce((sum, cat) => sum + cat.spent, 0);

  const budgetInsights = useMemo((): BudgetInsight[] => {
    const insights: BudgetInsight[] = [];
    
    const overBudgetCats = budgetCategories.filter(cat => cat.spent > cat.budgeted);
    if (overBudgetCats.length > 0) {
      insights.push({
        type: 'warning',
        message: `${overBudgetCats.length} categories are over budget. Review ${overBudgetCats[0].name}.`
      });
    }

    if (savingsRate > 30) {
      insights.push({
        type: 'success',
        message: `Excellent! You're saving ${savingsRate.toFixed(1)}% of your salary.`
      });
    } else if (savingsRate < 20) {
      insights.push({
        type: 'warning',
        message: `Your savings rate is ${savingsRate.toFixed(1)}%. Try to reach 20%.`
      });
    }

    const nonEssentialPercentage = (nonEssentialSpent / salaryAmount) * 100;
    if (nonEssentialPercentage > 25) {
      insights.push({
        type: 'info',
        message: `Lifestyle spending is ${nonEssentialPercentage.toFixed(1)}% of salary.`
      });
    }

    return insights;
  }, [budgetCategories, savingsRate, nonEssentialSpent, salaryAmount]);

  const getCategoryStatus = (category: BudgetCategory) => {
    const percentage = (category.spent / category.budgeted) * 100;
    if (percentage > 100) return 'over';
    if (percentage > 90) return 'warning';
    return 'good';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'over': return 'text-red-600';
      case 'warning': return 'text-orange-600';
      default: return 'text-green-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'over': return AlertCircle;
      case 'warning': return AlertTriangle;
      default: return CheckCircle;
    }
  };

  const handleAddCategory = () => {
    if (!newCategory.name || !newCategory.budgeted) return;
    
    const category: BudgetCategory = {
      id: Math.max(...budgetCategories.map(c => c.id), 0) + 1,
      name: newCategory.name,
      budgeted: parseFloat(newCategory.budgeted),
      spent: 0,
      color: newCategory.color,
      isEssential: newCategory.isEssential
    };
    
    setBudgetCategories([...budgetCategories, category]);
    setNewCategory({ name: '', budgeted: '', color: 'bg-gray-500', isEssential: false });
    setShowAddForm(false);
  };

  const handleUpdateCategory = (updatedCategory: BudgetCategory) => {
    setBudgetCategories(budgetCategories.map(cat => 
      cat.id === updatedCategory.id ? updatedCategory : cat
    ));
    setEditingCategory(null);
  };

  const handleDeleteCategory = (id: number) => {
    setBudgetCategories(budgetCategories.filter(cat => cat.id !== id));
  };

  const resetAllBudgets = () => {
    setBudgetCategories(budgetCategories.map(cat => ({ ...cat, spent: 0 })));
  };

  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-orange-500', 'bg-purple-500',
    'bg-yellow-500', 'bg-pink-500', 'bg-teal-500', 'bg-indigo-500'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="p-6 max-w-[1600px] mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold bg-gradient-to-r from-slate-900 to-blue-700 bg-clip-text text-transparent">
              Budget Planner
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Manage your monthly budget across {budgetCategories.length} categories
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={resetAllBudgets}
              className="px-4 py-2 bg-white/80 backdrop-blur-xl border border-white/60 text-slate-700 rounded-xl hover:shadow-lg transition-all text-sm font-medium"
            >
              <RefreshCw className="h-4 w-4 inline mr-2" />
              Reset Month
            </button>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:shadow-xl transition-all text-sm font-semibold"
            >
              <Plus className="h-4 w-4 inline mr-2" />
              Add Category
            </button>
          </div>
        </div>

        {/* Salary Input */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-slate-900 mb-3">Monthly Salary</h2>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  value={salaryAmount}
                  onChange={(e) => setSalaryAmount(parseFloat(e.target.value) || 0)}
                  className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter salary"
                />
                <span className="text-slate-600 font-medium">₹/month</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200">
              <p className="text-sm text-slate-600 mb-1">Total Savings</p>
              <p className="text-2xl font-bold text-green-600">₹{totalSavings.toLocaleString()}</p>
              <p className="text-sm text-slate-600 mt-1">{savingsRate.toFixed(1)}% savings rate</p>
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
                Budgeted
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">₹{totalBudgeted.toLocaleString()}</p>
            <p className="text-sm text-slate-600">{((totalBudgeted / salaryAmount) * 100).toFixed(1)}% of salary</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-red-100 to-red-50 shadow-sm group-hover:scale-110 transition-transform">
                <TrendingDown className="h-5 w-5 text-red-600" />
              </div>
              <span className="inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg text-red-700 bg-red-100">
                Spent
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">₹{totalSpent.toLocaleString()}</p>
            <p className="text-sm text-slate-600">{((totalSpent / salaryAmount) * 100).toFixed(1)}% of salary</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2.5 rounded-lg shadow-sm group-hover:scale-110 transition-transform ${
                remainingBudget >= 0 
                  ? 'bg-gradient-to-br from-green-100 to-green-50' 
                  : 'bg-gradient-to-br from-orange-100 to-orange-50'
              }`}>
                <DollarSign className={`h-5 w-5 ${remainingBudget >= 0 ? 'text-green-600' : 'text-orange-600'}`} />
              </div>
              <span className={`inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg ${
                remainingBudget >= 0 
                  ? 'text-green-700 bg-green-100' 
                  : 'text-orange-700 bg-orange-100'
              }`}>
                {remainingBudget >= 0 ? 'Available' : 'Over'}
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">₹{Math.abs(remainingBudget).toLocaleString()}</p>
            <p className="text-sm text-slate-600">{remainingBudget >= 0 ? 'Remaining' : 'Overspent'}</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2.5 rounded-lg shadow-sm group-hover:scale-110 transition-transform ${
                savingsRate >= 20 
                  ? 'bg-gradient-to-br from-purple-100 to-purple-50' 
                  : 'bg-gradient-to-br from-yellow-100 to-yellow-50'
              }`}>
                <PiggyBank className={`h-5 w-5 ${savingsRate >= 20 ? 'text-purple-600' : 'text-yellow-600'}`} />
              </div>
              <span className={`inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg ${
                savingsRate >= 20 
                  ? 'text-purple-700 bg-purple-100' 
                  : 'text-yellow-700 bg-yellow-100'
              }`}>
                Rate
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">{savingsRate.toFixed(1)}%</p>
            <p className="text-sm text-slate-600">Savings rate</p>
          </div>
        </div>

        {/* AI Insights */}
        {budgetInsights.length > 0 && (
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="p-2 bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg">
                <Zap className="h-5 w-5 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Budget Insights</h3>
            </div>
            <div className="space-y-3">
              {budgetInsights.map((insight, index) => (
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
                      {insight.type === 'warning' && <AlertCircle className="h-4 w-4 text-orange-600" />}
                      {insight.type === 'info' && <Info className="h-4 w-4 text-blue-600" />}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{insight.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Essential vs Lifestyle */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="p-2 bg-gradient-to-br from-red-100 to-red-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Essential Expenses</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Amount Spent</span>
                <span className="font-semibold text-lg text-slate-900">₹{essentialSpent.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">% of Salary</span>
                <span className="font-medium text-slate-900">{((essentialSpent / salaryAmount) * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2.5">
                <div 
                  className="bg-gradient-to-r from-red-500 to-red-600 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((essentialSpent / salaryAmount) * 100, 100)}%` }}
                ></div>
              </div>
              <p className="text-sm text-slate-600">{essentialCategories.length} essential categories</p>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="p-2 bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg">
                <Target className="h-5 w-5 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Lifestyle Expenses</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Amount Spent</span>
                <span className="font-semibold text-lg text-slate-900">₹{nonEssentialSpent.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">% of Salary</span>
                <span className="font-medium text-slate-900">{((nonEssentialSpent / salaryAmount) * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2.5">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-purple-600 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((nonEssentialSpent / salaryAmount) * 100, 100)}%` }}
                ></div>
              </div>
              <p className="text-sm text-slate-600">{nonEssentialCategories.length} lifestyle categories</p>
            </div>
          </div>
        </div>

        {/* Add Form */}
        {showAddForm && (
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-slate-900">Add Category</h3>
              <button 
                onClick={() => setShowAddForm(false)} 
                className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-lg transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">Category Name</label>
                <input
                  type="text"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Gym, Insurance"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Monthly Budget (₹)</label>
                <input
                  type="number"
                  value={newCategory.budgeted}
                  onChange={(e) => setNewCategory({...newCategory, budgeted: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0.00"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
                <div className="flex gap-6 pt-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={newCategory.isEssential}
                      onChange={() => setNewCategory({...newCategory, isEssential: true})}
                      className="mr-2 text-red-600"
                    />
                    <span className="text-sm font-medium text-slate-700">Essential</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={!newCategory.isEssential}
                      onChange={() => setNewCategory({...newCategory, isEssential: false})}
                      className="mr-2 text-purple-600"
                    />
                    <span className="text-sm font-medium text-slate-700">Lifestyle</span>
                  </label>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-3">Color</label>
                <div className="flex flex-wrap gap-3">
                  {colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setNewCategory({...newCategory, color})}
                      className={`w-8 h-8 rounded-full ${color} ${newCategory.color === color ? 'ring-2 ring-offset-2 ring-slate-400' : ''} hover:scale-110 transition-transform`}
                    />
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex gap-3">
              <button
                onClick={handleAddCategory}
                className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
              >
                <Plus className="h-4 w-4 inline mr-2" />
                Add Category
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="px-6 py-2.5 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-all text-sm font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Categories List */}
        {/* <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
          <h3 className="text-lg font-semibold text-slate-900 mb-5">
            Budget Categories
          </h3>
          
          <div className="space-y-3">
            {budgetCategories.map((category) => {
              const status = getCategoryStatus(category);
              const StatusIcon = getStatusIcon(status);
              const percentage = Math.min((category.spent / category.budgeted) * 100, 100);
              
              return (
                <div key={category.id} className="p-4 hover:bg-slate-50 rounded-lg transition-all group border border-slate-100">
                  {editingCategory?.id === category.id ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Budget (₹)</label>
                          <input
                            type="number"
                            value={editingCategory.budgeted}
                            onChange={(e) => setEditingCategory({...editingCategory, budgeted: parseFloat(e.target.value) || 0})}
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            step="0.01"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Spent (₹)</label>
                          <input
                            type="number"
                            value={editingCategory.spent}
                            onChange={(e) => setEditingCategory({...editingCategory, spent: parseFloat(e.target.value) || 0})}
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            step="0.01"
                          />
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleUpdateCategory(editingCategory)}
                          className="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
                        >
                          <Save className="h-4 w-4 inline mr-2" />
                          Save
                        </button>
                        <button
                          onClick={() => setEditingCategory(null)}
                          className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-all text-sm font-medium"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3 flex-1">
                          <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-semibold text-slate-900">{category.name}</h4>
                            {category.isEssential ? (
                              <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full font-medium">Essential</span>
                            ) : (
                              <span className="bg-purple-100 text-purple-600 text-xs px-2 py-0.5 rounded-full font-medium">Lifestyle</span>
                            )}
                            <StatusIcon className={`h-4 w-4 ${getStatusColor(status)}`} />
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-sm font-medium text-slate-900">
                              ₹{category.spent.toLocaleString()} / ₹{category.budgeted.toLocaleString()}
                            </p>
                            <p className={`text-xs font-medium ${getStatusColor(status)}`}>
                              {percentage.toFixed(1)}% used
                            </p>
                          </div>
                          
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => setEditingCategory(category)}
                              className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                            >
                              <Save className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteCategory(category.id)}
                              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-2">
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all duration-500 ${
                              status === 'over' ? 'bg-red-500' : 
                              status === 'warning' ? 'bg-orange-500' : 
                              'bg-green-500'
                            }`}
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between text-sm">
                        <span className={category.spent > category.budgeted ? 'text-red-600 font-medium' : 'text-green-600 font-medium'}>
                          {category.spent > category.budgeted 
                            ? `Over by ₹${(category.spent - category.budgeted).toLocaleString()}`
                            : `₹${(category.budgeted - category.spent).toLocaleString()} remaining`
                          }
                        </span>
                        <span className="text-slate-600">{((category.spent / salaryAmount) * 100).toFixed(1)}% of salary</span>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div> */}


      </div>
    </div>
  );
};

export default BudgetPlanner;
