import "./CreatorCard.css";

export default function CreatorCard({ name, role, specialty }) {
  return (
    <div className="creator-card">
      <div className="creator-avatar"></div>
      <h3>{name}</h3>
      <p className="creator-role">{role}</p>
      {specialty && <p className="creator-specialty">{specialty}</p>}
    </div>
  );
}

