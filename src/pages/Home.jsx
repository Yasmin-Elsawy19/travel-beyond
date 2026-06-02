import Hero from "../components/Hero";
import MoodSection from "../components/MoodSection";
import HiddenGems from "../components/HiddenGems";
import Footer from "../components/Footer";
import DestinationCard from "../components/DestinationCard";
import destinations from "../data/destinations";
import StatsSection from "../components/StatsSection";
import RecentlyViewed from "../components/RecentlyViewed";
 

const Home = () => {
  return (
    <>
      <Hero />
      <StatsSection />  
      <RecentlyViewed />
      <section className="bg-slate-950 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-cyan-400 uppercase tracking-widest mb-3">
              Discover Egypt
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Popular Destinations
            </h2>

            <p className="text-slate-400 mt-4 max-w-2xl">
              Explore breathtaking landscapes, ancient wonders,
              stunning beaches, and unforgettable adventures across Egypt.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                {...destination}
              />
            ))}
          </div>
        </div>
      </section>
        <MoodSection />
    <HiddenGems />
    <Footer />
    </>
  );
};

export default Home;