import { useState } from 'react';
import { Check, Plus, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TRANSFORMATION_TABS } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface TransformationLabProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onOpenBookingWithService: (serviceId: string, stylist?: string) => void;
}

export function TransformationLab({
  selectedServiceIds,
  onToggleService,
  onOpenBookingWithService,
}: TransformationLabProps) {
  const [activeTabId, setActiveTabId] = useState(TRANSFORMATION_TABS[0].id);
  const [detailMode, setDetailMode] = useState<'technique' | 'aftercare'>('technique');

  const activeTab =
    TRANSFORMATION_TABS.find((t) => t.id === activeTabId) ?? TRANSFORMATION_TABS[0];
  const isAdded = selectedServiceIds.includes(activeTab.linkedServiceId);

  return (
    <section
      id="transformation-lab"
      className="border-b border-[#111111] bg-white scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Title Header */}
        <div className="flex flex-col gap-4 border-b border-[#111111] px-4 py-10 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-12">
          <div>
            <p className="font-mono text-xs tracking-[0.14em] text-[#C83E5B] uppercase">
              01. Signature Studio Spotlight
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#111111]">
              The Transformation Lab
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#555550]">
            Select any of our four most-requested studio disciplines to inspect our technique,
            aftercare guidance, real client outcomes, and add directly to your Studio Bag.
          </p>
        </div>

        {/* Sharp Architectural Tab Bar */}
        <div
          role="tablist"
          aria-label="Signature studio transformations"
          className="grid grid-cols-2 border-b border-[#111111] bg-[#F4F4F2] lg:grid-cols-4"
        >
          {TRANSFORMATION_TABS.map((tab, idx) => {
            const active = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`lab-panel-${tab.id}`}
                id={`lab-tab-${tab.id}`}
                onClick={() => {
                  setActiveTabId(tab.id);
                  setDetailMode('technique');
                }}
                className={`relative flex flex-col items-start gap-1 px-4 py-4 text-left transition-colors duration-150 sm:px-6 sm:py-5 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C83E5B] ${
                  idx < TRANSFORMATION_TABS.length - 1 ? 'border-r border-[#111111]/15' : ''
                } ${idx < 2 ? 'border-b border-[#111111]/15 lg:border-b-0' : ''} ${
                  active
                    ? 'bg-white text-[#111111]'
                    : 'bg-[#F4F4F2] text-[#555550] hover:bg-white/70 hover:text-[#111111]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] tracking-[0.12em] ${
                    active ? 'font-semibold text-[#C83E5B]' : 'text-[#555550]'
                  }`}
                >
                  {tab.index}
                </span>
                <span className="font-display text-sm font-bold tracking-tight sm:text-base whitespace-nowrap truncate max-w-full">
                  {tab.label}
                </span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[3px] bg-[#C83E5B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Transformation Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            id={`lab-panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`lab-tab-${activeTab.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            {/* Left Media Plate */}
            <div className="flex flex-col border-b border-[#111111] bg-[#F4F4F2] lg:col-span-6 lg:border-r lg:border-b-0">
              <div className="relative flex-1 min-h-[320px] sm:min-h-[420px]">
                <StudioImage
                  src={activeTab.imageUrl}
                  alt={activeTab.imageAlt}
                  caption={activeTab.label}
                  icon={activeTab.fallbackIcon}
                  className="h-full w-full"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#111111] bg-white px-5 py-3.5 font-mono text-[11px] tracking-[0.08em] text-[#555550] uppercase">
                <span className="font-medium text-[#111111]">{activeTab.plateCaption}</span>
                <span className="tabular-nums">
                  FROM ${activeTab.startingPriceUsd} · {activeTab.durationLabel}
                </span>
              </div>
            </div>

            {/* Right Architectural Dossier */}
            <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111111]/15 pb-4">
                  <div className="font-mono text-xs text-[#555550]">
                    <span>Specialist: </span>
                    <span className="font-semibold text-[#111111]">
                      {activeTab.recommendedStylist}
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-label="Inspect technique or aftercare"
                    className="inline-flex border border-[#111111]/20 bg-[#F4F4F2] p-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setDetailMode('technique')}
                      className={`px-3 py-1.5 font-mono text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        detailMode === 'technique'
                          ? 'bg-[#111111] text-white'
                          : 'text-[#555550] hover:text-[#111111]'
                      }`}
                    >
                      Studio Protocol
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetailMode('aftercare')}
                      className={`px-3 py-1.5 font-mono text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        detailMode === 'aftercare'
                          ? 'bg-[#111111] text-white'
                          : 'text-[#555550] hover:text-[#111111]'
                      }`}
                    >
                      Aftercare Guide
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-[#111111] sm:text-3xl">
                    {activeTab.headline}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#555550]">
                    {activeTab.description}
                  </p>
                </div>

                {/* Numbered Breakdown List */}
                <ol className="space-y-3 border-t border-[#111111]/15 pt-5">
                  {(detailMode === 'technique'
                    ? activeTab.techniquePoints
                    : activeTab.aftercarePoints
                  ).map((point, index) => (
                    <li key={point} className="flex items-start gap-3.5 text-sm leading-relaxed">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#C83E5B] tabular-nums">
                        0{index + 1}
                      </span>
                      <span className="text-[#111111]">{point}</span>
                    </li>
                  ))}
                </ol>

                {/* Claim-to-Proof Adjacent Verified Client Story */}
                <div className="border border-[#111111]/15 bg-[#F4F4F2] p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#555550]">
                    <span className="font-semibold text-[#111111]">
                      {activeTab.clientProof.name} · {activeTab.clientProof.service}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[#C83E5B]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-[#C83E5B] text-[#C83E5B]" />
                      ))}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#111111]">
                    &ldquo;{activeTab.clientProof.quote}&rdquo;
                  </p>
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#111111]/15 pt-6">
                <button
                  type="button"
                  onClick={() => onToggleService(activeTab.linkedServiceId)}
                  className={`inline-flex h-11 items-center gap-2 px-5 text-xs font-semibold tracking-[0.06em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                    isAdded
                      ? 'bg-[#111111] text-white hover:bg-[#111111]/85'
                      : 'bg-[#C83E5B] text-white hover:bg-[#A62F49]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2.25} />
                      <span>In Your Studio Bag</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" strokeWidth={2.25} />
                      <span>Add {activeTab.shortLabel} to Bag</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBookingWithService(
                      activeTab.linkedServiceId,
                      activeTab.id === 'hair-botox' || activeTab.id === 'money-piece'
                        ? 'Ashley Carter or Megan Brooks (Senior Hair Stylists)'
                        : undefined,
                    )
                  }
                  className="inline-flex h-11 items-center border border-[#111111] bg-white px-5 text-xs font-semibold tracking-[0.06em] text-[#111111] uppercase transition-colors duration-150 hover:bg-[#F4F4F2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B]"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
