import { createContext, useState, useContext, useEffect, useMemo } from "react";
import type { Destination } from "../components/DestinationCard";

type DestinationContextValue = {
  favorites: Destination[];
  addToFavorites: (destination: Destination) => void;
  removeFromFavorites: (destinationId: Destination["id"]) => void;
  isFavorite: (destinationId: Destination["id"]) => boolean;
};

const DestinationContext = createContext<DestinationContextValue | undefined>(
  undefined,
);

export const useDestinationContext = () => {
  const context = useContext(DestinationContext);

  if (!context) {
    throw new Error(
      "useDestinationContext must be used within a DestinationProvider",
    );
  }

  return context;
};

type DestinationProviderProps = {
  children: React.ReactNode;
};

export const DestinationProvider = ({ children }: DestinationProviderProps) => {
  const [favorites, setFavorites] = useState<Destination[]>([]);

  // Load favorites once
  useEffect(() => {
    const storedFavs = localStorage.getItem("favorites");
    if (!storedFavs) return;

    try {
      const parsed = JSON.parse(storedFavs) as Destination[];
      setFavorites(parsed);
    } catch {
      // if localStorage is corrupted, reset safely
      setFavorites([]);
    }
  }, []);

  // Save favorites whenever favorites changes ✅ (your code had [] which is a bug)
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (destination: Destination) => {
    setFavorites((prev) => {
      // prevent duplicates
      if (prev.some((m) => m.id === destination.id)) return prev;
      return [...prev, destination];
    });
  };

  const removeFromFavorites = (destinationId: Destination["id"]) => {
    setFavorites((prev) =>
      prev.filter((destination) => destination.id !== destinationId),
    );
  };

  const isFavorite = (destinationId: Destination["id"]) => {
    return favorites.some((destination) => destination.id === destinationId);
  };

  const value = useMemo<DestinationContextValue>(
    () => ({
      favorites,
      addToFavorites,
      removeFromFavorites,
      isFavorite,
    }),
    [favorites],
  );

  return (
    <DestinationContext.Provider value={value}>
      {children}
    </DestinationContext.Provider>
  );
};
