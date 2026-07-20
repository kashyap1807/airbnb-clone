import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GalleryProvider from "@/components/gallery/GalleryProvider";
import HeroGallery from "@/components/gallery/HeroGallery";
import TitleBar from "@/components/listing/TitleBar";
import StickyNav from "@/components/listing/StickyNav";
import Overview from "@/components/listing/Overview";
import WhereYoullSleep from "@/components/listing/WhereYoullSleep";
import Amenities from "@/components/listing/Amenities";
import Calendar from "@/components/listing/Calendar";
import ReserveCard from "@/components/listing/ReserveCard";
import Reviews from "@/components/listing/Reviews";
import WhereYoullBe from "@/components/listing/WhereYoullBe";
import MeetYourHost from "@/components/listing/MeetYourHost";
import ThingsToKnow from "@/components/listing/ThingsToKnow";
import MoreStaysNearby from "@/components/listing/MoreStaysNearby";

export default function ListingPage() {
  return (
    <GalleryProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow-lg"
      >
        Skip to content
      </a>

      <Header />
      <StickyNav />

      <main id="main" className="mx-auto max-w-[1120px] px-10 pb-16 xl:px-0">
        <TitleBar />

        <div id="photos" className="scroll-mt-24">
          <HeroGallery />
        </div>
        {/* Reveals the sticky section nav once scrolled past the gallery. */}
        <div id="sticky-nav-sentinel" aria-hidden="true" />

        <div className="grid grid-cols-[1fr_400px] gap-20 pt-8">
          <div>
            <Overview />
            <WhereYoullSleep />
            <Amenities />
            <Calendar />
          </div>

          <aside aria-label="Booking">
            <ReserveCard />
          </aside>
        </div>

        <Reviews />
        <WhereYoullBe />
        <MeetYourHost />
        <ThingsToKnow />
        <MoreStaysNearby />
      </main>

      <Footer />
    </GalleryProvider>
  );
}