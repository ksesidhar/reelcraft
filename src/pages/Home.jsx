import { Link } from "react-router-dom";
import "./Home.css";

const FEATURED_CREATORS = [
  { id: 1, name: "Shashi", role: "Dancer & Video Creator", bio: "Professional dancer and video creator with 5 years experience" },
  { id: 2, name: "Jayaram", role: "Videographer", bio: "Creative videographer specializing in cinematic videos" },
  { id: 3, name: "Pavansai", role: "Photographer", bio: "Professional photographer and visual artist" }
];

export default function Home() {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Book Top Creators</h1>
          <p className="hero-subtitle">Connect with talented professionals in your area</p>
          <Link to="/creators" className="cta-button">Browse Creators</Link>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-container">
          <h2>Featured Creators</h2>
          <div className="card-container">
            {FEATURED_CREATORS.map((creator) => (
              <div key={creator.id} className="card">
                <div className="card-avatar"></div>
                <h3>{creator.name}</h3>
                <p className="card-role">{creator.role}</p>
                <p className="text-muted">{creator.bio}</p>
                <Link to={`/creator/${creator.id}`} className="card-link">View Profile</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}




