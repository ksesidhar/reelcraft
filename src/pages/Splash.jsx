import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Splash.css";

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const redirectTimer = setTimeout(() => {
      navigate("/home");
    }, 2500);

    return () => clearTimeout(redirectTimer);
  }, [navigate]);

  return (
    <div className="splash-container">
      <div className="splash-content">
        <h1 className="splash-title">Welcome to CraftStudio</h1>
        <p className="splash-subtitle">Connecting You with Top Creators</p>
        <div className="spinner"></div>
        <p className="splash-loading">Redirecting...</p>
      </div>
    </div>
  );
}



