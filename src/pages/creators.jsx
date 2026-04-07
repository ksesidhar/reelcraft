import { Link } from "react-router-dom";
import "./Creators.css";

const CREATORS_LIST = [
  { id: 1, name: "Shashi", role: "Dancer & Video Creator", specialty: "Dance & Video Production" },
  { id: 2, name: "Jayaram", role: "Videographer", specialty: "Videography & Filmmaking" },
  { id: 3, name: "Pavansai", role: "Photographer", specialty: "Photography & Visual Art" },
  { id: 4, name: "David", role: "Videographer", specialty: "Corporate & Weddings" },
  { id: 5, name: "Emma", role: "Makeup Artist", specialty: "Bridal & Events" },
  { id: 6, name: "Frank", role: "Director", specialty: "Film & Production" }
];

export default function Creators() {
  return (
    <div className="creators-container">
      <section className="creators-header">
        <h1>All Creators</h1>
        <p className="header-subtitle">Browse and book talented professionals</p>
      </section>

      <section className="section-container">
        <div className="card-container">
          {CREATORS_LIST.map((creator) => (
            <Link key={creator.id} to={`/creator/${creator.id}`} className="creator-card-link">
              <div className="card">
                <div className="card-avatar"></div>
                <h3>{creator.name}</h3>
                <p className="card-role">{creator.role}</p>
                <p className="text-muted">{creator.specialty}</p>
                <button className="view-button">View Profile</button>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

