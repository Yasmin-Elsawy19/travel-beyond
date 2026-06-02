import { useFavorites } from "../context/FavoritesContext";
import { useTrip } from "../context/TripContext";

const StatsSection = () => {
  const { favorites } = useFavorites();
  const { trip } = useTrip();

  const totalBudget = trip.reduce(
    (total, item) => total + (item.budget || 0),
    0
  );

  const stats = [
    {
      title: "Favorites",
      value: favorites.length,
      icon: "❤️",
    },
    {
      title: "Planned Trips",
      value: trip.length,
      icon: "✈️",
    },
    {
      title: "Budget",
      value: `${totalBudget} EGP`,
      icon: "💰",
    },
  ];

  return (
    <section className="bg-slate-950 px-6 py-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-slate-900 rounded-3xl p-8 text-center border border-slate-800"
          >
            <div className="text-4xl mb-3">
              {stat.icon}
            </div>

            <h3 className="text-slate-400">
              {stat.title}
            </h3>

            <p className="text-3xl font-bold text-white mt-2">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;