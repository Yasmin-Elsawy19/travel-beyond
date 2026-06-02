import DestinationCard from "../components/DestinationCard";
import { useFavorites } from "../context/FavoritesContext";

const Favorites = () => {
  const { favorites, removeFromFavorites } =
    useFavorites();

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-28 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">
          Favorites ❤️
        </h1>

        <p className="text-slate-400 mb-10">
          Your saved destinations for future trips.
        </p>

        {favorites.length === 0 ? (
          <div className="bg-slate-900 rounded-3xl p-10 text-center">
            <h2 className="text-2xl font-semibold mb-3">
              No favorites yet
            </h2>

            <p className="text-slate-400">
              Start exploring destinations and add
              your favorites ❤️
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favorites.map((destination) => (
              <div
                key={destination.id}
                className="relative"
              >
                <DestinationCard
                  {...destination}
                />

                <button
                  onClick={() =>
                    removeFromFavorites(
                      destination.id
                    )
                  }
                  className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer shadow-lg"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;