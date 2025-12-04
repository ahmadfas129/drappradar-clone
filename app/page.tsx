import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import DAppRankings from "@/components/DAppRankings";
import TrendingDApps from "@/components/TrendingDApps";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsSection />
        <DAppRankings />
        <TrendingDApps />
        <NewsSection />
      </main>
      <Footer />
    </>
  );
}
