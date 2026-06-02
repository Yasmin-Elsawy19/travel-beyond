import { Link } from "react-router-dom";
import destinations from "../data/destinations";

const RelatedDestinations = ({
  currentId,
  category,
}) => {
  const relatedPlaces = destinations
    .filter(
      (item) =>
        item.category === category &&
        item.id !== currentId
    )
    .slice(0, 3);

  if (relatedPlaces.length === 0) return null;

  return (
    <div className="mt-16">
      <h2 className="text-3xl font-bold mb-8">
        You May Also Like
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {relatedPlaces.map((place) => (
          <Link
            key={place.id}
            to={`/destinations/${place.id}`}
            className="bg-slate-800 rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300"
          >
            <img
              src={place.image}
              alt={place.name}
              className="h-48 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="text-xl font-semibold">
                {place.name}
              </h3>

              <p className="text-slate-400 mt-2">
                {place.category}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedDestinations;