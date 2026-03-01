"use client";

import { Loader2 } from "lucide-react";

const LoadingOverlay = ({ steps }: { steps: string[] }) => {
  return (
    <div className="loading-wrapper">
      <div className="loading-shadow-wrapper bg-white">
        <div className="loading-shadow">
          <Loader2 className="loading-animation w-12 h-12 text-[#663820]" />
          <h3 className="loading-title">Processing your book…</h3>
          <div className="loading-progress">
            {steps.map((step, i) => (
              <div key={i} className="loading-progress-item">
                <span className="loading-progress-status" />
                <span className="text-(--text-secondary)">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
