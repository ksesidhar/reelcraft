import { useParams, Link } from "react-router-dom";
import "./CreatorDetail.css";

const CREATORS_DATABASE = [
  {
    id: 1,
    name: "Shashi",
    role: "Dancer & Video Creator",
    specialty: "Dance & Video Production",
    description: "Professional dancer and video creator with expertise in choreography and visual storytelling.",
    rating: 4.8,
    hourlyRate: 150,
    bio: "Creating engaging dance content and videos for brands and creators."
  },
  {
    id: 2,
    name: "Jayaram",
    role: "Videographer",
    specialty: "Videography & Filmmaking",
    description: "Creative videographer specializing in cinematic videos and professional film production.",
    rating: 4.9,
    hourlyRate: 120,
    bio: "Bringing your vision to life through high-quality videography and creative storytelling."
  },
  {
    id: 3,
    name: "Pavansai",
    role: "Photographer",
    specialty: "Photography & Visual Art",
    description: "Professional photographer with expertise in portrait, commercial, and artistic photography.",
    rating: 4.7,
    hourlyRate: 100,
    bio: "Capturing beautiful moments and creating stunning visual art for clients."
  }
];

export default function CreatorDetail() {
  const { id } = useParams();
  const creator = CREATORS_DATABASE.find((c) => c.id === parseInt(id));

  if (!creator) {
    return (
      <div className="detail-container">
        <div className="error-state">
          <h2>Creator not found</h2>
          <Link to="/creators" className="back-link">Back to Creators</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <div className="section-container">
        <Link to="/creators" className="back-link">← Back to Creators</Link>
        
        <div className="detail-wrapper">
          <div className="detail-header">
            <div className="avatar-large"></div>
            <div className="header-info">
              <h1>{creator.name}</h1>
              <p className="role-badge">{creator.role}</p>
              <p className="specialty">{creator.specialty}</p>
              <div className="rating">
                <span className="stars">★★★★★</span>
                <span className="rating-score">{creator.rating} ({Math.floor(Math.random() * 50) + 20} reviews)</span>
              </div>
            </div>
          </div>

          <div className="detail-content">
            <div className="detail-section">
              <h2>About</h2>
              <p>{creator.description}</p>
              <p className="bio">{creator.bio}</p>
            </div>

            <div className="detail-section">
              <h2>Rates</h2>
              <p className="rate-display">${creator.hourlyRate}<span className="rate-unit">/hour</span></p>
            </div>

            <div className="detail-section">
              <h2>Book Now</h2>
              <Link to={`/book/${creator.id}`} className="book-button">Book {creator.name}</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

