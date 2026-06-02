import { useState } from "react";
import DestinationCard from "../components/DestinationCard";
import SearchBar from "../components/SearchBar";
import destinations from "../data/destinations";

const Destinations = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const categories = [
    "All",
    "Historical",
    "Beach",
    "Adventure",
    "Nature",
    "Culture",
    "Luxury",
    "Coastal",
  ];

  const filteredDestinations = destinations.filter(
    (destination) => {
      const matchesSearch =
        destination.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        destination.category === category;

      return matchesSearch && matchesCategory;
    }
  );

  const sortedDestinations = [...filteredDestinations];

  if (sortBy === "rating") {
    sortedDestinations.sort(
      (a, b) => b.rating - a.rating
    );
  }

  if (sortBy === "az") {
    sortedDestinations.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sortBy === "za") {
    sortedDestinations.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  return (
    <div data-aos="fade-up" className="min-h-screen bg-slate-950 text-white pt-28 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">
          All Destinations
        </h1>

        <p className="text-slate-400 mb-8">
          Explore Egypt's most beautiful places.
        </p>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <div className="flex flex-wrap gap-3 mt-6 mb-8">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`cursor-pointer px-5 py-2 rounded-full transition ${
                category === item
                  ? "bg-cyan-500 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <p className="text-slate-400">
            {sortedDestinations.length} destinations found
          </p>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl text-white outline-none"
          >
            <option value="default">
              Sort By
            </option>

            <option value="rating">
              Highest Rating ⭐
            </option>

            <option value="az">
              A - Z
            </option>

            <option value="za">
              Z - A
            </option>
          </select>
        </div>

        {sortedDestinations.length === 0 && (
          <p className="text-slate-400">
            No destinations found.
          </p>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              {...destination}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Destinations;