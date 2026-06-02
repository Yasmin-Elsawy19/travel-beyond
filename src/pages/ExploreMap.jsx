import MapView from "../components/MapView";
import destinations from "../data/destinations";

const ExploreMap = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-28 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">
          Explore Egypt Map 🗺️
        </h1>

        <p className="text-slate-400 mb-10">
          Discover Egypt's most famous
          destinations through an interactive map.
        </p>

        <MapView
          destinations={destinations}
        />
      </div>
    </div>
  );
};

export default ExploreMap;