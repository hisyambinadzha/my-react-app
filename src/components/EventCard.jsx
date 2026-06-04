import { useState } from "react";
import "../styles/EventCard.css";

export default function EventCard({ event, onBook, forceDetails = false }) {
  const [showDetails, setShowDetails] = useState(forceDetails);

  return (
    <div className="event-card">
      <img src={event.image} alt={event.title} />

      <span className={`event-badge ${event.category}`}>
        {event.category}
      </span>

      <h3>{event.title}</h3>

      <p><strong>Venue:</strong> {event.venue}</p>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Price:</strong> RM{event.price}</p>

      {/* ✅ Only show button in HomePage */}
      {!showDetails && !forceDetails && (
        <button
          className="view-btn"
          onClick={() => setShowDetails(true)}
        >
          View More
        </button>
      )}

      {/* ✅ Always show full details in EventPage */}
      {(showDetails || forceDetails) && (
        <div className="event-details">
          <p>{event.description}</p>
          <p><strong>Seats:</strong> {event.seats}</p>

          {/* only show Book button if handler exists */}
          {onBook && (
            <button
              className="book-btn"
              onClick={() => onBook(event)}
            >
              Book Now
            </button>
          )}
        </div>
      )}
    </div>
  );
}