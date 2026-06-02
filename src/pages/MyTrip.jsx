import { useTrip } from "../context/TripContext";

const MyTrip = () => {
  const { trip, removeFromTrip } = useTrip();

  const totalBudget = trip.reduce((total, place) => {
  const price = Number(place.budget) || 0;
  return total + price;
}, 0);
  

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-28 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">
          My Trip ✈️
        </h1>

        <p className="text-slate-400 mb-10">
          Plan your next adventure in Egypt.
        </p>

        {trip.length === 0 ? (
          <div className="bg-slate-900 p-8 rounded-3xl text-center">
            No destinations added yet.
          </div>
        ) : (
          <>
            <div className="space-y-5">
              {trip.map((place) => (
                <div
                  key={place.id}
                  className="bg-slate-900 rounded-2xl p-5 flex justify-between items-center"
                >
                  <div>
                    <h3 className="text-xl font-semibold">
                      {place.name}
                    </h3>

                    <p className="text-slate-400">
                      {place.location}
                    </p>
                  </div>

                  <div className="flex items-center gap-5">
                    <span className="text-cyan-400 font-semibold">
                      ${place.budget}
                    </span>

                    <button
                      onClick={() =>
                        removeFromTrip(place.id)
                      }
                      className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl p-8 text-center">
              <h2 className="text-3xl font-bold">
                Total Budget
              </h2>

              <p className="text-5xl font-bold mt-4">
                ${totalBudget}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyTrip;