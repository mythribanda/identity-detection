import React, { useState } from 'react';
import {
  Shield,
  Activity,
  Bell,
  UserCheck,
  ChevronDown,
  Check,
  Radio,
  Lock,
  Sun,
  Moon,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { DEMO_USERS } from '../../data/demoUsers';
import { Role } from '../../types';

interface TopBarProps {
  onToggleMobileMenu?: () => void;
}

export const TopBar: React.FC<TopBarProps> = () => {
  const { user, switchDemoRole } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const getRoleBadgeColor = (role: Role) => {
    switch (role) {
      case 'ADMIN':
        return 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-800/60';
      case 'VERIFICATION_OFFICER':
        return 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-800/60';
      case 'INVESTIGATOR':
        return 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800/60';
      case 'SENIOR_OFFICER':
        return 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800/60';
      case 'AUDITOR':
        return 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800/60';
    }
  };

  return (
    <header
      id="top-bar"
      className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30 transition-colors duration-200"
    >
      {/* Left: Security Status Badge */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-slate-700 dark:text-slate-300 font-mono font-medium">SSB NODE: LIVE</span>
          <span className="text-slate-300 dark:text-slate-600">|</span>
          <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-[11px]">
            <Lock className="w-3 h-3 text-emerald-500 dark:text-emerald-400" />
            <span>FIPS-140-3 Compliant</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono">
          <Activity className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
          <span>AI Forensics Engine v4.2 [Online]</span>
        </div>
      </div>

      {/* Right: Demo Role Switcher, Theme Toggle & User Profile */}
      <div className="flex items-center gap-3">
        {/* Quick Role Switcher Button */}
        <div className="relative">
          <button
            onClick={() => setRoleMenuOpen(!roleMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-xs font-medium text-slate-800 dark:text-slate-200 transition-all shadow-sm"
            title="Switch Demo Role for Live Judging"
          >
            <Radio className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 animate-pulse" />
            <span className="text-slate-500 dark:text-slate-400 hidden sm:inline">Role:</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">{user?.roleTitle ? user.roleTitle.split('/')[0] : 'Officer'}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1" />
          </button>

          {roleMenuOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl p-2 z-50">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Switch Demo Account
                </p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500">
                  Instant switch for SIH evaluation flow
                </p>
              </div>

              <div className="space-y-1">
                {Object.values(DEMO_USERS).map((u) => {
                  const isCurrent = user?.email === u.email;
                  return (
                    <button
                      key={u.email}
                      onClick={() => {
                        switchDemoRole(u.email);
                        setRoleMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between text-xs transition-colors ${
                        isCurrent
                          ? 'bg-blue-50 dark:bg-blue-600/20 border border-blue-200 dark:border-blue-500/40 text-blue-900 dark:text-slate-100 font-medium'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-slate-900 dark:text-slate-100">{u.name}</span>
                          <span
                            className={`text-[9px] px-1.5 py-0.2 rounded border uppercase font-mono ${getRoleBadgeColor(
                              u.role
                            )}`}
                          >
                            {u.role.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                          {u.email}
                        </p>
                      </div>
                      {isCurrent && <Check className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Notifications Toggle */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors relative"
            title="System Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl p-3 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  System Security Alerts
                </span>
                <span className="text-[10px] text-blue-600 dark:text-blue-400 font-mono font-semibold">3 Active</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-red-50 dark:bg-rose-950/40 border border-red-200 dark:border-rose-900/60">
                  <p className="font-semibold text-red-700 dark:text-rose-300">High Risk Case Flagged</p>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px]">Passport Z8891240 scored 87/100 (Font manipulation)</p>
                </div>
                <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60">
                  <p className="font-semibold text-amber-700 dark:text-amber-300">Cluster Nexus Detected</p>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px]">Phone +91 98765 43210 linked to 2 alternate profiles</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle Button */}
        <button
          id="theme-toggle-btn"
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors duration-200 focus:outline-none"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {/* Active Badge */}
        {user && (
          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
            <span
              className={`text-xs px-2.5 py-1 rounded-md border font-semibold uppercase tracking-wider ${getRoleBadgeColor(
                user.role
              )}`}
            >
              {user.role.replace('_', ' ')}
            </span>
          </div>
        )}
      </div>
    </header>
  );
};

