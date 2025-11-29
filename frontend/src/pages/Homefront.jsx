import { motion } from "framer-motion";
import Header from "../components/Header";
import "./Homefront.css";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const trendingTickets = [
  {
    img: "/assets/photos/movies/chavva.jpeg",
    desc: "Chavva - Action Drama Movie",
  },
  {
    img: "/assets/photos/movies/pushpa.jpeg",
    desc: "Pushpa 2 - The Rule (Upcoming Blockbuster)",
  },
  {
    img: "/assets/photos/Sports/ind vs pak.jpeg",
    desc: "India vs Pakistan - Cricket Showdown",
  },
  {
    img: "/assets/photos/Concert/concert 1.webp",
    desc: "Live Music Concert - Top Artists Performing",
  },
  {
    img: "/assets/photos/flights/airbus.jpeg",
    desc: "Airbus A320 - Flight Ticket Deals",
  },
  {
    img: "/assets/photos/Train/Train 1.jpeg",
    desc: "Express Train - Fast and Comfortable Travel",
  },
];

const services = [
  "Online Booking",
  "Secure Payment",
  "24/7 Support",
  "Easy Cancellation",
  "Exclusive Discounts",
];

const recommendedTickets = [
  {
    img: "/assets/photos/movies/chavva.jpeg",
    desc: "Chavva - Must Watch Movie",
  },
  {
    img: "/assets/photos/movies/pushpa.jpeg",
    desc: "Pushpa 2 - Highly Anticipated Film",
  },
  {
    img: "/assets/photos/Sports/ind vs pak.jpeg",
    desc: "India vs Pakistan - A Rivalry to Witness",
  },
  {
    img: "/assets/photos/Concert/concert 1.webp",
    desc: "Concert - Experience the Best Live Music",
  },
  {
    img: "/assets/photos/flights/airbus.jpeg",
    desc: "Airbus Flight - Special Discounted Tickets",
  },
  {
    img: "/assets/photos/Train/Train 1.jpeg",
    desc: "High-Speed Train - Comfortable Journey",
  },
];

const eventDetails = [
  {
    img: "/assets/photos/movies/chavva.jpeg",
    desc: "Chavva - Exclusive Screening Event",
  },
  {
    img: "/assets/photos/movies/pushpa.jpeg",
    desc: "Pushpa 2 Premiere - Get Your Seats Now",
  },
  {
    img: "/assets/photos/Sports/ind vs pak.jpeg",
    desc: "India vs Pakistan - Live Cricket Event",
  },
  {
    img: "/assets/photos/Concert/concert 1.webp",
    desc: "Rock & Pop Night - Biggest Concert of the Year",
  },
  {
    img: "/assets/photos/flights/airbus.jpeg",
    desc: "Airbus Travel - Special Offers Available",
  },
  {
    img: "/assets/photos/Train/Train 1.jpeg",
    desc: "Luxury Train Experience - Book Your Journey",
  },
];

export default function Homefront() {
  return (
    <div>
      <Header />
      <motion.div
        className="front"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img
          src="/assets/photos/Concert/concert 1.webp"
          alt="Concert Banner"
          className="front-image"
        />
        <motion.div
          className="front-overlay"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
        >
          <h1>Discover Your Next Ticket Adventure</h1>
          <p>No fees, just exciting ticket options for you and your friends.</p>
          <motion.a href="/Home" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <button>Purchase Tickets</button>
          </motion.a>
          <motion.a href="/Sell" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <button className="sell-button">Sell Tickets</button>
          </motion.a>
        </motion.div>
      </motion.div>

      <div className="home-container">
        <h2 className="header2">Trending Tickets</h2>
        <div className="ticket-list">
          {trendingTickets.map((ticket, i) => (
            <div key={i} className="ticket-box">
              <img src={ticket.img} alt={ticket.desc} />
              <p>{ticket.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="header2">Services</h2>
        <ul className="services-list">
          {services.map((service, i) => (
            <li key={i}>{service}</li>
          ))}
        </ul>

        <h2 className="header2">Recommended Tickets</h2>
        <div className="ticket-list">
          {recommendedTickets.map((ticket, i) => (
            <div key={i} className="ticket-box">
              <img src={ticket.img} alt={ticket.desc} />
              <p>{ticket.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="header2">Event Details</h2>
        <div className="ticket-list">
          {eventDetails.map((event, i) => (
            <div key={i} className="ticket-box">
              <img src={event.img} alt={event.desc} />
              <p>{event.desc}</p>
            </div>
          ))}
        </div>

        <footer className="footer">
          <div className="social-media">
            <p>Follow us:</p>
            <a href="#" className="social-icon">
              <FaFacebook size={24} color="#1877F2" />
            </a>
            <a href="#" className="social-icon">
              <FaTwitter size={24} color="#1DA1F2" />
            </a>
            <a
              href="https://www.instagram.com/pratikshakulkarniii?igsh=MTh1YjB4ZmlveW9kcg=="
              className="social-icon"
            >
              <FaInstagram size={24} color="#E4405F" />
            </a>
          </div>
          <div className="contact">
            <p>Address: ICEM Pune</p>
            <p>Contact: +91 8767623639</p>
          </div>
        </footer>
      </div>
    </div>
  );
}