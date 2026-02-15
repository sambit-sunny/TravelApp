import "../css/DestinationCard.css";
import { useDestinationContext } from "../contexts/DestinationContext";

export type Destination = {
  id: string;
  title: string;
  package_plan: string;
  price_per_person: number;
  imageUrl: string;
};

type DestinationProps = {
  destination: Destination;
};

function DestinationCard({ destination }: DestinationProps) {
  const { isFavorite, addToFavorites, removeFromFavorites } =
    useDestinationContext();

  const favorite = isFavorite(destination.id);

  const onFavoriteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (favorite) removeFromFavorites(destination.id);
    else addToFavorites(destination);
  };

  return (
    <div className="destination-card">
      <div className="destination-poster">
        <img src={destination.imageUrl} alt={destination.title} />
        <div className="destination-overlay">
          <button
            type="button"
            className={`favorite-btn ${favorite ? "active" : ""}`}
            onClick={onFavoriteClick}
          >
            {favorite ? "♥" : "♡"}
          </button>
        </div>
      </div>

      <div className="destination-info">
        <h3>{destination.title}</h3>
        <p>{destination.package_plan}</p>
        <p className="price">
          ₹{destination.price_per_person.toLocaleString("en-IN")} / person
        </p>
      </div>
    </div>
  );
}

export default DestinationCard;
