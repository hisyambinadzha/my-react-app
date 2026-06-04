import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import EventCard from "../components/EventCard";
import "../styles/home.css";
import concertImg from "../assets/concert.jpg";
import autoImg from "../assets/auto.jpg";
import carnivalImg from "../assets/carnival.jpg";

export default function HomePage({ logout }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const eventsPerPage = 4;

  const events = [
    {
      id: 1,
      title: "RockFest 2026",
      venue: "National Stadium",
      date: "15 Aug 2026",
      price: 150,
      seats: 120,
      category: "concert",
      image: concertImg,
      description:
        "Experience an electrifying night with top rock bands from around the world.",
    },
    {
      id: 2,
      title: "Auto Expo Kuala Lumpur",
      venue: "MITEC",
      date: "10 Jul 2026",
      price: 50,
      seats: 300,
      category: "auto",
      image: autoImg,
      description:
        "Discover the latest car models, technology, and automotive innovations.",
    },
    {
      id: 3,
      title: "Summer Carnival",
      venue: "Dataran Merdeka",
      date: "5 Jun 2026",
      price: 30,
      seats: 500,
      category: "carnival",
      image: carnivalImg,
      description:
        "Fun-filled carnival with games, food stalls, and entertainment for all ages.",
    },
    {
      id: 4,
      title: "Jazz Night Live",
      venue: "KL Convention Centre",
      date: "20 Sep 2026",
      price: 120,
      seats: 80,
      category: "concert",
      image: concertImg,
      description:
        "Enjoy a relaxing evening of live jazz performances by talented artists.",
    },
    {
      id: 5,
      title: "Malaysia Auto Show 2026",
      venue: "Sepang International Circuit",
      date: "25 Aug 2026",
      price: 40,
      seats: 450,
      category: "auto",
      image: autoImg,
      description:
        "Explore Malaysia’s biggest automotive showcase with test drives and exhibits.",
    },
    {
      id: 6,
      title: "Food & Music Carnival",
      venue: "Setia City Mall",
      date: "12 Jun 2026",
      price: 20,
      seats: 300,
      category: "carnival",
      image: carnivalImg,
      description:
        "Taste delicious food while enjoying live music and exciting performances.",
    },
    {
      id: 7,
      title: "EDM Festival KL",
      venue: "Bukit Jalil Stadium",
      date: "5 Oct 2026",
      price: 180,
      seats: 200,
      category: "concert",
      image: concertImg,
      description:
        "Dance all night with top international DJs in this massive EDM festival.",
    },
    {
      id: 8,
      title: "Classic Car Expo",
      venue: "PWTC",
      date: "18 Jul 2026",
      price: 35,
      seats: 250,
      category: "auto",
      image: autoImg,
      description:
        "Admire a collection of vintage and classic cars from different eras.",
    },
    {
      id: 9,
      title: "Family Fun Fair",
      venue: "Sunway Lagoon",
      date: "1 June 2026",
      price: 25,
      seats: 600,
      category: "carnival",
      image: carnivalImg,
      description:
        "A perfect family outing with rides, shows, and kid-friendly activities.",
    },
    {
      id: 10,
      title: "K-Pop Night Concert",
      venue: "Axiata Arena",
      date: "30 Nov 2026",
      price: 220,
      seats: 10,
      category: "concert",
      image: concertImg,
      description:
        "Catch your favorite K-pop idols live in an unforgettable concert experience.",
    },
  ];

  // ✅ FILTER + SEARCH
  const filteredEvents = events.filter((event) => {
    const matchSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory = category === "all" || event.category === category;

    return matchSearch && matchCategory;
  });

  // ✅ PAGINATION
  const indexOfLast = currentPage * eventsPerPage;
  const indexOfFirst = indexOfLast - eventsPerPage;
  const currentEvents = filteredEvents.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);

  return (
    <MainLayout logout={logout}>
      <h1>Events</h1>

      {/* ✅ SEARCH */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* ✅ FILTER */}
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setCurrentPage(1); // reset page
          }}
        >
          <option value="all">All</option>
          <option value="concert">Concert</option>
          <option value="auto">Auto</option>
          <option value="carnival">Carnival</option>
        </select>
      </div>

      {/* ✅ EVENT LIST */}
      <div className="event-list">
        {currentEvents.map((event) => (
          <div key={event.id} className="event-card">
            <img src={event.image} alt={event.title} />

            <span className={`event-badge ${event.category}`}>
              {event.category}
            </span>

            <h3>{event.title}</h3>

            <p>
              <strong>Venue:</strong> {event.venue}
            </p>
            <p>
              <strong>Date:</strong> {event.date}
            </p>
            <p>
              <strong>Price:</strong> {event.price}
            </p>
            <p>
              <strong>Seats:</strong> {event.seats}
            </p>

            <button
              className="event-btn"
              onClick={() => navigate(`/event/${event.id}`, { state: event })}
            >
              View More
            </button>

          </div>
        ))}
      </div>

      {/* ✅ PAGINATION */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? "active" : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </MainLayout>
  );
}
