import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const TripContext = createContext();

export const TripProvider = ({ children }) => {
  const [trip, setTrip] = useState(() => {
    const saved =
      localStorage.getItem("trip");

    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "trip",
      JSON.stringify(trip)
    );
  }, [trip]);

  const addToTrip = (destination) => {
    const exists = trip.find(
      (item) => item.id === destination.id
    );

    if (exists) return;

    setTrip([...trip, destination]);
  };

  const removeFromTrip = (id) => {
    setTrip(
      trip.filter((item) => item.id !== id)
    );
  };

  return (
    <TripContext.Provider
      value={{
        trip,
        addToTrip,
        removeFromTrip,
      }}
    >
      {children}
    </TripContext.Provider>
  );
};

export const useTrip = () =>
  useContext(TripContext);