import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites =
      localStorage.getItem("favorites");

    return savedFavorites
      ? JSON.parse(savedFavorites)
      : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const addToFavorites = (destination) => {
    const exists = favorites.find(
      (item) => item.id === destination.id
    );

    if (exists) return;

    setFavorites([
      ...favorites,
      destination,
    ]);
  };

  const removeFromFavorites = (id) => {
    setFavorites(
      favorites.filter(
        (item) => item.id !== id
      )
    );
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  return useContext(FavoritesContext);
};