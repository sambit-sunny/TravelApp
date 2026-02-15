import DestinationCard, {
  type Destination,
} from "../components/DestinationCard";
import React, { useState, useEffect } from "react";
import "../css/Home.css";
import { searchDestinations, getPopularDestinations } from "../services/api";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularDestinations = async () => {
      try {
        const popularDestinations = await getPopularDestinations();
        console.log("popularDestinations:", popularDestinations);
        setDestinations(popularDestinations);
      } catch (err) {
        console.log(err);
        setError("Failed to load destinations...");
      } finally {
        setLoading(false);
      }
    };

    loadPopularDestinations();
  }, []);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      return;
    }
    if (loading) {
      return;
    }

    setLoading(true);
    try {
      const searchResults = await searchDestinations(searchQuery);
      setDestinations(searchResults);
      setError("");
    } catch (err) {
      console.log(err);
      setError("Failed to load destinations...");
    } finally {
      setLoading(false);
    }

    // setSearchQuery("");
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search For destinations...."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="search-button">Search</button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="destinations-grid">
          {destinations.map((destination) => (
            <DestinationCard destination={destination} key={destination.id} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
