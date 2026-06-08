/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/pages/Transactions/Transactions.tsx
import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Tag,
  Trash2,
  Download,
  Upload,
  X,
  Check,
  AlertCircle,
  Smartphone,
  CreditCard,
  Banknote,
  ChevronDown,
  ChevronUp,
  DollarSign
} from 'lucide-react';

interface Transaction {
  id: number;
  description: string;
  amount: number;
  category: string;
  date: string;
  type: 'income' | 'expense';
  paymentMethod?: 'upi' | 'card' | 'cash' | 'bank_transfer';
  isRecurring?: boolean;
  tags?: string[];
}

const Transactions: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, description: 'Monthly Salary', amount: 130000, category: 'Salary', date: '2024-01-01', type: 'income', paymentMethod: 'bank_transfer' },
    { id: 2, description: 'Zomato Order', amount: -485, category: 'Food', date: '2024-01-15', type: 'expense', paymentMethod: 'upi', tags: ['delivery', 'dinner'] },
    { id: 3, description: 'Uber Ride', amount: -165, category: 'Transportation', date: '2024-01-14', type: 'expense', paymentMethod: 'upi' },
    { id: 4, description: 'Freelance Project', amount: 25000, category: 'Side Income', date: '2024-01-12', type: 'income', paymentMethod: 'bank_transfer' },
    { id: 5, description: 'Netflix Subscription', amount: -499, category: 'Entertainment', date: '2024-01-11', type: 'expense', paymentMethod: 'card', isRecurring: true },
    { id: 6, description: 'Grocery Shopping', amount: -2150, category: 'Food', date: '2024-01-10', type: 'expense', paymentMethod: 'upi', tags: ['grocery', 'weekly'] },
    { id: 7, description: 'Electricity Bill', amount: -1250, category: 'Bills', date: '2024-01-09', type: 'expense', paymentMethod: 'upi', isRecurring: true },
    { id: 8, description: 'SIP Investment', amount: -10000, category: 'Investment', date: '2024-01-08', type: 'expense', paymentMethod: 'bank_transfer', isRecurring: true },
    { id: 9, description: 'Dividend Received', amount: 1250, category: 'Investment', date: '2024-01-07', type: 'income', paymentMethod: 'bank_transfer' }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [newTransaction, setNewTransaction] = useState({
    description: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense' as 'income' | 'expense',
    paymentMethod: 'upi' as 'upi' | 'card' | 'cash' | 'bank_transfer',
    isRecurring: false,
    tags: [] as string[]
  });

  const categories = [
    'Salary', 'Side Income', 'Food', 'Transportation', 'Entertainment', 
    'Bills', 'Shopping', 'Healthcare', 'Investment', 'Education', 
    'Travel', 'Rent', 'Insurance', 'Other'
  ];

  const paymentMethods = [
    { value: 'upi', label: 'UPI', icon: Smartphone },
    { value: 'card', label: 'Card', icon: CreditCard },
    { value: 'cash', label: 'Cash', icon: Banknote },
    { value: 'bank_transfer', label: 'Bank Transfer', icon: TrendingUp }
  ];

  const filteredTransactions = useMemo(() => {
    let filtered = transactions.filter(transaction => {
      const matchesSearch = 
        transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = filterCategory === 'all' || transaction.category === filterCategory;
      const matchesType = filterType === 'all' || transaction.type === filterType;
      
      return matchesSearch && matchesCategory && matchesType;
    });

    filtered.sort((a, b) => {
      let compareValue = 0;
      
      if (sortBy === 'date') {
        compareValue = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortBy === 'amount') {
        compareValue = Math.abs(a.amount) - Math.abs(b.amount);
      }
      
      return sortOrder === 'asc' ? compareValue : -compareValue;
    });

    return filtered;
  }, [transactions, searchTerm, filterCategory, filterType, sortBy, sortOrder]);

  const handleAddTransaction = () => {
    if (!newTransaction.description || !newTransaction.amount || !newTransaction.category) {
      return;
    }

    const transaction: Transaction = {
      id: Math.max(...transactions.map(t => t.id), 0) + 1,
      description: newTransaction.description,
      amount: newTransaction.type === 'expense' ? -Math.abs(parseFloat(newTransaction.amount)) : Math.abs(parseFloat(newTransaction.amount)),
      category: newTransaction.category,
      date: newTransaction.date,
      type: newTransaction.type,
      paymentMethod: newTransaction.paymentMethod,
      isRecurring: newTransaction.isRecurring,
      tags: newTransaction.tags
    };

    setTransactions([transaction, ...transactions]);
    resetForm();
  };

  const handleDeleteTransaction = (id: number) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const resetForm = () => {
    setNewTransaction({
      description: '',
      amount: '',
      category: '',
      date: new Date().toISOString().split('T')[0],
      type: 'expense',
      paymentMethod: 'upi',
      isRecurring: false,
      tags: []
    });
    setShowAddForm(false);
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const netBalance = totalIncome - totalExpenses;
  const recurringExpenses = transactions.filter(t => t.type === 'expense' && t.isRecurring).reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="p-6 max-w-[1600px] mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold bg-gradient-to-r from-slate-900 to-blue-700 bg-clip-text text-transparent">
              Transactions
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Track and manage all your financial transactions
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-white/80 backdrop-blur-xl border border-white/60 text-slate-700 rounded-xl hover:shadow-lg transition-all text-sm font-medium">
              <Download className="h-4 w-4 inline mr-2" />
              Export
            </button>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:shadow-xl transition-all text-sm font-semibold"
            >
              <Plus className="h-4 w-4 inline mr-2" />
              Add Transaction
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-green-100 to-green-50 shadow-sm group-hover:scale-110 transition-transform">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <span className="inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg text-green-700 bg-green-100">
                Income
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">₹{totalIncome.toLocaleString()}</p>
            <p className="text-sm text-slate-600">Total income</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-red-100 to-red-50 shadow-sm group-hover:scale-110 transition-transform">
                <TrendingDown className="h-5 w-5 text-red-600" />
              </div>
              <span className="inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg text-red-700 bg-red-100">
                Expenses
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">₹{totalExpenses.toLocaleString()}</p>
            <p className="text-sm text-slate-600">Total expenses</p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-5 rounded-xl border border-white/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2.5 rounded-lg shadow-sm group-hover:scale-110 transition-transform ${
                netBalance >= 0 
                  ? 'bg-gradient-to-br from-blue-100 to-blue-50' 
                  : 'bg-gradient-to-br from-orange-100 to-orange-50'
              }`}>
                <DollarSign className={`h-5 w-5 ${netBalance >= 0 ? 'text-blue-600' : 'text-orange-600'}`} />
              </div>
              <span className={`inline-flex items-center text-xs font-semibold px-2 py-1 rounded-lg ${
                netBalance >= 0 
                  ? 'text-blue-700 bg-blue-100' 
                  : 'text-orange-700 bg-orange-100'
              }`}>
                Net
              </span>
            </div>
            <p className="text-2xl font-semibold text-slate-900 mb-1">₹{netBalance.toLocaleString()}</p>
            <p className="text-sm text-slate-600">Net balance</p>
          </div>
        </div>

        {/* Recurring Alert */}
        {recurringExpenses > 0 && (
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <AlertCircle className="h-4 w-4 text-orange-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Recurring Expenses</p>
                <p className="text-xs text-slate-600 mt-0.5">₹{recurringExpenses.toLocaleString()} in monthly recurring payments</p>
              </div>
            </div>
          </div>
        )}

        {/* Add Form */}
        {showAddForm && (
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-semibold text-slate-900">Add Transaction</h3>
              <button 
                onClick={() => setShowAddForm(false)} 
                className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-lg transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                <input
                  type="text"
                  value={newTransaction.description}
                  onChange={(e) => setNewTransaction({...newTransaction, description: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="What did you spend on?"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Amount (₹)</label>
                <input
                  type="number"
                  value={newTransaction.amount}
                  onChange={(e) => setNewTransaction({...newTransaction, amount: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="0.00"
                  step="0.01"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                <select
                  value={newTransaction.category}
                  onChange={(e) => setNewTransaction({...newTransaction, category: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="">Select category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Payment Method</label>
                <select
                  value={newTransaction.paymentMethod}
                  onChange={(e) => setNewTransaction({...newTransaction, paymentMethod: e.target.value as any})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  {paymentMethods.map(method => (
                    <option key={method.value} value={method.value}>{method.label}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
                <input
                  type="date"
                  value={newTransaction.date}
                  onChange={(e) => setNewTransaction({...newTransaction, date: e.target.value})}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex gap-6">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="income"
                    checked={newTransaction.type === 'income'}
                    onChange={(e) => setNewTransaction({...newTransaction, type: e.target.value as 'income' | 'expense'})}
                    className="mr-2 text-green-600"
                  />
                  <span className="text-sm font-medium text-slate-700">Income</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="expense"
                    checked={newTransaction.type === 'expense'}
                    onChange={(e) => setNewTransaction({...newTransaction, type: e.target.value as 'income' | 'expense'})}
                    className="mr-2 text-red-600"
                  />
                  <span className="text-sm font-medium text-slate-700">Expense</span>
                </label>
              </div>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={newTransaction.isRecurring}
                  onChange={(e) => setNewTransaction({...newTransaction, isRecurring: e.target.checked})}
                  className="mr-2 text-blue-600 rounded"
                />
                <span className="text-sm font-medium text-slate-700">Recurring transaction</span>
              </label>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={handleAddTransaction}
                className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all text-sm font-medium"
              >
                <Check className="h-4 w-4 inline mr-2" />
                Add Transaction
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

        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-5 shadow-xl">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full transition-all"
              />
            </div>
            
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            
            <button
              onClick={() => {
                if (sortBy === 'date') {
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                } else {
                  setSortBy('date');
                }
              }}
              className="px-4 py-2.5 bg-slate-100 rounded-lg hover:bg-slate-200 transition-all flex items-center gap-2"
            >
              <span className="text-sm font-medium text-slate-700">
                {sortBy === 'date' ? 'Date' : 'Amount'}
              </span>
              {sortOrder === 'desc' ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Transactions List */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 p-6 shadow-xl">
          <h3 className="text-lg font-semibold text-slate-900 mb-5">
            Recent Transactions ({filteredTransactions.length})
          </h3>
          
          <div className="space-y-3">
            {filteredTransactions.map((transaction) => {
              const PaymentIcon = paymentMethods.find(m => m.value === transaction.paymentMethod)?.icon || CreditCard;
              
              return (
                <div key={transaction.id} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-all group border border-slate-100">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      transaction.type === 'income' 
                        ? 'bg-gradient-to-br from-green-100 to-green-50' 
                        : 'bg-gradient-to-br from-red-100 to-red-50'
                    }`}>
                      {transaction.type === 'income' 
                        ? <TrendingUp className="h-5 w-5 text-green-600" /> 
                        : <TrendingDown className="h-5 w-5 text-red-600" />
                      }
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-slate-900">{transaction.description}</p>
                        {transaction.isRecurring && (
                          <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-medium">Recurring</span>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-3 text-xs text-slate-600">
                        <span className="flex items-center">
                          <Tag className="h-3 w-3 mr-1" />
                          {transaction.category}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(transaction.date).toLocaleDateString('en-IN')}
                        </span>
                        <span className="flex items-center">
                          <PaymentIcon className="h-3 w-3 mr-1" />
                          {paymentMethods.find(m => m.value === transaction.paymentMethod)?.label}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <p className={`font-bold text-lg ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-slate-900'
                    }`}>
                      {transaction.type === 'income' ? '+' : ''}₹{Math.abs(transaction.amount).toLocaleString()}
                    </p>
                    
                    <button
                      onClick={() => handleDeleteTransaction(transaction.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          
          {filteredTransactions.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-slate-400" />
              </div>
              <p className="text-slate-600 font-medium">No transactions found</p>
              <p className="text-sm text-slate-500 mt-1">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;







// import React, { useState, useMemo } from 'react';
// import { 
//   Plus, 
//   Search, 
//   Filter, 
//   TrendingUp, 
//   TrendingDown, 
//   Calendar, 
//   Tag,
//   Edit3,
//   Trash2,
//   Download,
//   Upload,
//   X,
//   Check,
//   AlertCircle,
//   Smartphone,
//   CreditCard,
//   Banknote,
//   ChevronDown,
//   ChevronUp
// } from 'lucide-react';

// interface Transaction {
//   id: number;
//   description: string;
//   amount: number;
//   category: string;
//   date: string;
//   type: 'income' | 'expense';
//   paymentMethod?: 'upi' | 'card' | 'cash' | 'bank_transfer';
//   isRecurring?: boolean;
//   tags?: string[];
// }

// const Transactions: React.FC = () => {
//   const [transactions, setTransactions] = useState<Transaction[]>([
//     { id: 1, description: 'Monthly Salary', amount: 130000, category: 'Salary', date: '2024-01-01', type: 'income', paymentMethod: 'bank_transfer' },
//     { id: 2, description: 'Zomato Order', amount: -485, category: 'Food', date: '2024-01-15', type: 'expense', paymentMethod: 'upi', tags: ['delivery', 'dinner'] },
//     { id: 3, description: 'Uber Ride', amount: -165, category: 'Transportation', date: '2024-01-14', type: 'expense', paymentMethod: 'upi' },
//     { id: 4, description: 'Freelance Project', amount: 25000, category: 'Side Income', date: '2024-01-12', type: 'income', paymentMethod: 'bank_transfer' },
//     { id: 5, description: 'Netflix Subscription', amount: -499, category: 'Entertainment', date: '2024-01-11', type: 'expense', paymentMethod: 'card', isRecurring: true },
//     { id: 6, description: 'Grocery Shopping', amount: -2150, category: 'Food', date: '2024-01-10', type: 'expense', paymentMethod: 'upi', tags: ['grocery', 'weekly'] },
//     { id: 7, description: 'Electricity Bill', amount: -1250, category: 'Bills', date: '2024-01-09', type: 'expense', paymentMethod: 'upi', isRecurring: true },
//     { id: 8, description: 'SIP Investment', amount: -10000, category: 'Investment', date: '2024-01-08', type: 'expense', paymentMethod: 'bank_transfer', isRecurring: true },
//     { id: 9, description: 'Dividend Received', amount: 1250, category: 'Investment', date: '2024-01-07', type: 'income', paymentMethod: 'bank_transfer' }
//   ]);

//   const [showAddForm, setShowAddForm] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterCategory, setFilterCategory] = useState('all');
//   const [filterType, setFilterType] = useState('all');
//   const [filterPaymentMethod, setFilterPaymentMethod] = useState('all');
//   const [dateRange, setDateRange] = useState('all');
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
//   const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

//   const [newTransaction, setNewTransaction] = useState({
//     description: '',
//     amount: '',
//     category: '',
//     date: new Date().toISOString().split('T')[0],
//     type: 'expense' as 'income' | 'expense',
//     paymentMethod: 'upi' as 'upi' | 'card' | 'cash' | 'bank_transfer',
//     isRecurring: false,
//     tags: [] as string[]
//   });

//   const categories = [
//     'Salary', 'Side Income', 'Food', 'Transportation', 'Entertainment', 
//     'Bills', 'Shopping', 'Healthcare', 'Investment', 'Education', 
//     'Travel', 'Rent', 'Insurance', 'Other'
//   ];

//   const paymentMethods = [
//     { value: 'upi', label: 'UPI', icon: Smartphone },
//     { value: 'card', label: 'Card', icon: CreditCard },
//     { value: 'cash', label: 'Cash', icon: Banknote },
//     { value: 'bank_transfer', label: 'Bank Transfer', icon: TrendingUp }
//   ];

//   // Enhanced filtering logic
//   const filteredTransactions = useMemo(() => {
//     let filtered = transactions.filter(transaction => {
//       const matchesSearch = 
//         transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         transaction.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         transaction.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
//       const matchesCategory = filterCategory === 'all' || transaction.category === filterCategory;
//       const matchesType = filterType === 'all' || transaction.type === filterType;
//       const matchesPaymentMethod = filterPaymentMethod === 'all' || transaction.paymentMethod === filterPaymentMethod;
      
//       let matchesDateRange = true;
//       if (dateRange !== 'all') {
//         const transactionDate = new Date(transaction.date);
//         const today = new Date();
        
//         switch (dateRange) {
//           case 'today':
//             matchesDateRange = transactionDate.toDateString() === today.toDateString();
//             break;
//           case 'week':
//             const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
//             matchesDateRange = transactionDate >= weekAgo;
//             break;
//           case 'month':
//             const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
//             matchesDateRange = transactionDate >= monthAgo;
//             break;
//         }
//       }
      
//       return matchesSearch && matchesCategory && matchesType && matchesPaymentMethod && matchesDateRange;
//     });

//     // Sort transactions
//     filtered.sort((a, b) => {
//       let compareValue = 0;
      
//       if (sortBy === 'date') {
//         compareValue = new Date(a.date).getTime() - new Date(b.date).getTime();
//       } else if (sortBy === 'amount') {
//         compareValue = Math.abs(a.amount) - Math.abs(b.amount);
//       }
      
//       return sortOrder === 'asc' ? compareValue : -compareValue;
//     });

//     return filtered;
//   }, [transactions, searchTerm, filterCategory, filterType, filterPaymentMethod, dateRange, sortBy, sortOrder]);

//   const handleAddTransaction = () => {
//     if (!newTransaction.description || !newTransaction.amount || !newTransaction.category) {
//       return;
//     }

//     const transaction: Transaction = {
//       id: Math.max(...transactions.map(t => t.id), 0) + 1,
//       description: newTransaction.description,
//       amount: newTransaction.type === 'expense' ? -Math.abs(parseFloat(newTransaction.amount)) : Math.abs(parseFloat(newTransaction.amount)),
//       category: newTransaction.category,
//       date: newTransaction.date,
//       type: newTransaction.type,
//       paymentMethod: newTransaction.paymentMethod,
//       isRecurring: newTransaction.isRecurring,
//       tags: newTransaction.tags
//     };

//     setTransactions([transaction, ...transactions]);
//     resetForm();
//   };

//   const handleDeleteTransaction = (id: number) => {
//     setTransactions(transactions.filter(t => t.id !== id));
//   };

//   const resetForm = () => {
//     setNewTransaction({
//       description: '',
//       amount: '',
//       category: '',
//       date: new Date().toISOString().split('T')[0],
//       type: 'expense',
//       paymentMethod: 'upi',
//       isRecurring: false,
//       tags: []
//     });
//     setShowAddForm(false);
//   };

//   // Calculate totals and insights
//   const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
//   const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + Math.abs(t.amount), 0);
//   const netBalance = totalIncome - totalExpenses;
//   const avgDailySpend = totalExpenses / 30;
//   const recurringExpenses = transactions.filter(t => t.type === 'expense' && t.isRecurring).reduce((sum, t) => sum + Math.abs(t.amount), 0);

//   // UPI transactions count
//   const upiTransactions = transactions.filter(t => t.paymentMethod === 'upi').length;
//   const totalTransactions = transactions.length;

//   return (
//     <div className="space-y-6">
//       {/* Enhanced Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Transaction Tracker</h1>
//           <p className="text-gray-600 mt-1">{transactions.length} transactions • {upiTransactions} UPI payments</p>
//         </div>
//         <div className="flex items-center space-x-3">
//           <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
//             <Upload className="h-4 w-4" />
//             <span>Import</span>
//           </button>
//           <button className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
//             <Download className="h-4 w-4" />
//             <span>Export</span>
//           </button>
//           <button
//             onClick={() => setShowAddForm(!showAddForm)}
//             className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//           >
//             <Plus className="h-5 w-5" />
//             <span>Add Transaction</span>
//           </button>
//         </div>
//       </div>

//       {/* Enhanced Summary Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
//           <div className="flex items-center justify-between mb-4">
//             <div className="p-3 bg-green-100 rounded-lg">
//               <TrendingUp className="h-6 w-6 text-green-600" />
//             </div>
//             <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">Income</span>
//           </div>
//           <p className="text-3xl font-bold text-gray-900">₹{totalIncome.toLocaleString()}</p>
//           <p className="text-sm text-gray-600 mt-1">This month</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
//           <div className="flex items-center justify-between mb-4">
//             <div className="p-3 bg-red-100 rounded-lg">
//               <TrendingDown className="h-6 w-6 text-red-600" />
//             </div>
//             <span className="text-sm font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">Expenses</span>
//           </div>
//           <p className="text-3xl font-bold text-gray-900">₹{totalExpenses.toLocaleString()}</p>
//           <p className="text-sm text-gray-600 mt-1">This month</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
//           <div className="flex items-center justify-between mb-4">
//             <div className={`p-3 rounded-lg ${netBalance >= 0 ? 'bg-blue-100' : 'bg-orange-100'}`}>
//               <TrendingUp className={`h-6 w-6 ${netBalance >= 0 ? 'text-blue-600' : 'text-orange-600'}`} />
//             </div>
//             <span className={`text-sm font-medium px-2 py-1 rounded-full ${netBalance >= 0 ? 'text-blue-600 bg-blue-50' : 'text-orange-600 bg-orange-50'}`}>Net</span>
//           </div>
//           <p className="text-3xl font-bold text-gray-900">₹{netBalance.toLocaleString()}</p>
//           <p className="text-sm text-gray-600 mt-1">This month</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
//           <div className="flex items-center justify-between mb-4">
//             <div className="p-3 bg-purple-100 rounded-lg">
//               <Calendar className="h-6 w-6 text-purple-600" />
//             </div>
//             <span className="text-sm font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full">Daily Avg</span>
//           </div>
//           <p className="text-3xl font-bold text-gray-900">₹{Math.round(avgDailySpend).toLocaleString()}</p>
//           <p className="text-sm text-gray-600 mt-1">Per day spend</p>
//         </div>
//       </div>

//       {/* Recurring Expenses Alert */}
//       {recurringExpenses > 0 && (
//         <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
//           <div className="flex items-center">
//             <AlertCircle className="h-5 w-5 text-yellow-600 mr-3" />
//             <div>
//               <p className="font-medium text-yellow-800">Monthly Recurring Expenses</p>
//               <p className="text-sm text-yellow-700">₹{recurringExpenses.toLocaleString()} in automatic payments this month</p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Add Transaction Form */}
//       {showAddForm && (
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold">Add New Transaction</h3>
//             <button onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-gray-600">
//               <X className="h-5 w-5" />
//             </button>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
//               <input
//                 type="text"
//                 value={newTransaction.description}
//                 onChange={(e) => setNewTransaction({...newTransaction, description: e.target.value})}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 placeholder="What did you spend on?"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Amount (₹)</label>
//               <input
//                 type="number"
//                 value={newTransaction.amount}
//                 onChange={(e) => setNewTransaction({...newTransaction, amount: e.target.value})}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 placeholder="0.00"
//                 step="0.01"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
//               <select
//                 value={newTransaction.category}
//                 onChange={(e) => setNewTransaction({...newTransaction, category: e.target.value})}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="">Select category</option>
//                 {categories.map(category => (
//                   <option key={category} value={category}>{category}</option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
//               <select
//                 value={newTransaction.paymentMethod}
//                 onChange={(e) => setNewTransaction({...newTransaction, paymentMethod: e.target.value as any})}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 {paymentMethods.map(method => (
//                   <option key={method.value} value={method.value}>{method.label}</option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
//               <input
//                 type="date"
//                 value={newTransaction.date}
//                 onChange={(e) => setNewTransaction({...newTransaction, date: e.target.value})}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//           </div>

//           <div className="mt-4 space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
//               <div className="flex space-x-4">
//                 <label className="flex items-center">
//                   <input
//                     type="radio"
//                     value="income"
//                     checked={newTransaction.type === 'income'}
//                     onChange={(e) => setNewTransaction({...newTransaction, type: e.target.value as 'income' | 'expense'})}
//                     className="mr-2 text-blue-600"
//                   />
//                   <span className="text-green-600">Income</span>
//                 </label>
//                 <label className="flex items-center">
//                   <input
//                     type="radio"
//                     value="expense"
//                     checked={newTransaction.type === 'expense'}
//                     onChange={(e) => setNewTransaction({...newTransaction, type: e.target.value as 'income' | 'expense'})}
//                     className="mr-2 text-blue-600"
//                   />
//                   <span className="text-red-600">Expense</span>
//                 </label>
//               </div>
//             </div>

//             <div>
//               <label className="flex items-center">
//                 <input
//                   type="checkbox"
//                   checked={newTransaction.isRecurring}
//                   onChange={(e) => setNewTransaction({...newTransaction, isRecurring: e.target.checked})}
//                   className="mr-2 text-blue-600"
//                 />
//                 <span className="text-sm text-gray-700">Recurring transaction</span>
//               </label>
//             </div>
//           </div>

//           <div className="mt-6 flex space-x-3">
//             <button
//               onClick={handleAddTransaction}
//               className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//             >
//               <Check className="h-4 w-4" />
//               <span>Add Transaction</span>
//             </button>
//             <button
//               onClick={resetForm}
//               className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Enhanced Filters */}
//       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//         <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
//           <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
//             <div className="relative">
//               <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search transactions, categories, or tags..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64"
//               />
//             </div>

//             <select
//               value={filterCategory}
//               onChange={(e) => setFilterCategory(e.target.value)}
//               className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="all">All Categories</option>
//               {categories.map(category => (
//                 <option key={category} value={category}>{category}</option>
//               ))}
//             </select>

//             <select
//               value={filterType}
//               onChange={(e) => setFilterType(e.target.value)}
//               className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="all">All Types</option>
//               <option value="income">Income</option>
//               <option value="expense">Expense</option>
//             </select>

//             <select
//               value={filterPaymentMethod}
//               onChange={(e) => setFilterPaymentMethod(e.target.value)}
//               className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="all">All Methods</option>
//               {paymentMethods.map(method => (
//                 <option key={method.value} value={method.value}>{method.label}</option>
//               ))}
//             </select>

//             <select
//               value={dateRange}
//               onChange={(e) => setDateRange(e.target.value)}
//               className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="all">All Time</option>
//               <option value="today">Today</option>
//               <option value="week">This Week</option>
//               <option value="month">This Month</option>
//             </select>
//           </div>

//           <div className="flex items-center space-x-2">
//             <span className="text-sm text-gray-600">Sort by:</span>
//             <button
//               onClick={() => setSortBy(sortBy === 'date' ? 'amount' : 'date')}
//               className="flex items-center space-x-1 px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
//             >
//               <span className="text-sm font-medium">{sortBy === 'date' ? 'Date' : 'Amount'}</span>
//               <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>
//                 {sortOrder === 'desc' ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
//               </button>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Enhanced Transactions List */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-100">
//         <div className="p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold">Transactions ({filteredTransactions.length})</h3>
//           </div>
          
//           <div className="space-y-2">
//             {filteredTransactions.map((transaction) => {
//               const PaymentIcon = paymentMethods.find(m => m.value === transaction.paymentMethod)?.icon || CreditCard;
              
//               return (
//                 <div key={transaction.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors group">
//                   <div className="flex items-center space-x-4">
//                     <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
//                       transaction.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
//                     }`}>
//                       {transaction.type === 'income' ? <TrendingUp className="h-6 w-6" /> : <TrendingDown className="h-6 w-6" />}
//                     </div>
                    
//                     <div className="flex-1">
//                       <div className="flex items-center space-x-2 mb-1">
//                         <p className="font-medium text-gray-900">{transaction.description}</p>
//                         {transaction.isRecurring && (
//                           <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">Recurring</span>
//                         )}
//                       </div>
                      
//                       <div className="flex items-center space-x-4 text-sm text-gray-500">
//                         <span className="flex items-center">
//                           <Tag className="h-4 w-4 mr-1" />
//                           {transaction.category}
//                         </span>
//                         <span className="flex items-center">
//                           <Calendar className="h-4 w-4 mr-1" />
//                           {new Date(transaction.date).toLocaleDateString('en-IN')}
//                         </span>
//                         <span className="flex items-center">
//                           <PaymentIcon className="h-4 w-4 mr-1" />
//                           {paymentMethods.find(m => m.value === transaction.paymentMethod)?.label}
//                         </span>
//                       </div>
                      
//                       {transaction.tags && transaction.tags.length > 0 && (
//                         <div className="flex items-center space-x-1 mt-2">
//                           {transaction.tags.map((tag, index) => (
//                             <span key={index} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
//                               #{tag}
//                             </span>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   </div>
                  
//                   <div className="flex items-center space-x-4">
//                     <div className={`text-right ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
//                       <p className="font-bold text-lg">
//                         {transaction.type === 'income' ? '+' : ''}₹{Math.abs(transaction.amount).toLocaleString()}
//                       </p>
//                     </div>
                    
//                     <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
//                       <button
//                         onClick={() => setEditingId(transaction.id)}
//                         className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
//                       >
//                         <Edit3 className="h-4 w-4" />
//                       </button>
//                       <button
//                         onClick={() => handleDeleteTransaction(transaction.id)}
//                         className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
//                       >
//                         <Trash2 className="h-4 w-4" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {filteredTransactions.length === 0 && (
//             <div className="text-center py-12">
//               <TrendingUp className="h-12 w-12 text-gray-300 mx-auto mb-4" />
//               <p className="text-gray-500 text-lg">No transactions found</p>
//               <p className="text-gray-400">Try adjusting your filters or add a new transaction</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Transactions;
