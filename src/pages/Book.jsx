import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Book.css";

const CREATORS = {
  1: { name: "Shashi", role: "Dancer & Video Creator" },
  2: { name: "Jayaram", role: "Videographer" },
  3: { name: "Pavansai", role: "Photographer" }
};

export default function Book() {
  const { id } = useParams();
  const navigate = useNavigate();
  const creator = CREATORS[id];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    duration: "1",
    notes: ""
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, creatorId: id })
      });

      if (response.ok) {
        setMessage("Booking submitted successfully!");
        setTimeout(() => navigate("/home"), 2000);
      } else {
        setMessage("Booking failed. Please try again.");
      }
    } catch (error) {
      setMessage("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!creator) {
    return (
      <div className="book-container">
        <p>Creator not found.</p>
      </div>
    );
  }

  return (
    <div className="book-container">
      <div className="section-container">
        <h1>Book {creator.name}</h1>
        <p className="subtitle">Professional {creator.role}</p>

        <div className="booking-form">
          {message && <div className="booking-message">{message}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Preferred Date</label>
                <input
                  id="date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="time">Time</label>
                <input
                  id="time"
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="duration">Duration (hours)</label>
              <select
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                required
              >
                <option value="1">1 hour</option>
                <option value="2">2 hours</option>
                <option value="4">4 hours</option>
                <option value="8">8 hours (Full day)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="notes">Additional Notes</label>
              <textarea
                id="notes"
                name="notes"
                placeholder="Tell us more about your project..."
                value={formData.notes}
                onChange={handleChange}
                rows="4"
              />
            </div>

            <button type="submit" disabled={loading} className="submit-button">
              {loading ? "Processing..." : "Confirm Booking"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}


