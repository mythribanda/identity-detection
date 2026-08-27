import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  Play,
  RotateCcw,
  X,
  Layers,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/common/PageHeader';
import { PipelineStepStrip } from '../components/screening/PipelineStepStrip';
import { OcrDetailTab } from '../components/screening/OcrDetailTab';
import { DocValidationDetailTab } from '../components/screening/DocValidationDetailTab';
import { TamperingDetailTab } from '../components/screening/TamperingDetailTab';
import { FaceMatchDetailTab } from '../components/screening/FaceMatchDetailTab';
import { CrossDocDetailTab } from '../components/screening/CrossDocDetailTab';
import { IdentityNetworkTab } from '../components/screening/IdentityNetworkTab';
import { RiskScoreDetailTab } from '../components/screening/RiskScoreDetailTab';
import { ScreeningSummaryCard } from '../components/screening/ScreeningSummaryCard';

export const ScreeningPage: React.FC = () => {
  const { user } = useAuth();
  const { activeScreening, createCaseFromScreening, showToast, addAuditEntry } = useApp();
  const navigate = useNavigate();

  // Form inputs
  const [travelerName, setTravelerName] = useState('Mythri Raj Banda');
  const [docCategory, setDocCategory] = useState('Travel Passport (ICAO Doc 9303)');

  // Upload state (defaulting to fake_passport.png as demo preview)
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    size: string;
    url: string;
    isDemo: boolean;
  } | null>({
    name: 'fake_passport.png',
    size: '1.4 MB',
    url: '/uploads/fake_passport.png',
    isDemo: true,
  });

  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Pipeline simulation state
  const [hasRunScreening, setHasRunScreening] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStepIndex, setProcessingStepIndex] = useState(-1);
  const [activeStepId, setActiveStepId] = useState('tampering');

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
        setUploadedFile({
          name: file.name,
          size: `${sizeMB} MB`,
          url: event.target.result as string,
          isDemo: false,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  // Trigger automated pipeline step-by-step animation
  const handleRunScreening = () => {
    setIsProcessing(true);
    setHasRunScreening(false);
    setProcessingStepIndex(0);

    const totalSteps = activeScreening.steps.length;

    // Step-by-step with 350ms delay per step
    for (let i = 0; i <= totalSteps; i++) {
      setTimeout(() => {
        if (i < totalSteps) {
          setProcessingStepIndex(i);
        } else {
          setProcessingStepIndex(-1);
          setIsProcessing(false);
          setHasRunScreening(true);
          setActiveStepId('tampering'); // default to tampering tab
          showToast(
            'Screening Completed — Threat Detected',
            `Identity scored 87/100 (HIGH RISK). Font tampering & DOB discrepancy identified.`,
            'error'
          );

          if (user) {
            addAuditEntry({
              user: user.name,
              role: user.role,
              action: 'SCREENING_RUN',
              actionType: 'SCREENING',
              entity: `${docCategory} (${travelerName})`,
              result: 'FLAGGED',
              status: 'ALERT',
              ipAddress: '10.22.10.45 (Local Screening Terminal)',
              details: 'Executed 7-step neural verification pipeline. Risk Score: 87/100.',
            });
          }
        }
      }, i * 350);
    }
  };

  const handleResetForm = () => {
    setTravelerName('Mythri Raj Banda');
    setDocCategory('Travel Passport (ICAO Doc 9303)');
    setUploadedFile({
      name: 'fake_passport.png',
      size: '1.4 MB',
      url: '/uploads/fake_passport.png',
      isDemo: true,
    });
    setHasRunScreening(false);
    setProcessingStepIndex(-1);
  };

  const handleCreateCase = () => {
    if (!user) return;
    createCaseFromScreening(activeScreening, user.name, user.role);
    setTimeout(() => {
      navigate('/cases');
    }, 800);
  };

  const handleMarkSafe = () => {
    showToast(
      'Document Marked Safe (Manual Override)',
      `Supervisor override note logged to audit trail for ${travelerName}.`,
      'warning'
    );
    if (user) {
      addAuditEntry({
        user: user.name,
        role: user.role,
        action: 'MANUAL_OVERRIDE_SAFE',
        actionType: 'APPROVAL',
        entity: `${docCategory} (${travelerName})`,
        result: 'WARNING',
        status: 'COMPLETED',
        ipAddress: '10.22.10.45 (Local Screening Terminal)',
        details: 'Officer marked document safe despite automated tampering detection flag.',
      });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Page Header */}
      <PageHeader
        title="AI Fake Identity & Document Screening Terminal"
        subtitle="7-Step Automated Multi-Modal Verification: OCR • Forensics • Biometrics • Cross-Check • Syndicate Graph"
        badge={
          <span className="text-xs px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-mono font-bold">
            SIH Problem 26188
          </span>
        }
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={handleResetForm}
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Intake Form</span>
            </button>
          </div>
        }
      />

      {/* TOP: DOCUMENT INTAKE PANEL (SINGLE UPLOAD ONLY) */}
      <section
        id="document-intake-panel"
        className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-sm dark:shadow-xl space-y-5"
      >
        {/* Header Row */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Upload className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              DOCUMENT INTAKE PANEL
            </h3>
          </div>

          <span className="text-xs px-3 py-1 rounded-md font-semibold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            MHA Standard
          </span>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Field 1 — Traveler Full Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Traveler Full Name:
            </label>
            <input
              type="text"
              value={travelerName}
              onChange={(e) => setTravelerName(e.target.value)}
              placeholder="e.g. Mythri Raj Banda"
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            />
          </div>

          {/* Field 2 — Document Classification Category */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
              Document Classification Category:
            </label>
            <div className="relative">
              <select
                value={docCategory}
                onChange={(e) => setDocCategory(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none pr-10 transition-colors cursor-pointer"
              >
                <option value="Travel Passport (ICAO Doc 9303)">Travel Passport (ICAO Doc 9303)</option>
                <option value="National Identity Card">National Identity Card</option>
                <option value="Driving Licence">Driving Licence</option>
                <option value="Visa Document">Visa Document</option>
                <option value="Border Permit">Border Permit</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Upload Zone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-blue-500 bg-blue-50/40 dark:bg-blue-950/30'
              : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 hover:border-blue-500 dark:hover:border-blue-400'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileInputChange}
            accept="image/*,.pdf"
            className="hidden"
          />

          {uploadedFile ? (
            /* Uploaded Preview State */
            <div className="relative flex flex-col items-center justify-center">
              {/* Close / Remove button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setUploadedFile(null);
                }}
                className="absolute top-0 right-0 p-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white transition-colors cursor-pointer shadow-md z-10"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Image Preview */}
              <div className="relative max-w-sm w-full h-44 sm:h-52 rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700 shadow-sm bg-slate-900 flex items-center justify-center">
                <img
                  src={uploadedFile.url}
                  alt="Document Preview"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src = '/uploads/fake_passport.png';
                  }}
                />
                {uploadedFile.isDemo && (
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm z-10">
                    Demo
                  </span>
                )}
              </div>

              {/* Filename & size */}
              <div className="mt-3 text-center">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {uploadedFile.name}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  {uploadedFile.size} • Click to replace file
                </p>
              </div>
            </div>
          ) : (
            /* Empty Dropzone State */
            <div className="py-6 flex flex-col items-center justify-center">
              <Upload className="w-10 h-10 text-blue-500 mb-3" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Drag &amp; Drop Document Image here or{' '}
                <span className="text-blue-500 underline font-semibold">Browse Files</span>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Supports JPG, PNG, WEBP, PDF up to 15MB
              </p>
            </div>
          )}
        </div>

        {/* Execute Button */}
        <button
          type="button"
          onClick={handleRunScreening}
          disabled={isProcessing}
          className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm tracking-wider uppercase rounded-lg flex items-center justify-center gap-2.5 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <Play className="w-5 h-5 fill-emerald-400 text-emerald-400" />
          <span>
            {isProcessing ? 'RUNNING MULTIMODAL AI SCREENING...' : 'EXECUTE MULTIMODAL AI SCREENING'}
          </span>
        </button>
      </section>

      {/* MIDDLE: 7-Step Horizontal Pipeline Strip */}
      {(hasRunScreening || isProcessing) && (
        <section id="screening-pipeline-section" className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              2. Seven-Stage Neural Screening Pipeline
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Click any stage below to inspect detailed forensic logs
            </span>
          </div>

          <PipelineStepStrip
            steps={activeScreening.steps}
            activeStepId={activeStepId}
            onSelectStep={(stepId) => setActiveStepId(stepId)}
            processingStepIndex={processingStepIndex}
          />
        </section>
      )}

      {/* DETAIL PANEL: Appears below pipeline for selected step */}
      {hasRunScreening && !isProcessing && (
        <section
          id="screening-detail-panel-section"
          className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm dark:shadow-xl space-y-6 animate-in fade-in duration-300"
        >
          {/* Detail Tab Navigation Header */}
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Detailed Stage Inspection:{' '}
                <span className="text-blue-600 dark:text-blue-400 font-mono">
                  {activeScreening.steps.find((s) => s.id === activeStepId)?.name}
                </span>
              </h3>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto max-w-xl">
              {activeScreening.steps.map((step) => (
                <button
                  key={step.id}
                  onClick={() => setActiveStepId(step.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    activeStepId === step.id
                      ? 'bg-blue-600 text-white font-bold'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {step.shortName}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Contents */}
          <div className="pt-2">
            {activeStepId === 'ocr' && <OcrDetailTab data={activeScreening.ocr} />}
            {activeStepId === 'doc_val' && (
              <DocValidationDetailTab data={activeScreening.docValidation} />
            )}
            {activeStepId === 'tampering' && (
              <TamperingDetailTab
                data={activeScreening.tampering}
                documentImage={uploadedFile?.url || '/uploads/fake_passport.png'}
              />
            )}
            {activeStepId === 'face_match' && (
              <FaceMatchDetailTab data={activeScreening.faceMatch} />
            )}
            {activeStepId === 'cross_doc' && (
              <CrossDocDetailTab data={activeScreening.crossDoc} />
            )}
            {activeStepId === 'identity_analysis' && (
              <IdentityNetworkTab data={activeScreening.identityGraph} />
            )}
            {activeStepId === 'risk_score' && (
              <RiskScoreDetailTab data={activeScreening.overallRisk} />
            )}
          </div>
        </section>
      )}

      {/* BOTTOM: Screening Result Summary Card */}
      {hasRunScreening && !isProcessing && (
        <section id="screening-summary-section">
          <ScreeningSummaryCard
            data={activeScreening}
            onCreateCase={handleCreateCase}
            onMarkSafe={handleMarkSafe}
          />
        </section>
      )}
    </div>
  );
};

