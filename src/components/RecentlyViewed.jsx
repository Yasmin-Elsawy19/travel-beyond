import { useEffect, useState } from "react";
import DestinationCard from "./DestinationCard";

const RecentlyViewed = () => {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem("recentlyViewed")
      ) || [];

    setPlaces(saved);
  }, []);

  if (places.length === 0) return null;

  return (
    <section data-aos="zoom-in" className="bg-slate-950 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-10">
          Recently Viewed 
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {places.map((place) => (
            <DestinationCard
              key={place.id}
              {...place}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentlyViewed;