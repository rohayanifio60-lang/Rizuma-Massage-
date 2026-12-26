import { useEffect, useState } from 'react';
import { ArticleSheet } from './components/ArticleSheet';
import { ArticlesSection } from './components/ArticlesSection';
import { BookingSheet } from './components/BookingSheet';
import { BookingStepsSection } from './components/BookingStepsSection';
import { BottomNav, type NavSectionId } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { RegionsSection } from './components/RegionsSection';
import { ScrollTopButton } from './components/ScrollTopButton';
import { ServiceDetailSheet } from './components/ServiceDetailSheet';
import { ServicesSection } from './components/ServicesSection';
import type { RegionArticle, ServiceItem } from './data/site';

interface BookingState {
  open: boolean;
  service?: string;
  region?: string;
}

export default function App() {
  const [booking, setBooking] = useState<BookingState>({ open: false });
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [activeArticle, setActiveArticle] = useState<RegionArticle | null>(null);
  const [activeSection, setActiveSection] = useState<NavSectionId>('beranda');

  useEffect(() => {
    const sections: NavSectionId[] = ['beranda', 'layanan', 'artikel'];

    const updateActiveByScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.3;
      let current: NavSectionId = 'beranda';

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveByScroll();
    window.addEventListener('scroll', updateActiveByScroll, { passive: true });
    window.addEventListener('resize', updateActiveByScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveByScroll);
      window.removeEventListener('resize', updateActiveByScroll);
    };
  }, []);

  const openBooking = (opts?: { service?: string; region?: string }) => {
    setBooking({
      open: true,
      service: opts?.service,
      region: opts?.region,
    });
  };

  return (
    <div className="min-h-screen bg-[#F6F8F7] text-[#12201B]">
      <Header onOpenBooking={() => openBooking()} />

      <main>
        <Hero onOpenBooking={() => openBooking()} />

        <ServicesSection
          onSelectDetail={(service) => setActiveService(service)}
          onBookService={(serviceTitle) => openBooking({ service: serviceTitle })}
        />

        <RegionsSection
          onReadArticle={(article) => setActiveArticle(article)}
        />

        <ArticlesSection
          onReadArticle={(article) => setActiveArticle(article)}
        />

        <BookingStepsSection />
      </main>

      <Footer
        onOpenBooking={() => openBooking()}
        onSelectService={(service) => setActiveService(service)}
        onSelectArticle={(article) => setActiveArticle(article)}
      />

      <BottomNav
        activeSection={activeSection}
        onOpenBooking={() => openBooking()}
      />

      <ScrollTopButton />

      <BookingSheet
        open={booking.open}
        initialService={booking.service}
        initialRegion={booking.region}
        onClose={() => setBooking((prev) => ({ ...prev, open: false }))}
      />

      <ServiceDetailSheet
        service={activeService}
        onClose={() => setActiveService(null)}
        onBookService={(serviceTitle) => openBooking({ service: serviceTitle })}
      />

      <ArticleSheet
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onBookRegion={(regionName) => openBooking({ region: regionName })}
      />
    </div>
  );
}
