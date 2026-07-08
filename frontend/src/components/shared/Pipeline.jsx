import { Reveal } from "@/components/shared/Reveal";
import { ChevronRight } from "lucide-react";

// Technical process pipeline — numbered nodes connected by a dashed beam.
export function Pipeline({ steps, testid = "process-pipeline" }) {
  return (
    <Reveal>
      <div
        data-testid={testid}
        className="glass rounded-xl p-6 md:p-8 overflow-x-auto"
      >
        <div className="flex items-center gap-2 md:gap-4 min-w-max">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-2 md:gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan/50 bg-navy font-mono text-xs text-cyan shadow-[0_0_14px_rgba(0,212,255,0.35)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="whitespace-nowrap text-sm font-medium text-gray-200">{step}</span>
              </div>
              {i < steps.length - 1 && (
                <ChevronRight className="h-4 w-4 shrink-0 text-electric" />
              )}
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
