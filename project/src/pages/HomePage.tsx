import HeroSection from '../components/home/HeroSection';
import StatsSection from '../components/home/StatsSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import PopularRooms from '../components/home/PopularRooms';
import NearbyAttractions from '../components/home/NearbyAttractions';
import GuestReviews from '../components/home/GuestReviews';
import GalleryPreview from '../components/home/GalleryPreview';
import MagazinePreview from '../components/home/MagazinePreview';
import FaqSection from '../components/home/FaqSection';
import FinalCta from '../components/home/FinalCta';
import SEO, { buildHotelSchema } from '../components/SEO';

export default function HomePage() {
  return (
    <>
      <SEO
        title="هتل باغ سرهنگ بابل | رزرو آنلاین اقامت نزدیک جنگل بزچفت"
        description="هتل باغ سرهنگ در بابل‌کنار مازندران، نزدیک پارک جنگلی بزچفت. اتاق‌ها، امکانات، موقعیت مکانی و شرایط اقامت را ببینید و برای رزرو آنلاین اقدام کنید."
        canonical="/"
        ogImage="/images/hotel/eghamat-14.jpg"
        schema={buildHotelSchema()}
      />
      <HeroSection />
      <StatsSection />
      <WhyChooseUs />
      <PopularRooms />
      <NearbyAttractions />
      <GuestReviews />
      <GalleryPreview />
      <MagazinePreview />
      <FaqSection />
      <FinalCta />
    </>
  );
}
