import { useState } from "react";
import { useLocation } from "react-router-dom";
import "../styles/BookingForm.css";

export default function BookingForm() {
  const location = useLocation();
  const event = location.state;

  const [form, setForm] = useState({
    name: "",
    email: "",
    tickets: 1,
  });

  // ✅ Calculate remaining seats
  const remainingSeats = event.seats - form.tickets;

  const total = form.tickets * event.price;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.tickets > event.seats) {
      alert("Not enough seats available!");
      return;
    }

    alert(`Booking Confirmed for ${form.name} Event: ${event.title} Tickets: ${form.tickets} Total: RM${total}`);
  };

  return (
    <div className="booking-container">
      <div className="booking-card">
        <img src={event.image} alt={event.title} className="booking-image" />

        <h2 className="booking-title">{event.title}</h2>

        <p className="booking-meta">
          {event.venue} • {event.date}
        </p>

        <p className="booking-description">{event.description}</p>

        <p className="booking-price">Price: RM{event.price}</p>

        {/* ✅ Seat info */}
        <p className="booking-seats">Available Seats: {event.seats}</p>
        <p className="booking-seats-left">
          Seats Left After Booking: {remainingSeats >= 0 ? remainingSeats : 0}
        </p>
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Number of Tickets</label>
            <input
              type="number"
              name="tickets"
              min="1"
              max={event.seats}
              value={form.tickets}
              onChange={handleChange}
            />
          </div>

          <div className="total">Total: RM{total}</div>

          <button type="submit" className="submit-btn">
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
}
