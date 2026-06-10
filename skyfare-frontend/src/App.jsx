import { useState } from "react";
import API from "./services/api";
import {
  FaPlaneDeparture,
  FaPlaneArrival,
  FaCalendarAlt,
  FaSearch,
  FaClock,
  FaChair,
  FaRupeeSign,
  FaShieldAlt,
  FaGlobeAsia,
  FaStar,
  FaRoute,
} from "react-icons/fa";
import "./App.css";

function App() {
  const [source, setSource] = useState("BLR");
  const [destination, setDestination] = useState("DEL");
  const [journeyDate, setJourneyDate] = useState("2026-06-20");
  const [flights, setFlights] = useState([]);
  const [allFlights, setAllFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [sortType, setSortType] = useState("default");
  const [stopFilter, setStopFilter] = useState("all");

  const airportNames = {
    BLR: "Bangalore",
    DEL: "Delhi",
    BOM: "Mumbai",
    JAI: "Jaipur",
    AMD: "Ahmedabad",
    CCU: "Kolkata",
    MAA: "Chennai",
    HYD: "Hyderabad",
    GOI: "Goa",
    ATQ: "Amritsar",
    COK: "Kochi",
    LKO: "Lucknow",
    IDR: "Indore",
    BBI: "Bhubaneswar",
    GAU: "Guwahati",
    PNQ: "Pune",
  };

  const routes = [
    { from: "BLR", to: "DEL", date: "2026-06-20" },
    { from: "JAI", to: "BLR", date: "2026-06-24" },
    { from: "AMD", to: "CCU", date: "2026-06-26" },
    { from: "MAA", to: "HYD", date: "2026-06-28" },
    { from: "COK", to: "DEL", date: "2026-07-03" },
    { from: "GAU", to: "DEL", date: "2026-07-09" },
  ];

  const formatTime = (time) => {
    if (!time) return "";

    const [hour, minute] = time.split(":");
    const date = new Date();

    date.setHours(Number(hour));
    date.setMinutes(Number(minute));

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const searchFlights = async () => {
    if (!source || !destination || !journeyDate) {
      alert("Please select source, destination and journey date");
      return;
    }

    try {
      setLoading(true);
      setSearched(true);

      const response = await API.get(
        `/flights/search?source=${source}&destination=${destination}&journeyDate=${journeyDate}`
      );

      setFlights(response.data);
      setAllFlights(response.data);
      setSortType("default");
      setStopFilter("all");
    } catch (error) {
      console.error(error);
      alert("Backend API error. Please check Spring Boot server.");
    } finally {
      setLoading(false);
    }
  };

  const applySort = (type) => {
    setSortType(type);
    let sortedFlights = [...flights];

    if (type === "priceLow") {
      sortedFlights.sort((a, b) => a.price - b.price);
    }

    if (type === "priceHigh") {
      sortedFlights.sort((a, b) => b.price - a.price);
    }

    if (type === "departure") {
      sortedFlights.sort((a, b) =>
        a.departureTime.localeCompare(b.departureTime)
      );
    }

    setFlights(sortedFlights);
  };

  const applyStopFilter = (type) => {
    setStopFilter(type);

    if (type === "all") {
      setFlights(allFlights);
    }

    if (type === "nonstop") {
      setFlights(allFlights.filter((flight) => flight.stops === 0));
    }

    if (type === "oneStop") {
      setFlights(allFlights.filter((flight) => flight.stops === 1));
    }
  };

  const quickSearch = (route) => {
    setSource(route.from);
    setDestination(route.to);
    setJourneyDate(route.date);

    setTimeout(() => {
      document.getElementById("searchButton")?.click();
    }, 100);
  };

  return (
    <div className="app">
      <div className="skyAnimation">
        <img className="realPlane planeOne" src="/plane.png" alt="Flying plane" />
        <div className="trail trailOne"></div>
      </div>

      <nav className="navbar">
        <div className="logoBox">
          <div className="logoIcon">
            <FaPlaneDeparture />
          </div>
          <div>
            <h2>SkyFare</h2>
            <span>Smart Flight Search</span>
          </div>
        </div>

        <div className="navLinks">
          <a href="#search">Search</a>
          <a href="#routes">Routes</a>
          <a href="#results">Flights</a>
        </div>

        <div className="creatorBadge">
          <img src="/pavan.jpg" alt="Pavan Sukhwal" />
          <div>
            <strong>Pavan Sukhwal</strong>
            <span>Java Full Stack Developer</span>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="heroContent">
          <div className="badge">
            <FaStar /> Resume Level Full Stack Project
          </div>

          <h1>
            Discover Smarter
            <span> Airline Deals</span>
          </h1>

          <div className="heroFeatureStrip">
            <div>
              <span>01</span>
              <strong>Live Flight Search</strong>
            </div>

            <div>
              <span>02</span>
              <strong>Fare Comparison</strong>
            </div>

            <div>
              <span>03</span>
              <strong>Seat Availability</strong>
            </div>
          </div>

          <div className="heroStats">
            <div>
              <strong>40+</strong>
              <span>Flight Records</span>
            </div>
            <div>
              <strong>15+</strong>
              <span>Indian Cities</span>
            </div>
            <div>
              <strong>Live</strong>
              <span>Spring Boot API</span>
            </div>
          </div>
        </div>

        <div className="heroCard">
          <div className="premiumCardHeader">
            <span>AI Powered</span>
            <h3>Flight Intelligence</h3>
            <p>Compare fares, timings, availability and route details.</p>
          </div>

          <div className="miniInfo">
            <div>
              <FaShieldAlt />
              <span>Secure API Architecture</span>
            </div>
            <div>
              <FaGlobeAsia />
              <span>India State-to-State Routes</span>
            </div>
            <div>
              <FaRoute />
              <span>Smart Search & Filters</span>
            </div>
          </div>

          <div className="developerCard">
            <img src="/pavan.jpg" alt="Pavan Sukhwal" />
            <div>
              <h4>Developed by Pavan Sukhwal</h4>
              <p>BCA Graduate | Java Full Stack Developer</p>
            </div>
          </div>
        </div>
      </section>

      <section className="searchSection" id="search">
        <div className="searchCard">
          <div className="searchHeader">
            <h2>Find Your Flight</h2>
            <p>Search available flights by route and journey date</p>
          </div>

          <div className="searchGrid">
            <div className="inputGroup">
              <label>
                <FaPlaneDeparture /> From
              </label>
              <select value={source} onChange={(e) => setSource(e.target.value)}>
                {Object.keys(airportNames).map((code) => (
                  <option key={code} value={code}>
                    {airportNames[code]} ({code})
                  </option>
                ))}
              </select>
            </div>

            <div className="swapBox">⇄</div>

            <div className="inputGroup">
              <label>
                <FaPlaneArrival /> To
              </label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              >
                {Object.keys(airportNames).map((code) => (
                  <option key={code} value={code}>
                    {airportNames[code]} ({code})
                  </option>
                ))}
              </select>
            </div>

            <div className="inputGroup">
              <label>
                <FaCalendarAlt /> Journey Date
              </label>
              <input
                type="date"
                value={journeyDate}
                onChange={(e) => setJourneyDate(e.target.value)}
              />
            </div>

            <button
              id="searchButton"
              className="searchBtn"
              onClick={searchFlights}
            >
              <FaSearch /> Search Flights
            </button>
          </div>
        </div>
      </section>

      <section className="routesSection" id="routes">
        <div className="sectionTitle">
          <h2>Popular Demo Routes</h2>
          <p>Click any route to quickly test your backend API</p>
        </div>

        <div className="routeGrid">
          {routes.map((route, index) => (
            <div
              className="routeCard"
              key={index}
              onClick={() => quickSearch(route)}
            >
              <div>
                <strong>
                  {route.from} → {route.to}
                </strong>
                <span>
                  {airportNames[route.from]} to {airportNames[route.to]}
                </span>
              </div>
              <p>{route.date}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="resultsSection" id="results">
        <div className="resultsTop">
          <div>
            <h2>Available Flights</h2>
            <p>
              {searched
                ? `${flights.length} flight(s) found for ${source} to ${destination}`
                : "Search flights to view results"}
            </p>
          </div>

          {searched && allFlights.length > 0 && (
            <div className="filters">
              <select
                value={sortType}
                onChange={(e) => applySort(e.target.value)}
              >
                <option value="default">Sort By</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="departure">Departure Time</option>
              </select>

              <select
                value={stopFilter}
                onChange={(e) => applyStopFilter(e.target.value)}
              >
                <option value="all">All Flights</option>
                <option value="nonstop">Non-stop</option>
                <option value="oneStop">1 Stop</option>
              </select>
            </div>
          )}
        </div>

        {loading && (
          <div className="loaderBox">
            <div className="loader"></div>
            <p>Searching best flights...</p>
          </div>
        )}

        {!loading && searched && flights.length === 0 && (
          <div className="emptyBox">
            <h3>No flights found</h3>
            <p>Try another route/date from popular demo routes.</p>
          </div>
        )}

        <div className="flightList">
          {!loading &&
            flights.map((flight) => (
              <div className="flightCard" key={flight.id}>
                <div className="flightLeft">
                  <div className="airlineLogo">
                    {flight.airlineName?.charAt(0)}
                  </div>

                  <div>
                    <h3>{flight.airlineName}</h3>
                    <p>{flight.flightNumber}</p>
                    <span className="tag">
                      {flight.stops === 0
                        ? "Non-stop"
                        : `${flight.stops} Stop`}
                    </span>
                  </div>
                </div>

                <div className="flightMiddle">
                  <div className="timeBlock">
                    <h2>{formatTime(flight.departureTime)}</h2>
                    <p>
                      {airportNames[flight.source]} ({flight.source})
                    </p>
                  </div>

                  <div className="durationLine">
                    <span>
                      <FaClock /> {flight.duration}
                    </span>
                    <div className="line">
                      <div className="planeDot">
                        <FaPlaneDeparture />
                      </div>
                    </div>
                  </div>

                  <div className="timeBlock">
                    <h2>{formatTime(flight.arrivalTime)}</h2>
                    <p>
                      {airportNames[flight.destination]} ({flight.destination})
                    </p>
                  </div>
                </div>

                <div className="flightRight">
                  <div className="seatInfo">
                    <FaChair /> {flight.availableSeats} seats
                  </div>

                  <h2>
                    <FaRupeeSign />
                    {Number(flight.price).toLocaleString("en-IN")}
                  </h2>

                  <button>Book Now</button>
                </div>
              </div>
            ))}
        </div>
      </section>

      <footer className="footer">
        <p>
          © 2026 SkyFare — Designed & Developed by
          <strong> Pavan Sukhwal</strong>
        </p>
        <span>Java Spring Boot • React • MySQL • REST API</span>
      </footer>
    </div>
  );
}

export default App;