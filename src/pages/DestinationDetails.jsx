import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

import destinations from "../data/destinations";
import { useFavorites } from "../context/FavoritesContext";
import { useTrip } from "../context/TripContext";

import WeatherCard from "../components/WeatherCard";
import RelatedDestinations from "../components/RelatedDestinations";

const DestinationDetails = () => {
  const { id } = useParams();

  const { addToFavorites } = useFavorites();
  const { addToTrip } = useTrip();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  useEffect(() => {
    if (!destination) return;

    const viewed =
      JSON.parse(
        localStorage.getItem("recentlyViewed")
      ) || [];

    const filtered = viewed.filter(
      (item) => item.id !== destination.id
    );

    const updated = [
      destination,
      ...filtered,
    ].slice(0, 4);

    localStorage.setItem(
      "recentlyViewed",
      JSON.stringify(updated)
    );
  }, [destination]);

  if (!destination) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Destination Not Found
      </div>
    );
  }

  return (
    <div data-aos="fade-up" className="min-h-screen bg-slate-950 text-white pt-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="overflow-hidden rounded-3xl shadow-2xl">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-[450px] object-cover"
          />
        </div>

        <div className="mt-10">
          <span className="text-cyan-400 uppercase tracking-widest">
            {destination.category}
          </span>

          <h1 className="text-5xl font-bold mt-3">
            {destination.name}
          </h1>

          <p className="text-slate-300 mt-6 text-lg leading-relaxed">
            {destination.description}
          </p>

          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <div className="bg-slate-900 p-5 rounded-2xl">
              <p className="text-slate-400">
                Location
              </p>

              <h3 className="text-xl font-semibold mt-2">
                📍 {destination.location}
              </h3>
            </div>

            <div className="bg-slate-900 p-5 rounded-2xl">
              <p className="text-slate-400">
                Rating
              </p>

              <h3 className="text-xl font-semibold mt-2">
                ⭐ {destination.rating}
              </h3>
            </div>

            <div className="bg-slate-900 p-5 rounded-2xl">
              <p className="text-slate-400">
                Best Time
              </p>

              <h3 className="text-xl font-semibold mt-2">
                🗓 {destination.bestTime}
              </h3>
            </div>
          </div>

          <div className="mt-8 bg-slate-900 p-5 rounded-2xl">
            <p className="text-slate-400">
              Estimated Budget
            </p>

            <h3 className="text-3xl font-bold text-cyan-400 mt-2">
              {destination.budget} EGP
            </h3>
          </div>

          <WeatherCard
            city={destination.location}
          />

          <div className="flex flex-wrap gap-4 mt-10">
            <button
              onClick={() => {
                addToFavorites(destination);

                toast.success(
                  "Added to Favorites ❤️",
                  {
                    duration: 2500,
                  }
                );
              }}
              className="px-7 py-3 rounded-full bg-gradient-to-r from-pink-500 to-red-500 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              ❤️ Add To Favorites
            </button>

            <button
              onClick={() => {
                addToTrip(destination);

                toast.success(
                  "Added to My Trip ✈️",
                  {
                    duration: 2500,
                  }
                );
              }}
              className="px-7 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              ✈️ Add To Trip
            </button>
          </div>

          <RelatedDestinations
            currentId={destination.id}
            category={destination.category}
          />
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;