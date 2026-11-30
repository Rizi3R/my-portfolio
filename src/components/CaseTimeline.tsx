export function CaseTimeline({ title, stages, steps }: {
  title: string;
  stages: readonly string[];
  steps: readonly string[];
}) {
  return (
    <div className="space-y-3">
      <h4 className="text-xs text-[#CFCAC0] font-semibold">{title}</h4>
      <ol className="space-y-3">
        {stages.map((stage, index) => (
          <li key={stage} className="grid gap-x-4 gap-y-1 sm:grid-cols-[9rem_1fr]">
            <span className="flex items-start gap-2 text-sm font-semibold text-[#A8C5FF]">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-[#737FA6] text-xs tabular-nums" aria-hidden="true">
                {index + 1}
              </span>
              {stage}
            </span>
            <p className="leading-relaxed">{steps[index]}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
