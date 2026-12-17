import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  STUDIO_INFO,
  STUDIO_SERVICES,
  STYLIST_OPTIONS,
  type StudioService,
} from '../data/studioData';
import {
  AvailabilityCalendar,
  computeSlotsForDate,
  formatCalendarDate,
  startOfDay,
  type DemandLevel,
} from './AvailabilityCalendar';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onClearServices: () => void;
  preferredStylist: string;
  onChangeStylist: (stylist: string) => void;
}

function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
}

function formatEndClockTime(startHour24: number, durationMinutes: number): {
  endTimeLabel: string;
  exceedsClosing: boolean;
} {
  const startTotalMinutes = Math.round(startHour24 * 60);
  const endTotalMinutes = startTotalMinutes + durationMinutes;
  const exceedsClosing = endTotalMinutes > 22 * 60;

  const normalized = endTotalMinutes % (24 * 60);
  const endHour24 = Math.floor(normalized / 60);
  const endMins = normalized % 60;
  const meridiem = endHour24 >= 12 ? 'PM' : 'AM';
  const hour12 = endHour24 % 12 === 0 ? 12 : endHour24 % 12;
  const paddedMins = String(endMins).padStart(2, '0');

  return {
    endTimeLabel: `${hour12}:${paddedMins} ${meridiem}`,
    exceedsClosing,
  };
}

export function BookingDrawer({
  isOpen,
  onClose,
  onOpen,
  selectedServiceIds,
  onToggleService,
  onClearServices,
  preferredStylist,
  onChangeStylist,
}: BookingDrawerProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(() => startOfDay(new Date()));
  const [selectedSlot, setSelectedSlot] = useState<string>('12:30 PM');
  const [clientName, setClientName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const selectedServices: StudioService[] = selectedServiceIds
    .map((id) => STUDIO_SERVICES.find((s) => s.id === id))
    .filter((s): s is StudioService => Boolean(s));

  const totalMinutes = selectedServices.reduce((acc, s) => acc + s.durationMinutes, 0);
  const totalPriceUsd = selectedServices.reduce((acc, s) => acc + s.priceUsd, 0);
  const formattedDuration = formatMinutes(totalMinutes);

  const activeSlots = computeSlotsForDate(selectedDate, preferredStylist, totalMinutes);
  const currentSlotMeta = activeSlots.find((s) => s.label === selectedSlot) ?? activeSlots[0];
  const currentDemandLabel = currentSlotMeta.demand === 'peak' ? 'Peak' : 'Off-Peak';
  const displayDay = formatCalendarDate(selectedDate);

  const finishEstimate =
    totalMinutes > 0 ? formatEndClockTime(currentSlotMeta.hour24, totalMinutes) : null;

  const handleSelectSlot = (slotLabel: string, _demand: DemandLevel) => {
    setSelectedSlot(slotLabel);
    setConfirmationRef(null);
  };

  // Build crisp appointment summary for copy / email concierge
  const servicesListText =
    selectedServices.length > 0
      ? selectedServices
          .map((s) => `• ${s.name} ($${s.priceUsd}, Est. ${formatMinutes(s.durationMinutes)})`)
          .join('\n')
      : '• General Studio Consultation / Appointment';

  const reservationSummary = [
    `Appointment Request for Ashley's Hair and Makeup Studio (SoHo, New York, NY 10012)`,
    ``,
    `Treatments:`,
    servicesListText,
    totalMinutes > 0
      ? `Estimated Total: $${totalPriceUsd} · ${formattedDuration} (${totalMinutes} min)`
      : null,
    ``,
    `Preferred Date: ${displayDay}`,
    finishEstimate
      ? `Preferred Time: ${currentSlotMeta.label} to ${finishEstimate.endTimeLabel} (${currentDemandLabel})`
      : `Preferred Time: ${currentSlotMeta.label} (${currentDemandLabel})`,
    `Stylist Preference: ${preferredStylist}`,
    clientName.trim() ? `Client Name: ${clientName.trim()}` : null,
    clientEmail.trim() ? `Contact Email: ${clientEmail.trim()}` : null,
    notes.trim() ? `Notes: ${notes.trim()}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const emailBookingHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `Appointment Request (${displayDay}, ${currentSlotMeta.label})`,
  )}&body=${encodeURIComponent(reservationSummary)}`;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(reservationSummary);
    } catch {
      // Fallback handled via visual state
    }
    setCopiedSummary(true);
    window.setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handleConfirmAppointment = () => {
    const codeNum = Math.floor(1000 + Math.random() * 9000);
    setConfirmationRef(`SOHO-${codeNum}`);
  };

  const quickAddServices = STUDIO_SERVICES.filter(
    (s) =>
      ['srv-moneypiece', 'srv-hair-botox', 'srv-hydra-facial', 'srv-soft-glam'].includes(s.id) &&
      !selectedServiceIds.includes(s.id),
  );

  return (
    <>
      {/* Live Floating Studio Bag / Booking Summary Bar */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-4 bottom-4 left-4 z-40 mx-auto max-w-xl sm:right-6 sm:left-auto sm:mx-0"
          >
            <button
              type="button"
              onClick={onOpen}
              className="flex h-12 w-full items-center justify-between gap-4 border border-[#111111] bg-[#111111] px-4 text-white shadow-lg transition-colors duration-150 hover:bg-[#1E1E1E] sm:w-auto sm:min-w-[360px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B]"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#C83E5B] font-mono text-xs font-semibold text-white tabular-nums">
                  {selectedServices.length}
                </span>
                <span className="truncate text-xs font-semibold tracking-[0.06em] uppercase tabular-nums">
                  {selectedServices.length > 0
                    ? `Studio Bag · $${totalPriceUsd} · ${formattedDuration}`
                    : 'Your Studio Bag · Open Until 10 PM'}
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 bg-[#C83E5B] px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-white uppercase whitespace-nowrap">
                <span>Book</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Studio Reservation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-drawer-title"
            className="fixed inset-0 z-50 flex justify-end"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onClose}
              className="fixed inset-0 bg-[#111111]/45 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            {/* Drawer Surface */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#111111] bg-white"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#111111] px-5 py-4 sm:px-6">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-[#C83E5B] uppercase tabular-nums">
                    SoHo Concierge · {STUDIO_INFO.phoneDisplay}
                  </p>
                  <h2
                    id="booking-drawer-title"
                    className="mt-0.5 font-display text-xl font-extrabold text-[#111111]"
                  >
                    Book Appointment
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close booking drawer"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#111111]/20 text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F4F4F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Drawer Body */}
              <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6 space-y-6">
                {confirmationRef ? (
                  /* Confirmed Demo Reservation State */
                  <div className="border border-[#111111] bg-[#F4F4F2] p-6 space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#C83E5B]" />
                      <div>
                        <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#C83E5B] uppercase">
                          Demo Reservation Confirmed · {confirmationRef}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-extrabold text-[#111111]">
                          Your Chair Is Held
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#555550]">
                          Thank you{clientName.trim() ? `, ${clientName.trim()}` : ''}. Your
                          appointment preview for {displayDay} at {currentSlotMeta.label} is ready
                          below.
                        </p>
                      </div>
                    </div>

                    <dl className="space-y-2.5 border-y border-[#111111]/15 py-4 font-mono text-xs tabular-nums">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#555550]">Location</dt>
                        <dd className="font-semibold text-[#111111] text-right">
                          {STUDIO_INFO.fullAddress}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#555550]">Date &amp; Window</dt>
                        <dd className="font-semibold text-[#111111] text-right">
                          {displayDay} ·{' '}
                          {finishEstimate
                            ? `${currentSlotMeta.label} to ${finishEstimate.endTimeLabel}`
                            : currentSlotMeta.label}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#555550]">Stylist</dt>
                        <dd className="font-semibold text-[#111111] text-right">
                          {preferredStylist}
                        </dd>
                      </div>
                      {totalMinutes > 0 && (
                        <>
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#555550]">Total Time</dt>
                            <dd className="font-semibold text-[#111111]">
                              {formattedDuration} ({totalMinutes} min)
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#555550]">Estimated Total</dt>
                            <dd className="font-bold text-[#C83E5B]">${totalPriceUsd} USD</dd>
                          </div>
                        </>
                      )}
                    </dl>

                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={emailBookingHref}
                        className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 bg-[#111111] px-4 font-mono text-[11px] font-semibold tracking-[0.06em] text-white uppercase hover:bg-[#111111]/85 whitespace-nowrap"
                      >
                        <span>Email Summary</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmationRef(null)}
                        className="inline-flex h-10 items-center justify-center border border-[#111111] bg-white px-4 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#111111] uppercase hover:bg-[#F4F4F2] whitespace-nowrap"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* 1. Selected Services + USD & Duration Totals */}
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] text-[#111111] uppercase">
                          <ShoppingBag className="h-3.5 w-3.5 text-[#C83E5B]" />
                          <span>Selected Treatments ({selectedServices.length})</span>
                        </h3>
                        {selectedServices.length > 0 && (
                          <button
                            type="button"
                            onClick={onClearServices}
                            className="font-mono text-[11px] text-[#555550] underline hover:text-[#C83E5B]"
                          >
                            Clear all
                          </button>
                        )}
                      </div>

                      {selectedServices.length > 0 ? (
                        <div className="mt-3 border border-[#111111]">
                          <ul className="divide-y divide-[#111111]/12">
                            {selectedServices.map((srv) => (
                              <li
                                key={srv.id}
                                className="flex items-center justify-between gap-3 bg-white px-4 py-3"
                              >
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-[#111111] truncate">
                                    {srv.name}
                                  </p>
                                  <p className="font-mono text-[11px] text-[#555550] tabular-nums">
                                    {srv.category} · Est. {formatMinutes(srv.durationMinutes)}
                                  </p>
                                </div>
                                <div className="flex items-center gap-3 shrink-0">
                                  <span className="font-mono text-xs font-bold text-[#111111] tabular-nums">
                                    ${srv.priceUsd}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onToggleService(srv.id)}
                                    aria-label={`Remove ${srv.name}`}
                                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#111111]/15 bg-[#F4F4F2] text-[#555550] transition-colors hover:border-[#C83E5B] hover:bg-white hover:text-[#C83E5B]"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </li>
                            ))}
                          </ul>

                          {/* Calculated Estimated Subtotal & Total Time Commitment */}
                          <div className="border-t border-[#111111] bg-[#F4F4F2] px-4 py-3.5 space-y-1.5">
                            <div className="flex items-baseline justify-between gap-3">
                              <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#555550] uppercase">
                                Estimated Total
                              </span>
                              <span className="font-mono text-base font-bold text-[#111111] tabular-nums">
                                ${totalPriceUsd} USD
                              </span>
                            </div>
                            <div className="flex items-baseline justify-between gap-3">
                              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#555550] uppercase">
                                <Clock className="h-3 w-3 text-[#C83E5B]" />
                                <span>Total Time Commitment</span>
                              </span>
                              <span className="font-mono text-xs font-bold text-[#111111] tabular-nums">
                                {formattedDuration}{' '}
                                <span className="font-normal text-[#555550]">
                                  ({totalMinutes} min)
                                </span>
                              </span>
                            </div>
                            {finishEstimate && (
                              <p
                                className={`pt-1 font-mono text-[11px] leading-relaxed tabular-nums ${
                                  finishEstimate.exceedsClosing
                                    ? 'font-medium text-[#C83E5B]'
                                    : 'text-[#555550]'
                                }`}
                              >
                                {finishEstimate.exceedsClosing
                                  ? `Estimated finish (${finishEstimate.endTimeLabel}) extends past our 10:00 PM closing hour. Consider choosing an earlier start slot.`
                                  : `Estimated studio window: ${currentSlotMeta.label} to ${finishEstimate.endTimeLabel}`}
                              </p>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="mt-3 border border-dashed border-[#111111]/25 bg-[#F4F4F2]/50 p-4">
                          <p className="text-xs leading-relaxed text-[#555550]">
                            No treatments added yet. Tap a popular service below to preview USD
                            pricing and estimated session length, or book a studio consultation.
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {quickAddServices.map((srv) => (
                              <button
                                key={srv.id}
                                type="button"
                                onClick={() => onToggleService(srv.id)}
                                className="inline-flex items-center gap-1.5 border border-[#111111]/25 bg-white px-2.5 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#C83E5B] hover:text-[#C83E5B]"
                              >
                                <Plus className="h-3 w-3" />
                                <span>{srv.name}</span>
                                <span className="font-mono text-[10px] text-[#555550] tabular-nums">
                                  (${srv.priceUsd} · {formatMinutes(srv.durationMinutes)})
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 2. Stylist Selector */}
                    <div>
                      <label
                        htmlFor="stylist-select"
                        className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.1em] text-[#111111] uppercase"
                      >
                        <UserCheck className="h-3.5 w-3.5 text-[#C83E5B]" />
                        <span>Stylist Preference</span>
                      </label>
                      <select
                        id="stylist-select"
                        value={preferredStylist}
                        onChange={(e) => onChangeStylist(e.target.value)}
                        className="mt-2.5 h-11 w-full border border-[#111111] bg-white px-3 text-sm font-medium text-[#111111] focus:border-[#C83E5B] focus:outline-none"
                      >
                        {STYLIST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* 3 & 4. Interactive Calendar-Based Peak vs. Off-Peak Availability Visualizer */}
                    <AvailabilityCalendar
                      selectedDate={selectedDate}
                      onSelectDate={(date) => {
                        setSelectedDate(date);
                        setConfirmationRef(null);
                      }}
                      selectedSlot={currentSlotMeta.label}
                      onSelectSlot={handleSelectSlot}
                      preferredStylist={preferredStylist}
                      totalDurationMinutes={totalMinutes}
                    />

                    {/* 5. Client Details */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="client-name"
                          className="block font-mono text-[11px] tracking-[0.08em] text-[#555550] uppercase"
                        >
                          Your Name (Optional)
                        </label>
                        <input
                          id="client-name"
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g. Claire Bennett"
                          className="mt-1.5 h-10 w-full border border-[#111111]/25 bg-white px-3 text-sm text-[#111111] placeholder:text-[#555550]/60 focus:border-[#C83E5B] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="client-email"
                          className="block font-mono text-[11px] tracking-[0.08em] text-[#555550] uppercase"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="client-email"
                          type="email"
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="claire@example.com"
                          className="mt-1.5 h-10 w-full border border-[#111111]/25 bg-white px-3 text-sm text-[#111111] placeholder:text-[#555550]/60 focus:border-[#C83E5B] focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="client-notes"
                          className="block font-mono text-[11px] tracking-[0.08em] text-[#555550] uppercase"
                        >
                          Hair / Skin Note (Optional)
                        </label>
                        <input
                          id="client-notes"
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="e.g. Shoulder-length color-treated hair"
                          className="mt-1.5 h-10 w-full border border-[#111111]/25 bg-white px-3 text-sm text-[#111111] placeholder:text-[#555550]/60 focus:border-[#C83E5B] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* 6. Live Appointment Summary Preview */}
                    <div className="border border-[#111111]/15 bg-[#F4F4F2] p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#111111] uppercase">
                          Appointment Summary
                        </span>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#555550] hover:text-[#111111]"
                        >
                          {copiedSummary ? (
                            <>
                              <Check className="h-3 w-3 text-[#C83E5B]" />
                              <span className="text-[#C83E5B]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy Summary</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="mt-2.5 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-[#555550]">
                        {reservationSummary}
                      </pre>
                    </div>
                  </>
                )}
              </div>

              {/* Sticky Drawer Footer CTAs */}
              <div className="border-t border-[#111111] bg-white p-5 sm:px-6 space-y-2.5">
                {!confirmationRef && (
                  <button
                    type="button"
                    onClick={handleConfirmAppointment}
                    className="flex h-12 w-full items-center justify-center gap-2 bg-[#C83E5B] px-5 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors duration-150 hover:bg-[#A62F49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    <span>Book Appointment</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </button>
                )}

                <a
                  href={STUDIO_INFO.phoneHref}
                  className="flex h-11 w-full items-center justify-center gap-2 border border-[#111111] bg-white px-5 text-xs font-semibold tracking-[0.08em] text-[#111111] uppercase transition-colors duration-150 hover:bg-[#F4F4F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B]"
                >
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>Call to Reserve ({STUDIO_INFO.phoneDisplay})</span>
                </a>

                <p className="pt-0.5 text-center font-mono text-[11px] text-[#555550]">
                  {STUDIO_INFO.fullAddress} · {STUDIO_INFO.email}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
