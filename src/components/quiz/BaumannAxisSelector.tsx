'use client';

/**
 * BaumannAxisSelector Component
 * 4-axis binary selector for manual Baumann skin type selection
 * Each axis has two options; selecting all 4 produces a valid 16-type code
 */

import React from 'react';
import type { BaumannAxes } from '@/types/baumann';
import { toBaumannType, getBaumannLabel } from '@/types/baumann';
import { BAUMANN_AXES_LABELS } from '@/config/constants';

interface BaumannAxisSelectorProps {
  axes: Partial<BaumannAxes>;
  onChange: (axes: Partial<BaumannAxes>) => void;
}

const AXIS_KEYS = ['hydration', 'sensitivity', 'pigmentation', 'wrinkle'] as const;

const AXIS_OPTIONS: Record<string, [string, string]> = {
  hydration: ['D', 'O'],
  sensitivity: ['S', 'R'],
  pigmentation: ['P', 'N'],
  wrinkle: ['W', 'T'],
};

const BaumannAxisSelector: React.FC<BaumannAxisSelectorProps> = ({ axes, onChange }) => {
  const allSelected = AXIS_KEYS.every(k => axes[k]);

  return (
    <div className="space-y-3">
      {AXIS_KEYS.map(axisKey => {
        const axisInfo = BAUMANN_AXES_LABELS[axisKey];
        const [optA, optB] = AXIS_OPTIONS[axisKey];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const infoA = (axisInfo as any)[optA] as { label: string; icon: string; color: string };
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const infoB = (axisInfo as any)[optB] as { label: string; icon: string; color: string };
        const selected = axes[axisKey];

        return (
          <div key={axisKey}>
            <div className="text-xs font-medium text-muted mb-1.5">{axisInfo.label}</div>
            <div className="grid grid-cols-2 gap-2">
              {/* Option A */}
              <button
                type="button"
                onClick={() => onChange({ ...axes, [axisKey]: optA })}
                className={`flex items-center gap-2 px-3 py-3 rounded-xl border-2 transition-all ${
                  selected === optA
                    ? 'border-primary bg-[#f4258c]/10'
                    : 'border-border bg-card hover:border-[#f4258c]/50'
                }`}
              >
                <div
                  className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${infoA.color}30` }}
                >
                  <span className="material-symbols-outlined text-base" style={{ color: infoA.color }}>
                    {infoA.icon}
                  </span>
                </div>
                <span className={`text-sm font-semibold ${
                  selected === optA ? 'text-primary' : 'text-foreground'
                }`}>
                  {infoA.label}
                </span>
              </button>

              {/* Option B */}
              <button
                type="button"
                onClick={() => onChange({ ...axes, [axisKey]: optB })}
                className={`flex items-center gap-2 px-3 py-3 rounded-xl border-2 transition-all ${
                  selected === optB
                    ? 'border-primary bg-[#f4258c]/10'
                    : 'border-border bg-card hover:border-[#f4258c]/50'
                }`}
              >
                <div
                  className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${infoB.color}30` }}
                >
                  <span className="material-symbols-outlined text-base" style={{ color: infoB.color }}>
                    {infoB.icon}
                  </span>
                </div>
                <span className={`text-sm font-semibold ${
                  selected === optB ? 'text-primary' : 'text-foreground'
                }`}>
                  {infoB.label}
                </span>
              </button>
            </div>
          </div>
        );
      })}

      {/* Result badge (shown when all 4 axes selected) */}
      {allSelected && (
        <div className="mt-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-[#f4258c]/10 to-surface border border-[#f4258c]/20">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#f4258c] to-[#9c4973] flex items-center justify-center text-white text-sm font-black tracking-wider shadow-md">
            {toBaumannType(axes as BaumannAxes)}
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Your Baumann Skin Type</p>
            <p className="text-xs text-muted">
              {getBaumannLabel(toBaumannType(axes as BaumannAxes))}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BaumannAxisSelector;
