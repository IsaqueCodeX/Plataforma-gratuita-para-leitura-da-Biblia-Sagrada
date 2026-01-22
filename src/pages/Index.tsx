import { MainLayout } from "@/components/layout";
import { HeroSection } from "@/components/home/HeroSection";
import { DailyReadingCard } from "@/components/home/DailyReadingCard";
import { QuickNavigation } from "@/components/home/QuickNavigation";
import { ShareableVerse } from "@/components/home/ShareableVerse";

const Index = () => {
  return (
    <MainLayout>
      <HeroSection />
      
      {/* Cards Section */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-background to-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            <DailyReadingCard />
            <ShareableVerse />
          </div>
        </div>
      </section>

      <QuickNavigation />
    </MainLayout>
  );
};

export default Index;
