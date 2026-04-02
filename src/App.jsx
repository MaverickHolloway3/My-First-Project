import React from "react";

function Icon({ children, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function PlayIcon() {
  return (
    <Icon size={18}>
      <path
        d="M10 8.5V15.5L16 12L10 8.5Z"
        fill="currentColor"
      />
      <path
        d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.7"
      />
    </Icon>
  );
}

function PauseIcon() {
  return (
    <Icon size={18}>
      <path d="M9 8H11.5V16H9V8Z" fill="currentColor" />
      <path d="M12.5 8H15V16H12.5V8Z" fill="currentColor" />
      <path
        d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.7"
      />
    </Icon>
  );
}

function SearchIcon() {
  return (
    <Icon size={18}>
      <path
        d="M10.5 18C14.6421 18 18 14.6421 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M16.5 16.5L21 21"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Icon>
  );
}

function LibraryIcon() {
  return (
    <Icon size={19}>
      <path
        d="M6 4H10.5C11.3284 4 12 4.67157 12 5.5V20"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M12 8H6C5.44772 8 5 8.44772 5 9V20C5 20.5523 5.44772 21 6 21H18C18.5523 21 19 20.5523 19 20V10C19 9.44772 18.5523 9 18 9H12"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </Icon>
  );
}

function HomeIcon() {
  return (
    <Icon size={19}>
      <path
        d="M4 10.5L12 4L20 10.5V20C20 20.5523 19.5523 21 19 21H5C4.44772 21 4 20.5523 4 20V10.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 21V14.5H14.5V21"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </Icon>
  );
}

function SearchNavIcon() {
  return (
    <Icon size={19}>
      <path
        d="M10 18C13.866 18 17 14.866 17 11C17 7.13401 13.866 4 10 4C6.13401 4 3 7.13401 3 11C3 14.866 6.13401 18 10 18Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M16 16L21 21"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </Icon>
  );
}

function PlusIcon() {
  return (
    <Icon size={18}>
      <path
        d="M12 5V19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M5 12H19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Icon>
  );
}

function GearIcon() {
  return (
    <Icon size={18}>
      <path
        d="M12 15.25C13.7949 15.25 15.25 13.7949 15.25 12C15.25 10.2051 13.7949 8.75 12 8.75C10.2051 8.75 8.75 10.2051 8.75 12C8.75 13.7949 10.2051 15.25 12 15.25Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M19.4 12C19.4 11.4 19.35 10.81 19.25 10.25L21 9L19 6L17.1 7.2C16.22 6.52 15.22 6.03 14.14 5.78L13.8 3.5H10.2L9.86 5.78C8.78 6.03 7.78 6.52 6.9 7.2L5 6L3 9L4.75 10.25C4.65 10.81 4.6 11.4 4.6 12C4.6 12.6 4.65 13.19 4.75 13.75L3 15L5 18L6.9 16.8C7.78 17.48 8.78 17.97 9.86 18.22L10.2 20.5H13.8L14.14 18.22C15.22 17.97 16.22 17.48 17.1 16.8L19 18L21 15L19.25 13.75C19.35 13.19 19.4 12.6 19.4 12Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.65"
      />
    </Icon>
  );
}

function PrevIcon() {
  return (
    <Icon size={18}>
      <path
        d="M9 8V16L17 12L9 8Z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M8 8V16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </Icon>
  );
}

function NextIcon() {
  return (
    <Icon size={18}>
      <path
        d="M15 8V16L7 12L15 8Z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M16 8V16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </Icon>
  );
}

function ShuffleIcon() {
  return (
    <Icon size={18}>
      <path
        d="M3 7H7L21 21"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M3 17H7L11 13"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M17 7H21"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M21 7V11"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </Icon>
  );
}

function RepeatIcon() {
  return (
    <Icon size={18}>
      <path
        d="M7 7H17V3L22 8L17 13V9H7C5.343 9 4 10.343 4 12V18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <path
        d="M7 17H17V21L22 16L17 11V15H7C5.343 15 4 13.657 4 12V6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </Icon>
  );
}

function VolumeIcon() {
  return (
    <Icon size={18}>
      <path
        d="M4 10V14H8L13 18V6L8 10H4Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M16 9C17.2 10.2 17.2 13.8 16 15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M18.5 7.5C20.8 9.8 20.8 14.2 18.5 16.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.6"
      />
    </Icon>
  );
}

function Section({ title, items }) {
  return (
    <section className="section-block">
      <div className="section-head">
        <h2 className="section-title">{title}</h2>
        <a className="section-link" href="#">
          Show all
        </a>
      </div>
      <div className="tile-grid">
        {items.map((it) => (
          <button
            key={it.title}
            type="button"
            className="tile"
            style={{
              "--g1": it.g1,
              "--g2": it.g2,
            }}
          >
            <div className="tile-cover">
              <span className="tile-play">
                <PlayIcon />
              </span>
            </div>
            <div className="tile-meta">
              <div className="tile-title">{it.title}</div>
              <div className="tile-sub">{it.subtitle}</div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function PlaylistCard({ title, subtitle, g1, g2, tracks }) {
  return (
    <div className="playlist-card">
      <div
        className="playlist-cover"
        style={{
          "--g1": g1,
          "--g2": g2,
        }}
      >
        <span className="playlist-badge">PLAYLIST</span>
      </div>

      <div className="playlist-head">
        <div>
          <h3 className="playlist-title">{title}</h3>
          <p className="playlist-sub">{subtitle}</p>
        </div>
        <a className="section-link" href="#">
          Show all
        </a>
      </div>

      <div className="playlist-list">
        {tracks.map((t, idx) => (
          <div className="playlist-row" key={t}>
            <div className="playlist-row-left">
              <span className="playlist-num">{String(idx + 1).padStart(2, "0")}</span>
              <span className="playlist-track">{t}</span>
            </div>
            <span className="playlist-row-play" aria-hidden="true">
              <PlayIcon />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const nowPlaying = {
    title: "City Lights",
    artist: "Chill Lounge",
    g1: "#1DB954",
    g2: "#22C55E",
  };

  const goodMorning = [
    { title: "Chill Hits", subtitle: "Easy listening", g1: "#1DB954", g2: "#5EEAD4" },
    { title: "Good Vibes", subtitle: "Daily mix", g1: "#3B82F6", g2: "#A78BFA" },
    { title: "Big on the Internet", subtitle: "Popular now", g1: "#F97316", g2: "#F43F5E" },
    { title: "All in Green", subtitle: "Focus flow", g1: "#22c55e", g2: "#14b8a6" },
    { title: "The Creator", subtitle: "For makers", g1: "#8B5CF6", g2: "#EC4899" },
    { title: "DJ Jams", subtitle: "Night mode", g1: "#06B6D4", g2: "#6366F1" },
  ];

  const jumpBackIn = [
    { title: "Sleepy Waves", subtitle: "Ambient", g1: "#0EA5E9", g2: "#22C55E" },
    { title: "Low Light", subtitle: "Downtempo", g1: "#A855F7", g2: "#F97316" },
    { title: "Warm Coffee", subtitle: "Morning set", g1: "#F59E0B", g2: "#EF4444" },
    { title: "Karma Club", subtitle: "Feel good", g1: "#10B981", g2: "#3B82F6" },
    { title: "Cozy Nights", subtitle: "Indie", g1: "#F43F5E", g2: "#6366F1" },
    { title: "Deep Focus", subtitle: "Concentration", g1: "#22C55E", g2: "#06B6D4" },
  ];

  const moreOfWhatYouLike = [
    { title: "Late Night Energy", subtitle: "Top tracks", g1: "#EC4899", g2: "#F97316" },
    { title: "Indie Radar", subtitle: "New picks", g1: "#A78BFA", g2: "#22C55E" },
    { title: "Your Favorite Sound", subtitle: "Curated", g1: "#60A5FA", g2: "#F43F5E" },
    { title: "Top Sessions", subtitle: "Up next", g1: "#34D399", g2: "#6366F1" },
    { title: "Happy Beats", subtitle: "Feel-good", g1: "#FBBF24", g2: "#22C55E" },
    { title: "Calm & Clear", subtitle: "Chill", g1: "#22C55E", g2: "#3B82F6" },
  ];

  return (
    <div className="spotify-shell">
      <div className="spotify-app">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <span className="brand-dot" />
              <span className="brand-dot" />
              <span className="brand-dot" />
            </div>
            <span className="brand-name">Spotify</span>
          </div>

          <nav className="nav">
            <a className="nav-item active" href="#">
              <HomeIcon />
              <span>Home</span>
            </a>
            <a className="nav-item" href="#">
              <SearchNavIcon />
              <span>Search</span>
            </a>
            <a className="nav-item" href="#">
              <LibraryIcon />
              <span>Your Library</span>
            </a>
          </nav>

          <div className="sidebar-section">
            <div className="sidebar-section-head">
              <h4>Playlists</h4>
              <button type="button" className="icon-btn" aria-label="Add">
                <PlusIcon />
              </button>
            </div>
            <div className="sidebar-links">
              <a href="#" className="sidebar-link">
                Liked Songs
              </a>
              <a href="#" className="sidebar-link">
                Focus Mix
              </a>
              <a href="#" className="sidebar-link">
                Workout Boost
              </a>
            </div>
          </div>

          <div className="sidebar-footer">
            <a href="#" className="sidebar-footer-link">
              Cookie Preferences
            </a>
            <a href="#" className="sidebar-footer-link">
              Privacy
            </a>
          </div>
        </aside>

        <main className="main">
          <header className="topbar">
            <div className="search">
              <span className="search-icon" aria-hidden="true">
                <SearchIcon />
              </span>
              <input
                className="search-input"
                placeholder="Search for artists, songs, playlists"
              />
            </div>
            <div className="topbar-actions">
              <button type="button" className="icon-btn" aria-label="Settings">
                <GearIcon />
              </button>
              <button type="button" className="profile" aria-label="Profile">
                <span className="profile-dot" />
              </button>
            </div>
          </header>

          <div className="main-scroll">
            <Section title="Good morning" items={goodMorning} />
            <Section title="Jump back in" items={jumpBackIn} />
            <Section title="More of what you like" items={moreOfWhatYouLike} />
          </div>
        </main>

        <aside className="rightbar">
          <PlaylistCard
            title="Chill Lounge"
            subtitle="Relaxing playlists"
            g1="#1DB954"
            g2="#22C55E"
            tracks={["Good Vibes", "City Lights", "Soft Focus", "After Hours"]}
          />
          <div className="rightbar-gap" />
          <PlaylistCard
            title="Wet Leg"
            subtitle="Indie favorites"
            g1="#EC4899"
            g2="#6366F1"
            tracks={["Fever Dream", "Sunday Driver", "Late Checkout", "Rainy Day"]}
          />
        </aside>
      </div>

      <footer className="player-bar" aria-label="Player controls">
        <div className="player-left">
          <div
            className="player-cover"
            style={{
              "--g1": nowPlaying.g1,
              "--g2": nowPlaying.g2,
            }}
          />
          <div className="player-meta">
            <div className="player-title">{nowPlaying.title}</div>
            <div className="player-artist">{nowPlaying.artist}</div>
          </div>
        </div>

        <div className="player-center">
          <div className="player-controls-row">
            <button type="button" className="player-mini-btn" aria-label="Shuffle">
              <ShuffleIcon />
            </button>
            <button type="button" className="player-mini-btn" aria-label="Previous">
              <PrevIcon />
            </button>

            <button type="button" className="player-play-btn" aria-label="Play or pause">
              <PauseIcon />
            </button>

            <button type="button" className="player-mini-btn" aria-label="Next">
              <NextIcon />
            </button>
            <button type="button" className="player-mini-btn" aria-label="Repeat">
              <RepeatIcon />
            </button>
          </div>

          <div className="player-progress">
            <span className="player-time">1:22</span>
            <div className="progress-bar" aria-hidden="true">
              <div className="progress-fill" />
            </div>
            <span className="player-time">3:45</span>
          </div>
        </div>

        <div className="player-right">
          <button type="button" className="player-mini-btn" aria-label="Volume">
            <VolumeIcon />
          </button>
          <div className="volume-bar" aria-hidden="true">
            <div className="volume-fill" />
          </div>
        </div>
      </footer>
    </div>
  );
}
