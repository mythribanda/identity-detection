import React, { useState } from 'react';
import {
  Sliders,
  Shield,
  Bell,
  Cpu,
  Save,
  CheckCircle2,
  Lock,
  Layers,
  Sparkles,
  Server,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { SystemSettings } from '../types';

export const AdminSettingsPage: React.FC = () => {
  const { settings, updateSettings, showToast } = useApp();

  // Local copy of settings for form editing
  const [formData, setFormData] = useState<SystemSettings>(settings);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header */}
      <PageHeader
        title="Global System & AI Engine Configuration"
        subtitle="Configure neural screening thresholds, biometrics calibration, session timeouts, and alert dispatchers"
        badge={
          <span className="text-xs px-2.5 py-1 rounded bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-mono font-bold">
            Cluster Master Node
          </span>
        }
        actions={
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-900/20 dark:shadow-blue-900/40 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save All Changes</span>
          </button>
        }
      />

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: General Information & Identity */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Server className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              1. Deployment & Agency Identity
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                System Nomenclature
              </label>
              <input
                type="text"
                value={formData.systemName}
                onChange={(e) => setFormData({ ...formData, systemName: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Organization / Department
              </label>
              <input
                type="text"
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Deployment Environment
              </label>
              <input
                type="text"
                value={formData.deploymentEnv}
                onChange={(e) => setFormData({ ...formData, deploymentEnv: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 font-mono focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: AI Neural Risk Engine Thresholds */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <Cpu className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                2. AI Risk Engine & Threshold Calibration
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">Model: Ensemble-4.2</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">High Risk Threshold</span>
                <span className="font-mono text-rose-600 dark:text-rose-400 font-bold text-sm">
                  {formData.highRiskThreshold}/100
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="90"
                value={formData.highRiskThreshold}
                onChange={(e) =>
                  setFormData({ ...formData, highRiskThreshold: Number(e.target.value) })
                }
                className="w-full accent-rose-500"
              />
              <p className="text-[10px] text-slate-500">
                Scores &ge; this trigger mandatory case creation.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Critical Threshold</span>
                <span className="font-mono text-rose-600 dark:text-rose-500 font-bold text-sm">
                  {formData.criticalRiskThreshold}/100
                </span>
              </div>
              <input
                type="range"
                min="70"
                max="99"
                value={formData.criticalRiskThreshold}
                onChange={(e) =>
                  setFormData({ ...formData, criticalRiskThreshold: Number(e.target.value) })
                }
                className="w-full accent-rose-600"
              />
              <p className="text-[10px] text-slate-500">
                Scores &ge; this trigger instant detention order.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Face Cut-off</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                  {formData.faceMatchCutoff}%
                </span>
              </div>
              <input
                type="range"
                min="60"
                max="95"
                value={formData.faceMatchCutoff}
                onChange={(e) =>
                  setFormData({ ...formData, faceMatchCutoff: Number(e.target.value) })
                }
                className="w-full accent-emerald-500"
              />
              <p className="text-[10px] text-slate-500">
                Minimum vector similarity required to pass face match.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Tamper Confidence</span>
                <span className="font-mono text-amber-600 dark:text-amber-400 font-bold text-sm">
                  {formData.tamperingConfidenceCutoff}%
                </span>
              </div>
              <input
                type="range"
                min="60"
                max="95"
                value={formData.tamperingConfidenceCutoff}
                onChange={(e) =>
                  setFormData({ ...formData, tamperingConfidenceCutoff: Number(e.target.value) })
                }
                className="w-full accent-amber-500"
              />
              <p className="text-[10px] text-slate-500">
                Minimum neural confidence to highlight tampering area.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Security & Session Policies */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              3. Terminal Security & Authentication Policies
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Inactivity Session Timeout (Minutes)
              </label>
              <input
                type="number"
                value={formData.sessionTimeoutMinutes}
                onChange={(e) =>
                  setFormData({ ...formData, sessionTimeoutMinutes: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 font-mono focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Min Password Complexity Length
              </label>
              <input
                type="number"
                value={formData.minPasswordLength}
                onChange={(e) =>
                  setFormData({ ...formData, minPasswordLength: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 font-mono focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Enforce Hardware MFA Tokens
              </label>
              <select
                value={formData.mfaEnforced ? 'true' : 'false'}
                onChange={(e) => setFormData({ ...formData, mfaEnforced: e.target.value === 'true' })}
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:border-blue-500"
              >
                <option value="true">Enforced (FIPS-140-3 Hardware Key)</option>
                <option value="false">Standard PIN Mode</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 4: Alert Notifications */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Bell className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              4. Realtime Threat Dispatchers
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-200">Critical Threat Email Dispatch</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Send immediate encrypted alert to Sector Duty Commander on &gt;85 risk scores.
                </p>
              </div>
              <input
                type="checkbox"
                checked={formData.emailNotifications}
                onChange={(e) => setFormData({ ...formData, emailNotifications: e.target.checked })}
                className="w-4 h-4 rounded text-blue-600 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 focus:ring-0"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-200">SMS Urgent Duty Escalation</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Broadcast priority SMS alerts to senior approving officers for critical dockets.
                </p>
              </div>
              <input
                type="checkbox"
                checked={formData.smsAlerts}
                onChange={(e) => setFormData({ ...formData, smsAlerts: e.target.checked })}
                className="w-4 h-4 rounded text-blue-600 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 focus:ring-0"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-200">Tamper-Proof Audit Sync</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Continuously push SHA-256 event blocks to immutable national central ledger.
                </p>
              </div>
              <input
                type="checkbox"
                checked={formData.auditStreamSync}
                onChange={(e) => setFormData({ ...formData, auditStreamSync: e.target.checked })}
                className="w-4 h-4 rounded text-blue-600 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 focus:ring-0"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-200">Cross-Agency Webhook Feed</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Stream tamper alerts to National Automated Fingerprint Identification System.
                </p>
              </div>
              <input
                type="checkbox"
                checked={formData.webhookEnabled}
                onChange={(e) => setFormData({ ...formData, webhookEnabled: e.target.checked })}
                className="w-4 h-4 rounded text-blue-600 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 focus:ring-0"
              />
            </label>
          </div>
        </div>

        {/* Bottom Save Bar */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-wider uppercase shadow-md flex items-center gap-2 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Apply Global Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};

