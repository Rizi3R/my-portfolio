import React from 'react';
import { useI18n } from '../i18n';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_METADATA } from '../data/caseExplorer';

interface ConstellationSectionProps {
  onOpenFullAtlas?: (nodeId?: string) => void;
}

// Which case-study domains count as evidence for each skill group.
const GROUP_DOMAINS: Record<string, readonly string[]> = {
  'skill-application-support': ['applications'],
  'skill-business-systems': ['workplace', 'operations'],
  'skill-integration-data': ['integration', 'reporting', 'evaluation'],
  'skill-it-operations': ['infrastructure'],
};

export const ConstellationSection: React.FC<ConstellationSectionProps> = ({
  onOpenFullAtlas,
}) => {
  const { t, content } = useI18n();
  const caseOrder = Object.keys(CASE_METADATA);

  return (
    <section
      id="constellation"
      aria-labelledby="constellation-heading"
      className="scroll-mt-20 bg-[#0A0913] text-[#F6F2E9] py-16 sm:py-20 border-b border-[#242138]"
    >
      <div id="skills" className="scroll-mt-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#242138] pb-6">
          <div className="max-w-2xl space-y-2">
            <h2
              id="constellation-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#F6F2E9] tracking-tight"
            >
              {t.skills.heading}
            </h2>
          </div>
          <p className="text-sm text-[#CFCAC0] max-w-md leading-relaxed">
            {t.skills.intro}
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {content.skillGroups.map((group) => {
            const domains = GROUP_DOMAINS[group.id] ?? [];
            const evidence = content.caseStudies
              .filter((study) => domains.includes(CASE_METADATA[study.id]?.domain))
              .sort((a, b) => caseOrder.indexOf(a.id) - caseOrder.indexOf(b.id));

            return (
              <li
                key={group.id}
                className="flex flex-col gap-5 rounded-2xl border border-[#242138] bg-[#12101F] p-5 sm:p-6"
              >
                <h3 className="font-display text-xl font-bold text-[#F6F2E9]">
                  {group.title}
                </h3>

                <ul className="flex flex-wrap gap-2" aria-label={group.title}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[#2E2A47] bg-[#0A0913]/60 px-3 py-1.5 text-xs text-[#E6E1D6]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                {evidence.length > 0 && (
                  <div className="mt-auto space-y-2 border-t border-[#242138] pt-4">
                    <p className="text-sm font-semibold text-[#F6F2E9]">{t.skills.provenIn}</p>
                    <ul className="space-y-1">
                      {evidence.map((study) => (
                        <li key={study.id}>
                          <a
                            href={`#${study.id}`}
                            className="evidence-link flex min-h-11 items-center justify-between gap-3 rounded-lg border border-transparent px-3 py-2 text-sm text-[#E6E1D6] transition-colors hover:border-[#3A3654] hover:bg-[#0A0913]/60 hover:text-[#F6F2E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8C5FF]"
                          >
                            <span className="font-medium">{study.title}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A8C5FF]" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {onOpenFullAtlas && (
          <div className="pt-4 border-t border-[#242138] flex flex-wrap items-center justify-between gap-4 text-xs text-[#CFCAC0]">
            <span>{t.skills.atlasPrompt}</span>
            <button
              type="button"
              onClick={() => onOpenFullAtlas()}
              className="inline-flex min-h-11 items-center gap-1.5 text-[#A8C5FF] hover:text-[#F6F2E9] transition-colors cursor-pointer py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8C5FF] rounded"
            >
              <span>{t.skills.openAtlasCta}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
