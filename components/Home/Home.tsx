import HeroSection from "./HeroSection";

export default function HomeSection({ 
  bannerSettings, 
  initialBanners 
}: { 
  bannerSettings?: any; 
  initialBanners?: any[];
}) {
  return (
    <div>
      <HeroSection bannerSettings={bannerSettings} initialBanners={initialBanners} />
    </div>
  );
}
