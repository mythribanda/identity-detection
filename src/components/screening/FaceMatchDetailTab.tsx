import React, { useState, useRef } from 'react';
import {
  UserCheck,
  CheckCircle2,
  ShieldCheck,
  Camera,
  User,
  Upload,
  AlertTriangle,
  FileCheck,
} from 'lucide-react';
import { CompleteScreeningData } from '../../data/screeningData';

interface FaceMatchDetailTabProps {
  data: CompleteScreeningData['faceMatch'];
}

export const FaceMatchDetailTab: React.FC<FaceMatchDetailTabProps> = ({ data }) => {
  const [image1, setImage1] = useState<{ url: string; isDemo: boolean }>({
    url: '/uploads/field_verification_1.png',
    isDemo: true,
  });
  const [image2, setImage2] = useState<{ url: string; isDemo: boolean }>({
    url: '/uploads/field_verification_2.png',
    isDemo: true,
  });

  const fileInput1Ref = useRef<HTMLInputElement>(null);
  const fileInput2Ref = useRef<HTMLInputElement>(null);

  const handleImage1Upload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImage1({ url: event.target.result as string, isDemo: false });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImage2Upload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImage2({ url: event.target.result as string, isDemo: false });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800/60 text-emerald-600 dark:text-emerald-400">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              1:1 Biometric Facial Verification &amp; 3D Passive Liveness
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Deep metric embedding analysis with 128 facial landmark vector geometry &amp; checkpoint stream
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-medium">Match Similarity</span>
            <span className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
              {data.matchScore}%
            </span>
          </div>
          <span className="px-3 py-1 rounded bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-700/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
            {data.matchStatus}
          </span>
        </div>
      </div>

      {/* FIELD VERIFICATION SECTION — TWO CARDS SIDE BY SIDE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1 — Field Verification Image 1 */}
        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Camera className="w-4 h-4 text-emerald-500" />
                Field Verification — Image 1
              </h5>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                WhatsApp Image 10.26.31 (Subject: Govind Raju B)
              </span>
            </div>
            <div>
              <input
                type="file"
                ref={fileInput1Ref}
                onChange={handleImage1Upload}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInput1Ref.current?.click()}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-300 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-blue-500" />
                <span>Upload Image</span>
              </button>
            </div>
          </div>

          {/* Preview Image with Demo badge */}
          <div className="relative w-full h-56 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
            <img
              src={image1.url}
              alt="Field Verification — Image 1"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = '/uploads/field_verification_1.png';
              }}
            />
            {image1.isDemo && (
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                Subject 1
              </span>
            )}
          </div>

          {/* Metrics Below Image 1 */}
          <div className="space-y-2 pt-1 border-t border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
              <span className="text-slate-600 dark:text-slate-400 font-medium">Match vs Telangana DL (Govind Raju B):</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">94.8%</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 font-bold text-[10px] uppercase">
                  CONFIRMED MATCH
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
              <span className="text-slate-600 dark:text-slate-400 font-medium">Match vs Passport (Mythri Raj Banda):</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">11.2%</span>
                <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-700 font-bold text-[10px] uppercase">
                  FAILED (CROSS-GENDER)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2 — Field Verification Image 2 */}
        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Camera className="w-4 h-4 text-emerald-500" />
                Field Verification — Image 2
              </h5>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                WhatsApp Image 10.26.28 (Subject: Mythri Raj Banda)
              </span>
            </div>
            <div>
              <input
                type="file"
                ref={fileInput2Ref}
                onChange={handleImage2Upload}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInput2Ref.current?.click()}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-300 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-blue-500" />
                <span>Upload Image</span>
              </button>
            </div>
          </div>

          {/* Preview Image with Demo badge */}
          <div className="relative w-full h-56 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
            <img
              src={image2.url}
              alt="Field Verification — Image 2"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = '/uploads/field_verification_2.png';
              }}
            />
            {image2.isDemo && (
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                Subject 2
              </span>
            )}
          </div>

          {/* Metrics Below Image 2 */}
          <div className="space-y-2 pt-1 border-t border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
              <span className="text-slate-600 dark:text-slate-400 font-medium">Match vs Passport (Mythri Raj Banda):</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">92.6%</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 font-bold text-[10px] uppercase">
                  MATCH (HOLDER)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
              <span className="text-slate-600 dark:text-slate-400 font-medium">Match vs Telangana DL (Govind Raju B):</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">8.4%</span>
                <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-700 font-bold text-[10px] uppercase">
                  MISMATCH
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* OVERALL FIELD VERIFICATION RESULT BANNER */}
      <div className="w-full p-4 rounded-xl bg-amber-500/20 dark:bg-amber-950/40 border-2 border-amber-500/60 text-amber-900 dark:text-amber-200 flex items-center justify-center gap-2.5 font-extrabold text-sm sm:text-base uppercase tracking-wider shadow-sm">
        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
        <span>⚠ REVIEW REQUIRED</span>
      </div>

      {/* Biometric Analysis Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider block font-medium">
              Landmarks Matched
            </span>
            <span className="text-base font-bold font-mono text-slate-900 dark:text-slate-100">
              {data.landmarksMatched} / 128 Points
            </span>
          </div>
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider block font-medium">
              3D Pose &amp; Yaw Angle
            </span>
            <span className="text-base font-bold font-mono text-slate-900 dark:text-slate-100">
              0.8° Normalized
            </span>
          </div>
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider block font-medium">
              Anti-Spoofing Defense
            </span>
            <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400">
              PASS (Passive Texture)
            </span>
          </div>
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        </div>
      </div>
    </div>
  );
};

