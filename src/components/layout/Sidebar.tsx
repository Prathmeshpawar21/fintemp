/*************************************************************************
 * Copyright (c) 2025 Allcognix AI Technologies Pvt Limited.
 * All rights reserved.
 * This code is licensed under the 'Allcognix AI License' found in the LICENSE file.
 * Unauthorized copying, sharing, or use of this code is prohibited.
 * The intellectual and technical concepts are proprietary to Allcognix AI Technologies Pvt Limited.
 * Author: prathamesh@allcognix.com
 * Date: 20-03-2026
 *************************************************************************/

// src/components/layout/Sidebar.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  Home, CreditCard, PiggyBank, Target, MessageCircle, TrendingUp,
  ChevronLeft, ChevronRight, Menu, X, Activity, Crown, CheckCircle,
  LogOut, FileBarChart2, Landmark, ChevronDown, Clock, BarChart2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { useZerodha } from '../../hooks/useZerodha';
import { useSubscription } from '../../hooks/useSubscription';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import omnilogo from '../assets/sidebarlogo.png';
import { SubscriptionTier } from '../../types/subscription.types';

interface SidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  isLoading?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
  forceCollapsed?: boolean;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
}

interface SubItem {
  id: string;
  label: string;
  icon: React.ElementType;
  comingSoon: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onNavigate,
  isLoading,
  onCollapseChange,
  forceCollapsed = false,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [bankOpen, setBankOpen] = useState(false);
  const [stocksOpen, setStocksOpen] = useState(false);

  const { logout, state } = useAuth();
  const { connectionStatus, checkStatus } = useZerodha();
  const { status: subscriptionStatus, fetchStatus } = useSubscription();
  const navigate = useNavigate();
  const modalRef = useRef<HTMLDivElement>(null);

  const bankIds = ['statements', 'transactions'];
  const stocksIds = ['zerodha', 'groww', 'upstox'];

  // Auto-open accordion for active section
  useEffect(() => {
    if (bankIds.includes(activeSection)) setBankOpen(true);
    if (stocksIds.includes(activeSection)) setStocksOpen(true);
  }, [activeSection]);

  useEffect(() => {
    if (forceCollapsed) setIsCollapsed(true);
  }, [forceCollapsed]);

  useEffect(() => {
    checkStatus();
    fetchStatus();
  }, [checkStatus, fetchStatus]);

  useEffect(() => {
    onCollapseChange?.(isCollapsed);
  }, [isCollapsed, onCollapseChange]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node))
        setShowLogoutModal(false);
    };
    if (showLogoutModal) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showLogoutModal]);

  // ── Navigation data (feature‑gated) ──────────────────────────────────────────
const topItems: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'chat', label: 'AI Advisor', icon: MessageCircle },
];

  const bankSubItems: SubItem[] = [
    { id: 'statements', label: 'Statement Analysis', icon: FileBarChart2, comingSoon: false },
    { id: 'transactions', label: 'Transaction Analysis', icon: CreditCard, comingSoon: true },
  ];

  const stocksSubItems: SubItem[] = [
    { id: 'zerodha', label: 'Zerodha', icon: Activity, comingSoon: false },
    { id: 'groww', label: 'Groww', icon: TrendingUp, comingSoon: true },
    { id: 'upstox', label: 'Upstox', icon: BarChart2, comingSoon: true },
  ];

const bottomItems: MenuItem[] = [
  { id: 'budget', label: 'Budget', icon: PiggyBank },
  { id: 'goals', label: 'Goals', icon: Target },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
];

  const isBankActive = bankIds.includes(activeSection);
  const isStocksActive = stocksIds.includes(activeSection);

// ✅ CORRECT — any non-free active subscription is "paid"
  const hasPaidSubscription =
    subscriptionStatus?.has_subscription === true &&
    subscriptionStatus?.subscription?.status === 'active' &&
    subscriptionStatus?.current_plan?.tier !== 'free';

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleNavigate = (section: string) => {
    if (section === 'zerodha') {
      navigate(connectionStatus.is_authenticated ? '/zerodha/dashboard' : '/zerodha/connect');
      setIsMobileOpen(false);
      return;
    }
    if (section === 'statements') {
      navigate('/statements/upload');
      setIsMobileOpen(false);
      return;
    }
    onNavigate(section);
    setIsMobileOpen(false);
  };

  const handleCollapse = (collapsed: boolean) => {
    setIsCollapsed(collapsed);
    onCollapseChange?.(collapsed);
  };

  const handlePremiumClick = () => {
    navigate('/pricing');
    setIsMobileOpen(false);
  };

  const handleLogoutClick = async () => {
    setShowLogoutModal(false);
    try {
      await logout();
      toast.success('Logged out successfully');
    } catch {
      toast.error('Logout failed. Please try again.');
    }
  };

  const getInitials = (name: string): string => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  };

  // ── Flat menu item ─────────────────────────────────────────────────────────
  const MenuItemRow = ({ item }: { item: MenuItem }) => {
    const isActive = activeSection === item.id;
    return (
      <li>
        <button
          onClick={() => handleNavigate(item.id)}
          disabled={isLoading}
          className={`group relative w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200
            ${isActive
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
              : 'text-slate-700 hover:bg-slate-100'}
            ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <div className={`flex-shrink-0 ${isCollapsed ? 'mx-auto' : 'mr-3'}`}>
            <item.icon className={`h-5 w-5 transition-colors ${
              isActive ? 'text-white' : 'text-slate-500 group-hover:text-blue-600'
            }`} />
          </div>

          {!isCollapsed && (
            <span className={`font-medium truncate ${
              isActive ? 'text-white' : 'text-slate-800 group-hover:text-blue-600'
            }`}>
              {item.label}
            </span>
          )}

          {/* Collapsed tooltip */}
          {isCollapsed && (
            <div className="absolute left-full ml-4 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-xl pointer-events-none">
              {item.label}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-slate-900 rotate-45" />
            </div>
          )}
        </button>
      </li>
    );
  };

  // ── Accordion menu (Bank / Stocks) ───────────────────────────────────────
  const AccordionMenu = ({
    label,
    icon: Icon,
    isActive,
    isOpen,
    onToggle,
    subItems,
    accentColor,
  }: {
    label: string;
    icon: React.ElementType;
    isActive: boolean;
    isOpen: boolean;
    onToggle: () => void;
    subItems: SubItem[];
    accentColor: 'purple' | 'emerald';
  }) => {
    const colors = {
      purple: {
        activeDot: 'bg-purple-500',
        activeText: 'text-purple-700',
        activeIcon: 'text-purple-600',
        activeBg: 'bg-purple-50',
        subActive: 'from-purple-600 to-blue-600',
        subHover: 'hover:bg-purple-50 hover:text-purple-700',
        subIcon: 'group-hover:text-purple-600',
        border: 'border-purple-200',
      },
      emerald: {
        activeDot: 'bg-emerald-500',
        activeText: 'text-emerald-700',
        activeIcon: 'text-emerald-600',
        activeBg: 'bg-emerald-50',
        subActive: 'from-emerald-600 to-cyan-600',
        subHover: 'hover:bg-emerald-50 hover:text-emerald-700',
        subIcon: 'group-hover:text-emerald-600',
        border: 'border-emerald-200',
      },
    }[accentColor];

    // Collapsed: icon only + tooltip
    if (isCollapsed) {
      return (
        <li>
          <div className="group relative">
            <button
              onClick={() => { handleCollapse(false); onToggle(); }}
              className={`relative w-full flex items-center justify-center px-4 py-3 rounded-xl transition-all duration-200
                ${isActive ? `${colors.activeBg} shadow-sm` : 'hover:bg-slate-100'}
              `}
            >
              <div className="relative">
                <Icon className={`h-5 w-5 ${isActive ? colors.activeIcon : 'text-slate-500'}`} />
                {isActive && (
                  <div className={`absolute -top-0.5 -right-0.5 w-2 h-2 ${colors.activeDot} rounded-full`} />
                )}
              </div>
            </button>
            <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-xl pointer-events-none">
              {label}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-slate-900 rotate-45" />
            </div>
          </div>
        </li>
      );
    }

    return (
      <li>
        {/* Trigger */}
        <button
          onClick={onToggle}
          className={`group w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200
            ${isActive && !isOpen ? colors.activeBg : 'hover:bg-slate-100'}
          `}
        >
          <div className="flex-shrink-0 mr-3">
            <Icon className={`h-5 w-5 transition-colors ${
              isActive ? colors.activeIcon : 'text-slate-500 group-hover:text-blue-600'
            }`} />
          </div>

          <span className={`flex-1 text-left font-medium ${
            isActive ? colors.activeText : 'text-slate-800 group-hover:text-blue-600'
          }`}>
            {label}
          </span>

          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <ChevronDown className={`h-4 w-4 ${isOpen ? colors.activeIcon : 'text-slate-400'}`} />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <ul className={`ml-4 mt-1 space-y-1 border-l-2 ${colors.border} pl-3 pb-1`}>
                {subItems.map((sub, index) => {
                  const subActive = activeSection === sub.id;
                  return (
                    <motion.li
                      key={sub.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                    >
                      <button
                        onClick={() => !sub.comingSoon && handleNavigate(sub.id)}
                        disabled={sub.comingSoon || isLoading}
                        className={`group w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition-all duration-200
                          ${subActive
                            ? `bg-gradient-to-r ${colors.subActive} text-white shadow-md`
                            : sub.comingSoon
                            ? 'opacity-50 cursor-not-allowed text-slate-400'
                            : `text-slate-600 ${colors.subHover}`}
                        `}
                      >
                        <sub.icon className={`h-4 w-4 flex-shrink-0 transition-colors ${
                          subActive ? 'text-white' : sub.comingSoon ? 'text-slate-400' : colors.subIcon
                        }`} />
                        <span className={`text-sm font-medium flex-1 text-left ${subActive ? 'text-white' : ''}`}>
                          {sub.label}
                        </span>
                        {sub.comingSoon && (
                          <span className="flex items-center gap-1 text-[10px] font-semibold bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                            <Clock className="h-2.5 w-2.5" />
                            Soon
                          </span>
                        )}
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </li>
    );
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-white/90 backdrop-blur-xl rounded-xl shadow-lg border border-white/60 hover:scale-105 active:scale-95 transition-all duration-200"
        aria-label="Toggle menu"
      >
        {isMobileOpen
          ? <X className="h-6 w-6 text-slate-700" />
          : <Menu className="h-6 w-6 text-slate-700" />}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Logout Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/60 p-6 max-w-sm w-full"
            >
              <div className="text-center">
                <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <LogOut className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Sign Out?</h3>
                <p className="text-sm text-slate-600 mb-6">
                  Are you sure you want to sign out of your account?
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowLogoutModal(false)}
                    className="flex-1 py-2.5 px-4 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleLogoutClick}
                    disabled={state.isLoading}
                    className="flex-1 py-2.5 px-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {state.isLoading ? 'Signing out...' : 'Sign Out'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-40 h-screen flex flex-col
        ${isCollapsed ? 'w-20' : 'w-72'}
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        bg-white/80 backdrop-blur-xl shadow-2xl border-r border-white/60
        transition-[width,transform] duration-300 ease-in-out
      `}>

        {/* Header */}
        <div className={`${isCollapsed ? 'p-4' : 'p-6'} border-b border-slate-200/50 flex-shrink-0 relative`}>
          {!isCollapsed ? (
            <div className="flex flex-col items-center w-full">
              <img
                src={omnilogo}
                alt="Logo"
                className="h-14 w-14 mb-3 cursor-pointer hover:scale-110 transition-transform duration-300 drop-shadow-lg"
                onClick={() => handleCollapse(true)}
              />
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Omni AI Finance
              </h1>
              <p className="text-xs text-slate-600 font-medium mt-1">Smart Financial Assistant</p>
              <button
                onClick={() => handleCollapse(true)}
                className="absolute top-6 right-4 hidden lg:flex p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-all"
              >
                <ChevronLeft className="h-4 w-4 text-slate-600" />
              </button>
            </div>
          ) : (
            <div className="flex justify-center w-full">
              <img
                src={omnilogo}
                alt="Logo"
                className="h-10 w-10 cursor-pointer hover:scale-110 transition-transform duration-300 drop-shadow-lg"
                onClick={() => handleCollapse(false)}
              />
              <button
                onClick={() => handleCollapse(false)}
                className="absolute -right-3 top-6 hidden lg:flex p-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className={`${isCollapsed ? 'px-3 py-4' : 'px-4 py-4'} flex-1 overflow-y-auto`}>
          {!isCollapsed && (
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
              Menu
            </p>
          )}
          <ul className="space-y-1">
            {/* Dashboard + AI Advisor */}
            {topItems.map((item) => (
              <MenuItemRow key={item.id} item={item} />
            ))}

{/* Bank accordion - always shown, page protection handles access */}
<AccordionMenu
  label="Banks"
  icon={Landmark}
  isActive={isBankActive}
  isOpen={bankOpen}
  onToggle={() => setBankOpen(!bankOpen)}
  subItems={bankSubItems}
  accentColor="purple"
/>

{/* Stocks accordion - always shown, page protection handles access */}
<AccordionMenu
  label="Stocks"
  icon={BarChart2}
  isActive={isStocksActive}
  isOpen={stocksOpen}
  onToggle={() => setStocksOpen(!stocksOpen)}
  subItems={stocksSubItems}
  accentColor="emerald"
/>

            {/* Budget, Goals, Analytics */}
            {bottomItems.map((item) => (
              <MenuItemRow key={item.id} item={item} />
            ))}
          </ul>
        </nav>

        {/* Bottom: Plan + Profile */}
        <div className="flex-shrink-0 border-t border-slate-200/50">

          {/* Plan — Expanded */}
          {!isCollapsed && (
            <div className="px-4 pt-4 pb-3">
              <button
                onClick={handlePremiumClick}
                className={`w-full rounded-xl p-3.5 border transition-all hover:shadow-lg ${
                  hasPaidSubscription
                    ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200'
                    : 'bg-gradient-to-br from-orange-50 to-pink-50 border-orange-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    hasPaidSubscription
                      ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
                      : 'bg-gradient-to-br from-blue-500 to-purple-500'
                  }`}>
                    {hasPaidSubscription
                      ? <CheckCircle className="h-4 w-4 text-white" />
                      : <Crown className="h-4 w-4 text-white" />}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-xs text-slate-600 font-medium">Current Plan</p>
                    <p className="text-sm font-bold text-slate-900">
                        {subscriptionStatus?.current_plan?.name ?? 'Free Plan'}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </div>
              </button>
            </div>
          )}

          {/* Plan — Collapsed */}
          {isCollapsed && (
            <div className="px-3 pt-3">
              <button
                onClick={handlePremiumClick}
                title={hasPaidSubscription ? 'Manage Subscription' : 'Upgrade to Premium'}
                className={`w-full p-2.5 rounded-xl flex items-center justify-center hover:shadow-lg transition-all ${
                  hasPaidSubscription
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
                    : 'bg-gradient-to-r from-orange-500 to-pink-500'
                }`}
              >
                {hasPaidSubscription
                  ? <CheckCircle className="h-5 w-5 text-white" />
                  : <Crown className="h-5 w-5 text-white" />}
              </button>
            </div>
          )}

          {/* Profile — Expanded */}
          {!isCollapsed && (
            <div className="px-4 py-3 border-t border-slate-200/50">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="relative flex-shrink-0">
                  <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md">
                    {state.userProfile?.user
                      ? getInitials(state.userProfile.user.full_name || state.userProfile.user.first_name)
                      : state.user
                      ? getInitials(state.user.full_name || state.user.first_name)
                      : 'U'}
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {state.userProfile?.user?.full_name ||
                      state.user?.full_name ||
                      state.userProfile?.user?.first_name ||
                      state.user?.first_name ||
                      'User'}
                  </p>
                  <p className="text-xs text-slate-500">View profile</p>
                </div>
                <button
                  onClick={() => setShowLogoutModal(true)}
                  className="flex-shrink-0 p-2 hover:bg-red-50 rounded-lg transition-all group"
                  title="Sign Out"
                >
                  <LogOut className="h-4 w-4 text-slate-400 group-hover:text-red-600 transition-colors" />
                </button>
              </div>
            </div>
          )}

          {/* Profile — Collapsed */}
          {isCollapsed && (
            <div className="px-3 py-3 border-t border-slate-200/50">
              <div className="relative group">
                <button
                  onClick={() => setShowLogoutModal(true)}
                  className="w-full flex items-center justify-center"
                >
                  <div className="relative">
                    <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md hover:shadow-lg transition-all">
                      {state.userProfile?.user
                        ? getInitials(state.userProfile.user.full_name || state.userProfile.user.first_name)
                        : state.user
                        ? getInitials(state.user.full_name || state.user.first_name)
                        : 'U'}
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                  </div>
                </button>
                <div className="absolute left-full ml-4 bottom-0 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-xl pointer-events-none">
                  Click to Sign Out
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-slate-900 rotate-45" />
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;