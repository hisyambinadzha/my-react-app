import { useLocation, useNavigate } from "react-router-dom";
import "../styles/EventPage.css";

export default function EventPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const event = location.state;

  // ✅ Handle refresh / missing data
  if (!event) {
    return <h2 className="no-event">No event data available</h2>;
  }

  return (
    <div className="event-page">

      {/* ✅ HERO SECTION */}
      <div className="event-hero">
        <img src={event.image} alt={event.title} />
        <div className="event-hero-overlay">
          <h1 style={{paddingLeft:20}}>{event.title}</h1>
          <p style={{paddingLeft:20}}>{event.venue} • {event.date}</p>
        </div>
      </div>

      {/* ✅ MAIN CONTENT */}
      <div className="event-content single-column">
        <div className="event-main full">

          {/* ✅ HEADER WITH INLINE BUTTON */}
          <div className="event-header">
            <h2>About Event</h2>

            <button
              className="inline-book-btn"
              onClick={() => navigate("/booking", { state: event })}
            >
              Book This Event
            </button>
          </div>

          <p className="event-description">
            {event.description}
          </p>

          {/* ✅ INFO GRID */}
          <div className="event-info-grid">
            <div className="info-box">
              <span>💰 Price</span>
              <strong>RM{event.price}</strong>
            </div>

            <div className="info-box">
              <span>🎟 Seats</span>
              <strong>{event.seats}</strong>
            </div>

            <div className="info-box">
              <span>📍 Venue</span>
              <strong>{event.venue}</strong>
            </div>

            <div className="info-box">
              <span>📅 Date</span>
              <strong>{event.date}</strong>
            </div>
          </div>

        </div>
      </div>

      {/* ✅ BACK BUTTON */}
      <div className="event-back">
        <button onClick={() => navigate("/home")}>
          ← Back to Events
        </button>
      </div>

    </div>
  );
}