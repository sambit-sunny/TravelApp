import "../css/Favorites.css";
import { useDestinationContext } from "../contexts/DestinationContext";
import DestinationCard from "../components/DestinationCard";

function Favorites() {
  const { favorites } = useDestinationContext();

  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your favorites</h2>
        <div className="destination-grid">
          {favorites.map((destination) => (
            <DestinationCard destination={destination} key={destination.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>No Favorite Destinations Yet</h2>
      <p>Start adding Locations to your favorites and they will appear here</p>
    </div>
  );
}

export default Favorites;
