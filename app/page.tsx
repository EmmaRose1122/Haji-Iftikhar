import AboutSection from '@/components/AboutSection';
import BusinessSection from '@/components/BusinessSection';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import ImpactCounters from '@/components/ImpactCounters';
import MediaGallerySection from '@/components/MediaGallerySection';
import Navbar from '@/components/Navbar';
import ProjectsSection from '@/components/ProjectsSection';
import SolarWaterSection from '@/components/SolarWaterSection';
import { getPortfolioData } from '@/lib/data-service';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5]">
      <Navbar brandName={data.profile.full_name} />

      <main className="flex-1">
        <HeroSection profile={data.profile} />
        <ImpactCounters stats={data.stats} />
        <MediaGallerySection items={data.media} />
        <AboutSection profile={data.profile} />
        <BusinessSection ventures={data.businessVentures} />
        <ProjectsSection projects={data.projects} />
        <SolarWaterSection
          majorProjects={data.waterMajorProjects}
          villages={data.waterVillages}
        />
      </main>

      <Footer
        fullName={data.profile.full_name}
        subtitle={data.profile.subtitle}
      />
    </div>
  );
}
