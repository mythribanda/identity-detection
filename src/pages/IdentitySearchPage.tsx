import React, { useState } from 'react';
import {
  FileSearch,
  Search,
  User,
  ShieldAlert,
  ArrowRight,
  Briefcase,
  Share2,
  Calendar,
  CreditCard,
  Building,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { SearchBar } from '../components/common/SearchBar';
import { RiskBadge } from '../components/common/RiskBadge';
import { StatusBadge } from '../components/common/StatusBadge';
import { DEMO_IDENTITIES } from '../data/searchData';
import { IdentityRecord } from '../types';

export const IdentitySearchPage: React.FC = () => {
  const { cases } = useApp();
  const [query, setQuery] = useState('');
  const [selectedResult, setSelectedResult] = useState<IdentityRecord | null>(
    DEMO_IDENTITIES[0] || null
  );

  const filteredResults = DEMO_IDENTITIES.filter((item) => {
    const q = query.toLowerCase();
    return (
      item.fullName.toLowerCase().includes(q) ||
      item.nationalId.toLowerCase().includes(q) ||
      item.documentNumber.toLowerCase().includes(q) ||
      item.nationality.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header */}
      <PageHeader
        title="Cross-Agency Identity & Syndicate Knowledge Graph Search"
        subtitle="Federated entity resolution querying 40M+ historical identity and travel dossiers"
        badge={
          <span className="text-xs px-2.5 py-1 rounded bg-blue-950 text-blue-300 border border-blue-800 font-mono font-bold">
            Live Database Connected
          </span>
        }
      />

      {/* Main Search Input */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by full name, Aadhaar/Passport ID, phone, or alias..."
          className="w-full text-sm"
        />
        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Quick Searches:</span>
          {['Tariq Mehmood', 'Kavita Sundaram', 'Gurpreet Singh', 'Meenakshi Iyer'].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono text-[11px] transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Search Results (Left) + Detail & Network Panel (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Results Cards List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
            <span className="font-semibold uppercase tracking-wider">
              Matching Records ({filteredResults.length})
            </span>
            <span className="font-mono text-slate-400 dark:text-slate-500">Sorted by relevance</span>
          </div>

          <div className="space-y-3">
            {filteredResults.map((item) => {
              const isSelected = selectedResult?.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedResult(item)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/30 ring-1 ring-blue-500 shadow-md'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-bold text-xs text-slate-700 dark:text-slate-200">
                        {item.fullName ? item.fullName.split(' ').map((n) => n[0]).filter(Boolean).join('') : 'ID'}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{item.fullName}</h4>
                        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                          {item.nationalId}
                        </span>
                      </div>
                    </div>

                    <RiskBadge level={item.riskLevel} score={item.riskScore} size="sm" />
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                    <div>
                      <span className="text-slate-400 dark:text-slate-500 text-[10px] block font-medium">DOCUMENT</span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">
                        {item.documentType} #{item.documentNumber}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 dark:text-slate-500 text-[10px] block font-medium">LINKED CASES</span>
                      <span className="font-mono text-slate-700 dark:text-slate-300 font-bold">
                        {item.linkedCasesCount} Cases Active
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500 pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 font-mono">
                    <span>Last active: {item.lastActivity}</span>
                    <span className="text-blue-600 dark:text-blue-400 flex items-center gap-1 font-sans font-semibold">
                      <span>View Dossier</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}

            {filteredResults.length === 0 && (
              <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 shadow-sm">
                No identity records matched query. Try broader keywords.
              </div>
            )}
          </div>
        </div>

        {/* Right: Selected Dossier & Mini Graph Visualizer (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {selectedResult ? (
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6">
              {/* Dossier Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-blue-600 dark:text-blue-400">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                        {selectedResult.fullName}
                      </h3>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        ({selectedResult.nationalId})
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {selectedResult.nationality} • DOB: {selectedResult.dob} • Status:{' '}
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {selectedResult.verificationStatus}
                      </span>
                    </p>
                  </div>
                </div>

                <RiskBadge
                  level={selectedResult.riskLevel}
                  score={selectedResult.riskScore}
                  size="lg"
                />
              </div>

              {/* Identity Attributes Details */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                  <span className="text-[10px] text-slate-500 uppercase block font-medium">Document</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-200">
                    {selectedResult.documentType}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block">
                    {selectedResult.documentNumber}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                  <span className="text-[10px] text-slate-500 uppercase block font-medium">Phone / Telecom</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-200">
                    {selectedResult.phone}
                  </span>
                  <span className="text-[10px] text-amber-600 dark:text-amber-400 font-mono block font-semibold">Registered SIM</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                  <span className="text-[10px] text-slate-500 uppercase block font-medium">Active Docket</span>
                  <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
                    {selectedResult.linkedCasesCount} Associated Cases
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Assigned Investigation</span>
                </div>
              </div>

              {/* Mini Identity Relational Graph */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    Entity Relational Cluster Diagram
                  </h4>
                  <span className="text-[10px] text-slate-500 font-mono">2-Hop Expansion</span>
                </div>

                {/* SVG Graph for Selected Identity */}
                <div className="w-full h-44 bg-slate-900 dark:bg-slate-900/60 rounded-xl border border-slate-800 flex items-center justify-center p-2">
                  <svg className="w-full h-full" viewBox="0 0 500 160">
                    {/* Connections */}
                    <line x1="120" y1="80" x2="250" y2="40" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 2" />
                    <line x1="120" y1="80" x2="250" y2="120" stroke="#3b82f6" strokeWidth="1.5" />
                    <line x1="250" y1="40" x2="390" y2="40" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 2" />
                    <line x1="250" y1="120" x2="390" y2="120" stroke="#3b82f6" strokeWidth="1.5" />

                    {/* Node 1: Target Identity */}
                    <g transform="translate(120, 80)">
                      <circle r="22" fill="#7f1d1d" stroke="#ef4444" strokeWidth="2" />
                      <text textAnchor="middle" y="4" fill="#fff" fontSize="10" fontWeight="bold">
                        Subject
                      </text>
                    </g>

                    {/* Node 2: Phone Link */}
                    <g transform="translate(250, 40)">
                      <circle r="16" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                      <text textAnchor="middle" y="4" fill="#fca5a5" fontSize="8" fontFamily="monospace">
                        Phone
                      </text>
                    </g>

                    {/* Node 3: Address Link */}
                    <g transform="translate(250, 120)">
                      <circle r="16" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                      <text textAnchor="middle" y="4" fill="#93c5fd" fontSize="8" fontFamily="monospace">
                        Address
                      </text>
                    </g>

                    {/* Node 4: Flagged Syndicate Entity B */}
                    <g transform="translate(390, 40)">
                      <circle r="18" fill="#991b1b" stroke="#ef4444" strokeWidth="2" />
                      <text textAnchor="middle" y="4" fill="#fff" fontSize="9" fontWeight="bold">
                        Linked Node
                      </text>
                    </g>

                    {/* Node 5: Entity C */}
                    <g transform="translate(390, 120)">
                      <circle r="16" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                      <text textAnchor="middle" y="4" fill="#e2e8f0" fontSize="8">
                        Co-tenant
                      </text>
                    </g>
                  </svg>
                </div>
              </div>

              {/* Linked Identities List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Linked Network Identities ({selectedResult.linkedIdentities.length})
                </h4>

                <div className="space-y-2">
                  {selectedResult.linkedIdentities.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-900 dark:text-slate-200">{item.name}</span>
                        <p className="text-slate-500 dark:text-slate-400 mt-0.5">{item.relation}</p>
                      </div>
                      <RiskBadge level={item.risk} size="sm" />
                    </div>
                  ))}
                  {selectedResult.linkedIdentities.length === 0 && (
                    <p className="text-xs text-slate-500 italic">No suspicious linked entities recorded.</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 shadow-sm">
              Select an identity record from the search list to inspect details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

