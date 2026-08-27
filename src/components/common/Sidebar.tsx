import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ScanEye,
  Briefcase,
  Search,
  BarChart3,
  ScrollText,
  Shield,
  Users,
  Settings,
  ChevronDown,
  ChevronRight,
  LogOut,
  ShieldAlert,
  ChevronLeft,
  Menu,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const [adminOpen, setAdminOpen] = useState(
    location.pathname.startsWith('/admin')
  );

  if (!user || !role) return null;

  // Determine allowed items based on role
  // Verification Officer: Dashboard, Screening, Cases, Analytics
  // Investigator: Dashboard, Screening, Cases, Identity Search, Analytics
  // Senior Officer: Dashboard, Cases, Analytics
  // Auditor: Dashboard, Analytics, Audit Logs
  // Admin: All items (Dashboard, Screening, Cases, Identity Search, Analytics, Audit Logs, Administration)

  const canAccessScreening = ['ADMIN', 'VERIFICATION_OFFICER', 'INVESTIGATOR'].includes(role);
  const canAccessCases = ['ADMIN', 'VERIFICATION_OFFICER', 'INVESTIGATOR', 'SENIOR_OFFICER'].includes(role);
  const canAccessSearch = ['ADMIN', 'INVESTIGATOR'].includes(role);
  const canAccessAnalytics = true; // all roles
  const canAccessAudit = ['ADMIN', 'AUDITOR'].includes(role);
  const canAccessAdmin = role === 'ADMIN';

  const navItemClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
      isActive
        ? 'bg-slate-100 dark:bg-blue-600/15 text-slate-900 dark:text-blue-400 border-l-2 border-blue-600 font-semibold shadow-xs'
        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 border-l-2 border-transparent'
    }`;

  return (
    <aside
      id="main-sidebar"
      className={`relative flex flex-col justify-between border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-200 transition-all duration-300 ${
        isCollapsed ? 'w-18' : 'w-64'
      }`}
    >
      {/* Top Branding */}
      <div>
        <div className="flex h-16 items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800/80">
          {!isCollapsed ? (
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold tracking-wider text-slate-900 dark:text-slate-100 text-base">NEXA</span>
                  <span className="text-[10px] uppercase font-bold tracking-wider bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-1.5 py-0.2 rounded border border-blue-200 dark:border-blue-800/60">
                    SSB-MHA
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono tracking-tight">AI Identity Screening</p>
              </div>
            </div>
          ) : (
            <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
              <Shield className="h-5 w-5 text-white" />
            </div>
          )}

          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className="p-1 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? <Menu className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1">
          {/* 1. Dashboard */}
          <NavLink to="/dashboard" className={navItemClasses} title="Dashboard">
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span>Dashboard</span>}
          </NavLink>

          {/* 2. Screening */}
          {canAccessScreening && (
            <NavLink to="/screening" className={navItemClasses} title="Screening">
              <ScanEye className="w-4 h-4 shrink-0 text-blue-600 dark:text-blue-400" />
              {!isCollapsed && <span>Screening</span>}
            </NavLink>
          )}

          {/* 3. Cases */}
          {canAccessCases && (
            <NavLink to="/cases" className={navItemClasses} title="Cases">
              <Briefcase className="w-4 h-4 shrink-0" />
              {!isCollapsed && <span>Cases</span>}
            </NavLink>
          )}

          {/* 4. Identity Search */}
          {canAccessSearch && (
            <NavLink to="/identity-search" className={navItemClasses} title="Identity Search">
              <Search className="w-4 h-4 shrink-0" />
              {!isCollapsed && <span>Identity Search</span>}
            </NavLink>
          )}

          {/* 5. Analytics & Reports */}
          {canAccessAnalytics && (
            <NavLink to="/analytics" className={navItemClasses} title="Analytics & Reports">
              <BarChart3 className="w-4 h-4 shrink-0" />
              {!isCollapsed && <span>Analytics & Reports</span>}
            </NavLink>
          )}

          {/* 6. Audit Logs */}
          {canAccessAudit && (
            <NavLink to="/audit" className={navItemClasses} title="Audit Logs">
              <ScrollText className="w-4 h-4 shrink-0" />
              {!isCollapsed && <span>Audit Logs</span>}
            </NavLink>
          )}

          {/* 7. Administration (Admin only) */}
          {canAccessAdmin && (
            <div className="pt-2 mt-2 border-t border-slate-200 dark:border-slate-800/60">
              {!isCollapsed ? (
                <div>
                  <button
                    onClick={() => setAdminOpen(!adminOpen)}
                    className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    <span>Administration</span>
                    {adminOpen ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </button>
                  {adminOpen && (
                    <div className="pl-2 space-y-1 mt-1">
                      <NavLink
                        to="/admin/users"
                        className={({ isActive }) =>
                          `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium ${
                            isActive
                              ? 'bg-slate-100 dark:bg-blue-600/20 text-slate-900 dark:text-blue-300 font-semibold'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                          }`
                        }
                      >
                        <Users className="w-3.5 h-3.5" />
                        <span>Users & Access</span>
                      </NavLink>
                      <NavLink
                        to="/admin/settings"
                        className={({ isActive }) =>
                          `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium ${
                            isActive
                              ? 'bg-slate-100 dark:bg-blue-600/20 text-slate-900 dark:text-blue-300 font-semibold'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                          }`
                        }
                      >
                        <Settings className="w-3.5 h-3.5" />
                        <span>System Settings</span>
                      </NavLink>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink to="/admin/users" className={navItemClasses} title="Administration">
                  <ShieldAlert className="w-4 h-4 shrink-0 text-amber-500 dark:text-amber-400" />
                </NavLink>
              )}
            </div>
          )}
        </nav>
      </div>

      {/* Bottom User Profile & Logout */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-950/60">
        {!isCollapsed ? (
          <div className="space-y-2">
            <div className="flex items-center gap-3 px-2 py-1.5">
              <div className="h-9 w-9 shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-sm font-bold text-blue-600 dark:text-blue-400">
                {user?.name ? user.name.split(' ').map((n) => n[0]).filter(Boolean).join('').substring(0, 2) : 'NX'}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-200 truncate">{user?.name || 'Officer'}</p>
                <p className="text-[11px] text-blue-600 dark:text-blue-400 truncate">{user?.roleTitle || 'Security Personnel'}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono truncate">{user?.badgeNumber || 'SSB-NODE'}</p>
              </div>
            </div>

            <button
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-transparent hover:border-rose-200 dark:hover:border-rose-900/50 transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <button
            onClick={logout}
            className="w-full flex justify-center p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
};
