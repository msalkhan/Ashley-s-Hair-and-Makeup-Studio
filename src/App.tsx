import { useCallback, useState } from 'react';
import { BookingDrawer } from './components/BookingDrawer';
import { ClientWall } from './components/ClientWall';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstagramFeed } from './components/InstagramFeed';
import { ServiceMatrix } from './components/ServiceMatrix';
import { StylistSpotlight } from './components/StylistSpotlight';
import { TransformationLab } from './components/TransformationLab';
import { VisitSection } from './components/VisitSection';
import { STYLIST_OPTIONS } from './data/studioData';

export default function App() {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [preferredStylist, setPreferredStylist] = useState<string>(STYLIST_OPTIONS[0]);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const handleToggleService = useCallback((serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId],
    );
  }, []);

  const handleClearServices = useCallback(() => {
    setSelectedServiceIds([]);
  }, []);

  const handleOpenBookingWithService = useCallback((serviceId: string, stylist?: string) => {
    setSelectedServiceIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
    if (stylist) {
      setPreferredStylist(stylist);
    }
    setIsDrawerOpen(true);
  }, []);

  const handleRequestStylist = useCallback(
    (stylistPreference: string, suggestedServiceId?: string) => {
      setPreferredStylist(stylistPreference);
      if (suggestedServiceId) {
        setSelectedServiceIds((prev) =>
          prev.includes(suggestedServiceId) ? prev : [...prev, suggestedServiceId],
        );
      }
      setIsDrawerOpen(true);
    },
    [],
  );

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Header
        bagCount={selectedServiceIds.length}
        onOpenDrawer={() => setIsDrawerOpen(true)}
      />

      <main>
        <HeroSection
          onOpenBooking={() => setIsDrawerOpen(true)}
          onQuickSelectStylists={() =>
            handleRequestStylist('Ashley Carter or Megan Brooks (Senior Hair Stylists)')
          }
        />

        <TransformationLab
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onOpenBookingWithService={handleOpenBookingWithService}
        />

        <StylistSpotlight onRequestStylist={handleRequestStylist} />

        <ServiceMatrix
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
        />

        <ClientWall onBookReviewService={handleOpenBookingWithService} />

        <InstagramFeed onBookLook={handleOpenBookingWithService} />
      </main>

      <VisitSection onOpenBooking={() => setIsDrawerOpen(true)} />

      <BookingDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onOpen={() => setIsDrawerOpen(true)}
        selectedServiceIds={selectedServiceIds}
        onToggleService={handleToggleService}
        onClearServices={handleClearServices}
        preferredStylist={preferredStylist}
        onChangeStylist={setPreferredStylist}
      />
    </div>
  );
}
