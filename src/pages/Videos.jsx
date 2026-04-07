import "./Videos.css";

const SAMPLE_VIDEOS = [
  { id: 1, title: "Shashi - Dance & Video Showcase 2024", thumbnail: "📹", views: 2500, duration: "3:45" },
  { id: 2, title: "Jayaram - Cinematic Video Session", thumbnail: "📹", views: 1800, duration: "5:30" },
  { id: 3, title: "Pavansai - Photography Session", thumbnail: "📹", views: 4200, duration: "4:15" },
  { id: 4, title: "Behind the Scenes", thumbnail: "📹", views: 1200, duration: "2:20" }
];

export default function Videos() {
  return (
    <div className="videos-container">
      <section className="videos-header">
        <h1>Featured Videos</h1>
        <p className="header-subtitle">Watch our creators in action</p>
      </section>

      <section className="section-container">
        <div className="videos-grid">
          {SAMPLE_VIDEOS.map((video) => (
            <div key={video.id} className="video-card">
              <div className="video-thumbnail">{video.thumbnail}</div>
              <div className="video-info">
                <h3>{video.title}</h3>
                <div className="video-meta">
                  <span>{video.duration}</span>
                  <span>👁️ {video.views.toLocaleString()} views</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

