import { useMemo, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Clock, Grid2X2, Sparkles } from 'lucide-react';

export type DemandLevel = 'off-peak' | 'peak';

export interface CalendarSlotInfo {
  id: string;
  label: string;
  hour24: number;
  demand: DemandLevel;
  occupancyPct: number;
  isLateEvening: boolean;
  fitsBeforeClose: boolean;
  note: string;
}

interface AvailabilityCalendarProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  selectedSlot: string;
  onSelectSlot: (slotLabel: string, demand: DemandLevel) => void;
  preferredStylist: string;
  totalDurationMinutes?: number;
}

const WEEKDAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;

const STUDIO_HOURS: Array<{ id: string; label: string; shortLabel: string; hour24: number; isLateEvening: boolean }> = [
  { id: '1100', label: '11:00 AM', shortLabel: '11 AM', hour24: 11, isLateEvening: false },
  { id: '1230', label: '12:30 PM', shortLabel: '12:30', hour24: 12.5, isLateEvening: false },
  { id: '1400', label: '2:00 PM', shortLabel: '2 PM', hour24: 14, isLateEvening: false },
  { id: '1600', label: '4:00 PM', shortLabel: '4 PM', hour24: 16, isLateEvening: false },
  { id: '1730', label: '5:30 PM', shortLabel: '5:30', hour24: 17.5, isLateEvening: false },
  { id: '1900', label: '7:00 PM', shortLabel: '7 PM', hour24: 19, isLateEvening: true },
  { id: '2000', label: '8:00 PM', shortLabel: '8 PM', hour24: 20, isLateEvening: true },
  { id: '2100', label: '9:00 PM', shortLabel: '9 PM', hour24: 21, isLateEvening: true },
];

const HEATMAP_BANDS = [
  { label: 'Morning', slotLabel: '11:00 AM' },
  { label: 'Midday', slotLabel: '12:30 PM' },
  { label: 'Afternoon', slotLabel: '4:00 PM' },
  { label: 'Evening', slotLabel: '7:00 PM' },
  { label: 'Late', slotLabel: '9:00 PM' },
] as const;

export function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function formatCalendarDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function getDayDemandProfile(date: Date): 'calm' | 'busy' {
  const dow = date.getDay();
  return dow === 5 || dow === 6 || dow === 0 ? 'busy' : 'calm';
}

export function computeSlotsForDate(
  date: Date,
  preferredStylist: string,
  totalDurationMinutes = 0,
): CalendarSlotInfo[] {
  const dow = date.getDay();
  const isWeekendOrFri = dow === 5 || dow === 6 || dow === 0;
  const isSaturday = dow === 6;
  const isSeniorStylist =
    preferredStylist.includes('Ashley') || preferredStylist.includes('Megan');
  const stylistLift = isSeniorStylist ? 10 : 0;

  return STUDIO_HOURS.map((slot) => {
    let basePct = 34;

    if (isWeekendOrFri) {
      if (slot.hour24 >= 12.5 && slot.hour24 <= 19) {
        basePct = isSaturday ? 86 : 78;
      } else if (slot.hour24 === 11) {
        basePct = 42;
      } else if (slot.hour24 === 20) {
        basePct = 68;
      } else {
        basePct = 44;
      }
    } else {
      if (slot.hour24 <= 16) {
        basePct = slot.hour24 <= 12.5 ? 28 : 38;
      } else if (slot.hour24 >= 17.5 && slot.hour24 <= 20) {
        basePct = 76;
      } else {
        basePct = 40;
      }
    }

    const dateJitter = ((date.getDate() * 7 + Math.round(slot.hour24 * 3)) % 9) - 4;
    const occupancyPct = Math.min(96, Math.max(20, basePct + stylistLift + dateJitter));
    const demand: DemandLevel = occupancyPct >= 62 ? 'peak' : 'off-peak';
    const fitsBeforeClose =
      totalDurationMinutes <= 0 || Math.round(slot.hour24 * 60) + totalDurationMinutes <= 22 * 60;

    let note = '';
    if (!fitsBeforeClose) {
      note = 'Selected treatments extend past 10:00 PM from this start time. Choose an earlier window.';
    } else if (demand === 'off-peak' && slot.isLateEvening) {
      note = 'Quiet late evening window, great for express glow or nail care.';
    } else if (demand === 'off-peak') {
      note = 'Calm studio floor with fastest chair seating for Hair Botox or custom color.';
    } else if (slot.isLateEvening) {
      note = 'Popular evening slot. Reserve early online or by phone to hold your chair.';
    } else {
      note = 'High demand studio hours. Reserve ahead, especially for Ashley Carter & Megan Brooks.';
    }

    return {
      id: slot.id,
      label: slot.label,
      hour24: slot.hour24,
      demand,
      occupancyPct,
      isLateEvening: slot.isLateEvening,
      fitsBeforeClose,
      note,
    };
  });
}

export function AvailabilityCalendar({
  selectedDate,
  onSelectDate,
  selectedSlot,
  onSelectSlot,
  preferredStylist,
  totalDurationMinutes = 0,
}: AvailabilityCalendarProps) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [viewMode, setViewMode] = useState<'month' | 'week-matrix'>('month');
  const [viewMonth, setViewMonth] = useState<Date>(
    () => new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1),
  );
  const [slotFilter, setSlotFilter] = useState<'all' | 'off-peak' | 'late'>('all');

  const slots = useMemo(
    () => computeSlotsForDate(selectedDate, preferredStylist, totalDurationMinutes),
    [selectedDate, preferredStylist, totalDurationMinutes],
  );

  const visibleSlots = useMemo(() => {
    if (slotFilter === 'off-peak') return slots.filter((s) => s.demand === 'off-peak');
    if (slotFilter === 'late') return slots.filter((s) => s.isLateEvening);
    return slots;
  }, [slots, slotFilter]);

  const activeSlotInfo = slots.find((s) => s.label === selectedSlot) ?? slots[0];
  const offPeakCount = slots.filter((s) => s.demand === 'off-peak').length;
  const peakCount = slots.length - offPeakCount;

  // Next 7 days for the 7-Day Peak vs Off-Peak Heatmap Matrix
  const nextSevenDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      return {
        date,
        dayShort: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: date.getDate(),
        slots: computeSlotsForDate(date, preferredStylist, totalDurationMinutes),
      };
    });
  }, [today, preferredStylist, totalDurationMinutes]);

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<Date | null> = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(new Date(year, month, day));
    }
    return cells;
  }, [viewMonth]);

  const canGoPrevMonth =
    viewMonth.getFullYear() > today.getFullYear() ||
    (viewMonth.getFullYear() === today.getFullYear() &&
      viewMonth.getMonth() > today.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1));
  };

  const jumpToPreset = (offsetDays: number) => {
    const target = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offsetDays);
    onSelectDate(target);
    setViewMonth(new Date(target.getFullYear(), target.getMonth(), 1));
  };

  const jumpToNextWeekend = () => {
    const dow = today.getDay();
    const daysUntilSaturday = dow === 6 ? 0 : (6 - dow + 7) % 7;
    jumpToPreset(daysUntilSaturday);
  };

  const jumpToBestOffPeak = () => {
    // Pick the calmest off-peak slot on the selected day that fits the visit before 10:00 PM
    const fittingOffPeak = slots
      .filter((s) => s.demand === 'off-peak' && s.fitsBeforeClose)
      .sort((a, b) => a.occupancyPct - b.occupancyPct)[0];

    const fallback =
      fittingOffPeak ??
      slots.find((s) => s.demand === 'off-peak') ??
      slots.find((s) => s.fitsBeforeClose) ??
      slots[0];

    if (fallback) {
      onSelectSlot(fallback.label, fallback.demand);
      setSlotFilter('all');
    }
  };

  const monthHeading = viewMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const tomorrow = useMemo(
    () => new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1),
    [today],
  );

  return (
    <div className="space-y-5">
      {/* Header, View Switcher & Quick Date Shortcuts */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] text-[#111111] uppercase">
            <Calendar className="h-3.5 w-3.5 text-[#C83E5B]" />
            <span>Availability Visualizer</span>
          </span>

          {/* Month Calendar vs 7-Day Demand Matrix Switcher */}
          <div
            role="group"
            aria-label="Calendar view mode"
            className="inline-flex border border-[#111111]/20 bg-[#F4F4F2] p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode('month')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] transition-colors whitespace-nowrap ${
                viewMode === 'month'
                  ? 'bg-[#111111] text-white'
                  : 'text-[#555550] hover:text-[#111111]'
              }`}
            >
              <Calendar className="h-3 w-3" />
              <span>Month</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('week-matrix')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] transition-colors whitespace-nowrap ${
                viewMode === 'week-matrix'
                  ? 'bg-[#111111] text-white'
                  : 'text-[#555550] hover:text-[#111111]'
              }`}
            >
              <Grid2X2 className="h-3 w-3" />
              <span>7-Day Map</span>
            </button>
          </div>
        </div>

        {/* Quick Date Presets */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => jumpToPreset(0)}
              className={`border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors whitespace-nowrap ${
                isSameDay(selectedDate, today)
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#111111]/20 bg-white text-[#111111] hover:border-[#111111]'
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => jumpToPreset(1)}
              className={`border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors whitespace-nowrap ${
                isSameDay(selectedDate, tomorrow)
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#111111]/20 bg-white text-[#111111] hover:border-[#111111]'
              }`}
            >
              Tomorrow
            </button>
            <button
              type="button"
              onClick={jumpToNextWeekend}
              className="border border-[#111111]/20 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#111111] transition-colors hover:border-[#111111] whitespace-nowrap"
            >
              Weekend
            </button>
          </div>

          <button
            type="button"
            onClick={jumpToBestOffPeak}
            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#C83E5B] underline decoration-[#C83E5B]/40 underline-offset-2 hover:decoration-[#C83E5B] whitespace-nowrap"
          >
            <Sparkles className="h-3 w-3" />
            <span>Pick Best Off-Peak</span>
          </button>
        </div>

        {/* View 1: Architectural Month Calendar */}
        {viewMode === 'month' ? (
          <div className="mt-3 border border-[#111111] bg-white">
            <div className="flex items-center justify-between border-b border-[#111111]/15 bg-[#F4F4F2] px-3.5 py-2.5">
              <button
                type="button"
                onClick={handlePrevMonth}
                disabled={!canGoPrevMonth}
                aria-label="Previous month"
                className="inline-flex h-8 w-8 items-center justify-center border border-[#111111]/15 bg-white text-[#111111] transition-colors hover:border-[#111111] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <span className="font-display text-sm font-bold tracking-tight text-[#111111]">
                {monthHeading}
              </span>

              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Next month"
                className="inline-flex h-8 w-8 items-center justify-center border border-[#111111]/15 bg-white text-[#111111] transition-colors hover:border-[#111111]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-7 border-b border-[#111111]/12 bg-white text-center font-mono text-[10px] font-semibold tracking-[0.1em] text-[#555550] uppercase">
              {WEEKDAY_LABELS.map((wd) => (
                <div key={wd} className="py-2">
                  {wd}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-[1px] bg-[#111111]/10">
              {calendarDays.map((day, idx) => {
                if (!day) {
                  return <div key={`empty-${idx}`} className="h-11 bg-[#F4F4F2]/40" />;
                }

                const isPast = day < today;
                const isSelected = isSameDay(day, selectedDate);
                const isToday = isSameDay(day, today);
                const profile = getDayDemandProfile(day);

                return (
                  <button
                    key={day.toISOString()}
                    type="button"
                    disabled={isPast}
                    onClick={() => onSelectDate(day)}
                    aria-pressed={isSelected}
                    aria-label={`${formatCalendarDate(day)}, ${
                      profile === 'busy' ? 'Peak day' : 'Off-Peak day'
                    }`}
                    className={`relative flex h-11 flex-col items-center justify-center gap-1 transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C83E5B] ${
                      isPast
                        ? 'cursor-not-allowed bg-[#F4F4F2]/70 text-[#555550]/35'
                        : isSelected
                          ? 'bg-[#111111] text-white'
                          : 'bg-white text-[#111111] hover:bg-[#F4F4F2]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isSelected
                          ? 'font-bold'
                          : isToday
                            ? 'font-bold underline decoration-[#C83E5B] underline-offset-2'
                            : 'font-medium'
                      }`}
                    >
                      {day.getDate()}
                    </span>

                    {!isPast && (
                      <span
                        aria-hidden="true"
                        className={`h-[3px] w-4 ${
                          isSelected
                            ? profile === 'busy'
                              ? 'bg-[#C83E5B]'
                              : 'bg-white/75'
                            : profile === 'busy'
                              ? 'bg-[#C83E5B]'
                              : 'bg-[#111111]/25'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#111111]/12 bg-[#F4F4F2] px-3.5 py-2 font-mono text-[10px] text-[#555550]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-[3px] w-3.5 bg-[#111111]/35" aria-hidden="true" />
                  <span>Off-Peak Day (Mon to Thu)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-[3px] w-3.5 bg-[#C83E5B]" aria-hidden="true" />
                  <span>Peak Day (Fri to Sun)</span>
                </span>
              </div>
              <span className="font-semibold text-[#111111] tabular-nums">
                {formatCalendarDate(selectedDate)}
              </span>
            </div>
          </div>
        ) : (
          /* View 2: 7-Day Peak vs. Off-Peak Demand Heatmap Matrix */
          <div className="mt-3 border border-[#111111] bg-white">
            <div className="border-b border-[#111111]/15 bg-[#F4F4F2] px-3.5 py-2 font-mono text-[10px] text-[#555550]">
              Tap any cell to select both day and time directly.
            </div>
            <div className="overflow-x-auto">
              <div className="min-w-[340px]">
                {/* Header Row: 7 Days */}
                <div className="grid grid-cols-8 border-b border-[#111111]/12 bg-white text-center font-mono text-[10px]">
                  <div className="py-2 text-left pl-2.5 text-[#555550] uppercase">Band</div>
                  {nextSevenDays.map((entry) => {
                    const activeDay = isSameDay(entry.date, selectedDate);
                    return (
                      <button
                        key={entry.date.toISOString()}
                        type="button"
                        onClick={() => onSelectDate(entry.date)}
                        className={`py-1.5 transition-colors ${
                          activeDay ? 'bg-[#111111] text-white' : 'text-[#111111] hover:bg-[#F4F4F2]'
                        }`}
                      >
                        <div className="text-[9px] uppercase opacity-75">{entry.dayShort}</div>
                        <div className="font-bold tabular-nums">{entry.dayNum}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Time Band Rows */}
                {HEATMAP_BANDS.map((band) => (
                  <div
                    key={band.label}
                    className="grid grid-cols-8 border-b border-[#111111]/10 last:border-b-0"
                  >
                    <div className="flex flex-col justify-center bg-[#F4F4F2]/60 px-2.5 py-2 font-mono text-[10px]">
                      <span className="font-semibold text-[#111111]">{band.label}</span>
                      <span className="text-[9px] text-[#555550] tabular-nums">
                        {band.slotLabel}
                      </span>
                    </div>
                    {nextSevenDays.map((entry) => {
                      const slot = entry.slots.find((s) => s.label === band.slotLabel);
                      if (!slot) return <div key={entry.date.toISOString()} />;

                      const isSelectedCell =
                        isSameDay(entry.date, selectedDate) && selectedSlot === slot.label;
                      const isPeak = slot.demand === 'peak';

                      return (
                        <button
                          key={`${band.label}-${entry.date.toISOString()}`}
                          type="button"
                          onClick={() => {
                            onSelectDate(entry.date);
                            onSelectSlot(slot.label, slot.demand);
                          }}
                          title={`${formatCalendarDate(entry.date)}, ${slot.label}: ${
                            isPeak ? 'Peak' : 'Off-Peak'
                          }`}
                          aria-label={`${formatCalendarDate(entry.date)}, ${slot.label}, ${
                            isPeak ? 'Peak' : 'Off-Peak'
                          }`}
                          className={`flex flex-col items-center justify-center border-l border-[#111111]/10 py-2 font-mono text-[9px] font-semibold uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#111111] ${
                            isSelectedCell
                              ? 'bg-[#111111] text-white'
                              : isPeak
                                ? 'bg-[#C83E5B]/15 text-[#A62F49] hover:bg-[#C83E5B]/25'
                                : 'bg-white text-[#555550] hover:bg-[#F4F4F2]'
                          }`}
                        >
                          <span>{isPeak ? 'Peak' : 'Calm'}</span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-[#111111]/12 bg-[#F4F4F2] px-3.5 py-2 font-mono text-[10px] text-[#555550]">
              <span>Calm = Off-Peak (Fastest Seating)</span>
              <span className="text-[#C83E5B] font-semibold">Peak = High Demand</span>
            </div>
          </div>
        )}
      </div>

      {/* Hourly Peak vs. Off-Peak Visualizer for Selected Date */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] text-[#111111] uppercase">
            <Clock className="h-3.5 w-3.5 text-[#C83E5B]" />
            <span>Hourly Demand ({formatCalendarDate(selectedDate)})</span>
          </span>
          <span className="font-mono text-[11px] text-[#555550] tabular-nums">
            <span className="font-semibold text-[#111111]">{offPeakCount} Off-Peak</span> ·{' '}
            <span className="font-semibold text-[#C83E5B]">{peakCount} Peak</span>
          </span>
        </div>

        {/* Filter Segmented Control */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          <div
            role="group"
            aria-label="Filter time slots"
            className="inline-flex border border-[#111111]/20 bg-[#F4F4F2] p-0.5"
          >
            {(
              [
                { id: 'all', label: 'All Times' },
                { id: 'off-peak', label: 'Off-Peak Only' },
                { id: 'late', label: 'Late (Up to 10 PM)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSlotFilter(tab.id)}
                className={`px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] transition-colors whitespace-nowrap ${
                  slotFilter === tab.id
                    ? 'bg-[#111111] text-white'
                    : 'text-[#555550] hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Hourly Demand Bar Chart with Explicit Peak Threshold Line */}
        <div
          aria-label="Hourly studio demand bar chart"
          className="relative mt-3 border border-[#111111]/20 bg-[#F4F4F2]/60 p-3"
        >
          <div className="relative h-20">
            {/* Peak threshold reference line at 62% */}
            <div
              aria-hidden="true"
              style={{ bottom: '62%' }}
              className="pointer-events-none absolute right-0 left-0 border-t border-dashed border-[#C83E5B]/45"
            >
              <span className="absolute -top-3.5 right-0 bg-[#F4F4F2] px-1 font-mono text-[8px] font-semibold tracking-[0.08em] text-[#C83E5B] uppercase">
                Peak Line
              </span>
            </div>

            <div className="relative z-10 flex h-full items-end justify-between gap-1.5">
              {slots.map((slot) => {
                const isSelected = slot.label === selectedSlot;
                const isPeak = slot.demand === 'peak';
                const barHeight = Math.max(20, slot.occupancyPct);

                return (
                  <button
                    key={`bar-${slot.id}`}
                    type="button"
                    onClick={() => onSelectSlot(slot.label, slot.demand)}
                    title={`${slot.label}: ${isPeak ? 'Peak' : 'Off-Peak'} (${slot.occupancyPct}% typical studio traffic)`}
                    aria-label={`Select ${slot.label}, ${isPeak ? 'Peak' : 'Off-Peak'}`}
                    className="group flex h-full flex-1 flex-col items-center justify-end focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B]"
                  >
                    <div
                      style={{ height: `${barHeight}%` }}
                      className={`w-full transition-opacity duration-150 ${
                        isSelected
                          ? 'bg-[#111111] ring-2 ring-[#C83E5B] ring-offset-1'
                          : !slot.fitsBeforeClose
                            ? 'bg-[#111111]/12 group-hover:bg-[#111111]/25'
                            : isPeak
                              ? 'bg-[#C83E5B]/80 group-hover:bg-[#C83E5B]'
                              : 'bg-[#111111]/30 group-hover:bg-[#111111]/55'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-2 grid grid-cols-8 text-center font-mono text-[9px] text-[#555550] tabular-nums">
            {STUDIO_HOURS.map((h) => (
              <span key={h.id} className={selectedSlot === h.label ? 'font-bold text-[#111111]' : ''}>
                {h.shortLabel}
              </span>
            ))}
          </div>
        </div>

        {/* Selectable Time Slot Cards */}
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {visibleSlots.map((slot) => {
            const isSelected = slot.label === selectedSlot;
            const isPeak = slot.demand === 'peak';

            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => onSelectSlot(slot.label, slot.demand)}
                aria-pressed={isSelected}
                className={`flex flex-col justify-between border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                  isSelected
                    ? 'border-[#111111] bg-[#111111] text-white'
                    : isPeak
                      ? 'border-[#C83E5B]/40 bg-[#C83E5B]/[0.04] text-[#111111] hover:border-[#C83E5B]'
                      : 'border-[#111111]/20 bg-white text-[#111111] hover:border-[#111111]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    {slot.label}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-[0.06em] ${
                      isSelected
                        ? isPeak
                          ? 'text-[#FF8EA7]'
                          : 'text-white/85'
                        : isPeak
                          ? 'text-[#C83E5B]'
                          : 'text-[#555550]'
                    }`}
                  >
                    {isPeak ? 'Peak' : 'Off-Peak'}
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <div
                    aria-hidden="true"
                    className={`h-1 flex-1 overflow-hidden ${
                      isSelected ? 'bg-white/20' : 'bg-[#111111]/10'
                    }`}
                  >
                    <div
                      style={{ width: `${slot.occupancyPct}%` }}
                      className={`h-full ${
                        isSelected
                          ? 'bg-[#C83E5B]'
                          : isPeak
                            ? 'bg-[#C83E5B]'
                            : 'bg-[#111111]/45'
                      }`}
                    />
                  </div>
                  <span
                    className={`font-mono text-[9px] uppercase tracking-[0.05em] whitespace-nowrap ${
                      !slot.fitsBeforeClose
                        ? isSelected
                          ? 'text-[#FF8EA7]'
                          : 'text-[#C83E5B] font-semibold'
                        : isSelected
                          ? 'text-white/80'
                          : 'text-[#555550]'
                    }`}
                  >
                    {!slot.fitsBeforeClose
                      ? 'Past 10 PM'
                      : slot.isLateEvening
                        ? 'Late'
                        : 'Best Fit'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Contextual Selected-Slot Guidance */}
        <div className="mt-3 border border-[#111111]/15 bg-[#F4F4F2] px-3.5 py-2.5 text-xs">
          <p className="font-mono text-[11px] font-semibold text-[#111111] tabular-nums">
            {formatCalendarDate(selectedDate)} · {activeSlotInfo.label} ·{' '}
            <span
              className={
                activeSlotInfo.demand === 'peak' ? 'text-[#C83E5B]' : 'text-[#111111]'
              }
            >
              {activeSlotInfo.demand === 'peak' ? 'Peak Window' : 'Off-Peak Window'}
            </span>
          </p>
          <p className="mt-0.5 text-[#555550] leading-relaxed">{activeSlotInfo.note}</p>
        </div>
      </div>
    </div>
  );
}
