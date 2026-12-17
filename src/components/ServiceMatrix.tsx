import { useState } from 'react';
import { Check, Clock, Plus } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  STUDIO_SERVICES,
  type ServiceCategory,
} from '../data/studioData';

interface ServiceMatrixProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
}

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
}

export function ServiceMatrix({
  selectedServiceIds,
  onToggleService,
}: ServiceMatrixProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const filteredServices =
    activeCategory === 'All'
      ? STUDIO_SERVICES
      : STUDIO_SERVICES.filter((srv) => srv.category === activeCategory);

  const selectedServices = selectedServiceIds
    .map((id) => STUDIO_SERVICES.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const totalSelectedMinutes = selectedServices.reduce(
    (sum, srv) => sum + srv.durationMinutes,
    0,
  );
  const totalSelectedUsd = selectedServices.reduce((sum, srv) => sum + srv.priceUsd, 0);

  return (
    <section
      id="services"
      className="border-b border-[#111111] bg-white scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-col gap-5 border-b border-[#111111] px-4 py-10 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-12">
          <div>
            <p className="font-mono text-xs tracking-[0.14em] text-[#C83E5B] uppercase">
              03. Interactive Service Matrix
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#111111]">
              Build Your Studio Visit
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#555550]">
            Click any service below to add it to your live Studio Bag. Each card shows transparent
            New York USD pricing and estimated session length, updating your total automatically.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111111] bg-[#F4F4F2] px-4 py-3.5 sm:px-6 lg:px-10">
          <div
            role="group"
            aria-label="Filter studio services by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const active = category === activeCategory;
              const count =
                category === 'All'
                  ? STUDIO_SERVICES.length
                  : STUDIO_SERVICES.filter((s) => s.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`inline-flex h-9 items-center gap-2 border px-3.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B] ${
                    active
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#111111]/20 bg-white text-[#111111] hover:border-[#111111] hover:bg-[#FFFFFF]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-[#C83E5B]' : 'text-[#555550]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#555550] tabular-nums">
            <span>
              Showing <span className="font-semibold text-[#111111]">{filteredServices.length}</span>{' '}
              treatments
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <span className="font-semibold text-[#C83E5B]">{selectedServices.length}</span> in bag
            </span>
            {totalSelectedMinutes > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#111111]">
                  <Clock className="h-3.5 w-3.5 text-[#C83E5B]" />
                  <span>
                    ${totalSelectedUsd} · {formatDuration(totalSelectedMinutes)}
                  </span>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Crisp 1px-Bordered Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-[#111111]/15 gap-[1px]">
          {filteredServices.map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);
            const prettyDuration = formatDuration(service.durationMinutes);

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between p-6 transition-colors duration-150 sm:p-7 ${
                  isSelected
                    ? 'bg-[#F4F4F2]'
                    : 'bg-white hover:bg-[#F4F4F2]/70'
                }`}
              >
                <div>
                  {/* Quiet Unboxed Top Metadata Line with Estimated Duration & Price */}
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.08em] text-[#555550] uppercase tabular-nums">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-semibold text-[#C83E5B]">{service.code}</span>
                      <span aria-hidden="true">/</span>
                      <span className="truncate">{service.category}</span>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 font-semibold ${
                        isSelected ? 'text-[#C83E5B]' : 'text-[#111111]'
                      }`}
                    >
                      <Clock className="h-3 w-3" strokeWidth={2} />
                      <span>Est. {prettyDuration}</span>
                    </span>
                  </div>

                  {/* Service Name + Transparent USD Price Baseline */}
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.015em] text-[#111111]">
                      {service.name}
                    </h3>
                    <span className="shrink-0 font-mono text-base font-bold text-[#111111] tabular-nums">
                      ${service.priceUsd}
                    </span>
                  </div>

                  {/* Concrete Outcome Summary */}
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#111111]/90">
                    {service.summary}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#555550]">
                    {service.detail}
                  </p>
                </div>

                {/* Card Footer: Stylist & Exact Minutes + Interactive Add/Remove Toggle */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#111111]/12 pt-4">
                  <div className="min-w-0 font-mono text-[11px] text-[#555550] tabular-nums">
                    <p className="truncate">
                      {service.stylistTag ? `Team: ${service.stylistTag}` : 'Studio Specialist'}
                    </p>
                    <p className="text-[10px] text-[#111111]/70">
                      {isSelected
                        ? `Selected (${service.durationMinutes} min included)`
                        : `Duration: ${service.durationMinutes} min`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleService(service.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex h-10 items-center gap-1.5 px-3.5 text-xs font-semibold tracking-[0.05em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                      isSelected
                        ? 'bg-[#C83E5B] text-white hover:bg-[#A62F49]'
                        : 'border border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" strokeWidth={2.25} />
                        <span>Add to Bag</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
