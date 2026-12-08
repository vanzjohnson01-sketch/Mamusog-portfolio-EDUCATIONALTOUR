import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import L from "leaflet";
import { tour } from "../server/data.js";

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 36 36" fill="none">
        <path d="M18 4 31 11.5v13L18 32 5 24.5v-13L18 4Z" />
        <path d="m11 21 5-8 9 10M13 25h11" />
        <circle cx="22.5" cy="12.5" r="2" />
      </svg>
    </span>
  );
}

function Sidebar({ tour, activeDay, currentPage, collapsed, onToggle }) {
  return (
    <aside className={`sidebar${collapsed ? " sidebar-collapsed" : ""}`}>
      <div className="sidebar-header">
        <Link to="/" className="brand" aria-label="Vintro home">
          <BrandMark />
          <span>Arcay<span className="brand-period">.</span></span>
        </Link>
        <button
          type="button"
          className="sidebar-toggle"
          aria-label={collapsed ? "Show sidebar" : "Hide sidebar"}
          aria-expanded={!collapsed}
          onClick={onToggle}
        >
          <span aria-hidden="true">{collapsed ? "›" : "‹"}</span>
        </button>
      </div>

      <div className="sidebar-label">MY PORTFOLIO</div>
      <Link to="/" className={`tour-card ${activeDay || currentPage ? "" : "tour-card-active"}`}>
        <span className="tour-card-kicker">LEARNING JOURNEY</span>
        <span className="tour-card-title">{tour.title}</span>
        <span className="tour-card-meta">{tour.location}</span>
      </Link>

      <div className="sidebar-label itinerary-label">TOUR DAYS <span>03 DAYS</span></div>
      <nav className="day-nav" aria-label="Tour days">
        {tour.days.map((day) => (
          <NavLink
            key={day.number}
            to={`/day/${day.number}`}
            className={({ isActive }) => `day-nav-link${isActive ? " active" : ""}`}
          >
            <span className="day-nav-number">{String(day.number).padStart(2, "0")}</span>
            <span className="day-nav-text">
              <span>Day {day.number}</span>
              <small>{day.date}</small>
            </span>
            <span className="day-nav-dot" />
          </NavLink>
        ))}
        <NavLink
          to="/conclusion"
          className={({ isActive }) => `day-nav-link${isActive ? " active" : ""}`}
        >
          <span className="day-nav-number">C</span>
          <span className="day-nav-text">
            <span>Conclusion</span>
            <small>Final reflection</small>
          </span>
          <span className="day-nav-dot" />
        </NavLink>
      </nav>

      <div className="sidebar-footer">ARCAY PORTFOLIO <span>© {new Date().getFullYear()}</span></div>
    </aside>
  );
}

function Topbar({ currentDay, currentPage, isDark, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        <Link to="/">Portfolio</Link>
        <span>/</span>
        <span>{currentDay ? `Day ${currentDay.number}` : currentPage ?? "Overview"}</span>
      </div>
      <button
        type="button"
        className="theme-toggle"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={isDark}
        title={isDark ? "Light mode" : "Dark mode"}
        onClick={onToggleTheme}
      >
        {isDark ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z" />
          </svg>
        )}
      </button>
    </header>
  );
}

function PageFrame({ tour, currentDay, currentPage, children, sidebarCollapsed, onSidebarToggle, isDark, onToggleTheme }) {
  return (
    <div className={`app-shell${sidebarCollapsed ? " sidebar-collapsed" : ""}`}>
      <Sidebar
        tour={tour}
        activeDay={currentDay}
        currentPage={currentPage}
        collapsed={sidebarCollapsed}
        onToggle={onSidebarToggle}
      />
      <main className="main-panel">
        <Topbar
          currentDay={currentDay}
          currentPage={currentPage}
          isDark={isDark}
          onToggleTheme={onToggleTheme}
        />
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}

function Eyebrow({ children }) {
  return <div className="eyebrow"><span />{children}</div>;
}

function Overview({ tour, sidebarCollapsed, onSidebarToggle, isDark, onToggleTheme }) {
  return (
    <PageFrame
      tour={tour}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={onSidebarToggle}
      isDark={isDark}
      onToggleTheme={onToggleTheme}
    >
      <section className="overview-intro">
        <div>
          <Eyebrow>THE FIELD JOURNAL <span className="eyebrow-separator">/</span> NOVEMBER EDITION</Eyebrow>
          <h1>A little more curious.<br /><span>A lot more connected.</span></h1>
          <p className="intro-copy">
            Being taken away from my comfort zone in Davao towards Cebu with
            regards to its thriving technological atmosphere has really made me
            realize what it takes to be involved in information technology.
            This is my very own compilation based on my experiences within our
            trip for the Educational Tour of BSIT students from Holy Cross of
            Davao College (HCDC) managed by WATT – World of Adventures Travel
            and Tours. Apart from the travel details set forth within the
            itinerary itself, this will serve as my journal reflecting on how
            seeing these real-world systems will affect my career choice within
            Information Technology.
          </p>
          <Link className="primary-button" to="/day/1">
            Explore the journey <ArrowIcon />
          </Link>
        </div>
        <div className="intro-stamp" aria-label="Three days of discovery">
          <span className="stamp-top">THREE DAYS</span>
          <span className="stamp-number">03</span>
          <span className="stamp-bottom">OF DISCOVERY</span>
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" /><circle cx="60" cy="60" r="46" /></svg>
        </div>
      </section>

      <CebuStopsMap days={tour.days} />

      <section className="overview-bottom">
        <div className="overview-bottom-heading">
          <div><Eyebrow>YOUR THREE-DAY PLAN</Eyebrow><h2>Tour at a glance</h2></div>
          <span className="section-index">01 — 03</span>
        </div>
        <div className="day-preview-grid">
          {tour.days.map((day) => (
            <Link to={`/day/${day.number}#visit-${day.visits[0].id}`} className="day-preview" key={day.number}>
              <div className="preview-top"><span>DAY {String(day.number).padStart(2, "0")}</span><ArrowIcon diagonal /></div>
              <span className="preview-theme">{day.theme}</span>
              <h3>{day.title}</h3>
              <p className="preview-description">{day.description}</p>
              <span className="preview-stops-label">{day.visits.length} STOPS</span>
              <ul className="preview-stops">
                {day.visits.map((visit) => <li key={visit.id}>{visit.name}</li>)}
              </ul>
              <div className="preview-bottom"><span>View day & map</span><span className="preview-line" /></div>
            </Link>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

function CebuStopsMap({ days, currentDayNumber }) {
  const mapElementRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!mapElementRef.current) return undefined;

    const map = L.map(mapElementRef.current, {
      scrollWheelZoom: false,
    });

    const streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    });
    const satelliteLayer = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community",
        maxZoom: 19,
      },
    );
    L.control.layers(
      { "Street map": streetLayer, Satellite: satelliteLayer },
      undefined,
      { position: "topright", collapsed: false },
    ).addTo(map);
    streetLayer.addTo(map);

    const bounds = L.latLngBounds([]);
    days.forEach((day) => {
      day.visits.forEach((visit, visitIndex) => {
        const { lat, lon } = visit.coordinates;
        const icon = L.divIcon({
          className: "stop-map-pin-wrap",
          html: `<span class="stop-map-pin stop-map-pin--day-${day.number}"><span>${visitIndex + 1}</span></span>`,
          iconSize: [34, 42],
          iconAnchor: [17, 38],
        });
        const marker = L.marker([lat, lon], {
          icon,
          title: `${visit.name} — Day ${day.number}`,
          keyboard: true,
        }).addTo(map);

        marker.bindTooltip(visit.name, { direction: "top", offset: [0, -30] });
        marker.on("click", () => {
          if (currentDayNumber === day.number) {
            document.getElementById(`visit-${visit.id}`)?.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
            return;
          }
          navigate(`/day/${day.number}#visit-${visit.id}`);
        });
        bounds.extend([lat, lon]);
      });
    });

    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [30, 30], maxZoom: 12 });
    }

    return () => map.remove();
  }, [currentDayNumber, days, navigate]);

  return (
    <section className="cebu-map-section" aria-label="Map of tour stops">
      <div className="cebu-map-heading">
        <div>
          <Eyebrow>{currentDayNumber ? `DAY ${String(currentDayNumber).padStart(2, "0")} MAP` : "ALL THREE DAYS"}</Eyebrow>
          <h2>{currentDayNumber ? days[0].title : "Cebu City tour map"}</h2>
        </div>
        <div className="map-legend">
          {currentDayNumber ? (
            <span className="map-legend-item">
              <i className={`map-legend-dot map-legend-dot--day-${currentDayNumber}`} />
              {days[0].visits.length} STOPS
            </span>
          ) : days.map((day) => (
            <span className="map-legend-item" key={day.number}>
              <i className={`map-legend-dot map-legend-dot--day-${day.number}`} />
              <span><strong>Day {day.number}</strong> · {day.date}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="cebu-map" ref={mapElementRef} />
      <p className="map-note">
        {currentDayNumber
          ? "Select a numbered pin to jump to its stop below. Pins use the coordinates provided for this day."
          : "Select a numbered pin to open that day's page and jump to the matching stop. Pin colors show which day each stop belongs to."}
      </p>
    </section>
  );
}

function Conclusion({ tour, sidebarCollapsed, onSidebarToggle, isDark, onToggleTheme }) {
  return (
    <PageFrame
      tour={tour}
      currentPage="Conclusion"
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={onSidebarToggle}
      isDark={isDark}
      onToggleTheme={onToggleTheme}
    >
      <section className="conclusion-page">
        <Eyebrow>THE FIELD JOURNAL <span className="eyebrow-separator">/</span> FINAL REFLECTION</Eyebrow>
        <h1>Looking ahead.</h1>
        <div className="conclusion-card">
          <span className="conclusion-mark" aria-hidden="true">“</span>
          <p>
            Looking back, this Cebu educational tour was more than just a
            requirement to check off, it gave me a clearer picture of the
            standards, workflows, and problem solving mindset expected in the
            IT industry. Returning to Davao and back to my coursework at Holy
            Cross of Davao College, I’m carrying these insights straight into
            my own development projects and future career goals. I’m grateful
            to HCDC, my batchmates, and World of Adventures Travel and Tours
            (WATT) for making this milestone possible.
          </p>
          <span className="conclusion-credit">- Lanuel Arcay 3rd Year IT Student</span>
        </div>
        <section className="certificate-section" aria-labelledby="certificate-heading">
          <div className="certificate-heading">
            <Eyebrow>EDUCATIONAL TOUR <span className="eyebrow-separator">/</span> ACHIEVEMENT</Eyebrow>
            <h2 id="certificate-heading">My certificate</h2>
          </div>
          <div className="certificate-placeholder" role="img" aria-label="Certificate picture placeholder">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <rect x="7" y="5" width="34" height="38" rx="3" />
              <path d="M15 14h18M15 20h18M15 26h12M15 34h8" />
              <circle cx="34" cy="35" r="7" />
              <path d="m30.5 35 2.5 2.5 4.5-5" />
            </svg>
            <span>CERTIFICATE PLACEHOLDER</span>
            <small>Add your certificate picture here</small>
          </div>
        </section>
        <nav className="day-pagination conclusion-pagination" aria-label="Conclusion navigation">
          <Link to={`/day/${tour.days[tour.days.length - 1].number}`} className="pagination-link previous">
            <span>← PREVIOUS</span>
            <strong>Day {tour.days[tour.days.length - 1].number} · {tour.days[tour.days.length - 1].theme}</strong>
          </Link>
          <Link to="/" className="pagination-link next">
            <span>BACK TO THE BEGINNING →</span>
            <strong>Portfolio overview</strong>
          </Link>
        </nav>
      </section>
    </PageFrame>
  );
}

function DayPage({ tour, sidebarCollapsed, onSidebarToggle, isDark, onToggleTheme }) {
  const { dayNumber } = useParams();
  const day = tour.days.find((item) => item.number === Number(dayNumber));
  const [zoomedPhoto, setZoomedPhoto] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!zoomedPhoto) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setZoomedPhoto(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [zoomedPhoto]);

  useEffect(() => {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    if (!targetId) return undefined;

    const timeoutId = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 100);
    return () => window.clearTimeout(timeoutId);
  }, [day?.number]);

  if (!day) {
    return (
      <PageFrame
        tour={tour}
        sidebarCollapsed={sidebarCollapsed}
        onSidebarToggle={onSidebarToggle}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      >
        <section className="not-found">
          <Eyebrow>WRONG TURN?</Eyebrow>
          <h1>This day isn't on our map.</h1>
          <Link className="primary-button" to="/">Back to the overview <ArrowIcon /></Link>
        </section>
      </PageFrame>
    );
  }

  const nextDay = tour.days.find((item) => item.number === day.number + 1);
  const previousDay = tour.days.find((item) => item.number === day.number - 1);

  return (
    <PageFrame
      tour={tour}
      currentDay={day}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={onSidebarToggle}
      isDark={isDark}
      onToggleTheme={onToggleTheme}
    >
      <section className="day-heading">
        <Eyebrow>DAY {String(day.number).padStart(2, "0")} <span className="eyebrow-separator">/</span> {day.theme.toUpperCase()}</Eyebrow>
        <div className="day-title-row">
          <div><h1>{day.title}</h1><p>{day.description}</p></div>
          <span className="day-big-number">{String(day.number).padStart(2, "0")}<i>/03</i></span>
        </div>
      </section>

      <CebuStopsMap days={[day]} currentDayNumber={day.number} />

      <section className="visit-gallery" aria-label="Places we've visited">
        <div className="section-heading gallery-heading">
          <div><Eyebrow>THE TOUR STOPS</Eyebrow><h2>Places we've visited</h2></div>
          <span className="stop-count">{String(day.visits.length).padStart(2, "0")} STOPS</span>
        </div>
        <p className="gallery-note">Explore each stop and add your visit photos.</p>
        <div className="visit-gallery-grid">
          {day.visits.map((visit, visitIndex) => (
            <article className="visit-gallery-card" id={`visit-${visit.id}`} key={visit.id}>
              <div className="visit-card-heading">
                <span className="visit-category">{visit.category} <span>·</span> STOP {String(visitIndex + 1).padStart(2, "0")}</span>
                <h3>
                  <a
                    className="visit-company-link"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${visit.name} ${visit.address}`)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {visit.name}<ArrowIcon diagonal />
                  </a>
                </h3>
                <p>{visit.address}</p>
                <p className="visit-description">{visit.description}</p>
              </div>
              {visit.photos?.length > 0 && (
                <div className={`photo-slots${visit.photos.length === 1 ? " single-photo" : ""}`}>
                {visit.photos.map((photo, photoIndex) => (
                  <button
                    type="button"
                    className="photo-slot photo-slot-image"
                    aria-label={`Enlarge photo ${photoIndex + 1} for ${visit.name}`}
                    onClick={() => setZoomedPhoto({
                      company: visit.name,
                      number: photoIndex + 1,
                      src: photo,
                    })}
                    key={`${visit.name}-${photoIndex}`}
                  >
                    <img
                      src={photo}
                      alt={`${visit.name} visit photo ${photoIndex + 1}`}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
              )}
              {visit.videos?.length > 0 && (
                <section className="video-gallery" aria-label={`Videos for ${visit.name}`}>
                  {visit.videos.map((video, videoIndex) => (
                    <article className="video-card" key={video.src}>
                      <video controls preload="metadata" aria-label={`${video.title} video`}>
                        <source src={video.src} type="video/mp4" />
                        Your browser does not support video playback.
                      </video>
                      <div className="video-card-caption">
                        <span className="video-card-kicker">VIDEO {String(videoIndex + 1).padStart(2, "0")}</span>
                        <h4>{video.title}</h4>
                      </div>
                    </article>
                  ))}
                </section>
              )}
              <section className="street-view-section" aria-label={`Street View for ${visit.name}`}>
                <div className="street-view-heading">
                  <div>
                    <span className="street-view-kicker">EXPLORE THE AREA</span>
                    <h4>Street View</h4>
                  </div>
                  <a
                    href={`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${visit.coordinates.lat},${visit.coordinates.lon}`}
                    target="_blank"
                    rel="noreferrer"
                    className="street-view-link"
                  >
                    Open in Google Maps <ArrowIcon diagonal />
                  </a>
                </div>
                <iframe
                  className="street-view-frame"
                  title={`Google Street View near ${visit.name}`}
                  src={`https://maps.google.com/maps?layer=c&cbll=${visit.coordinates.lat},${visit.coordinates.lon}&cbp=11,0,0,0,0&output=svembed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </section>
            </article>
          ))}
        </div>
      </section>

      {zoomedPhoto && (
        <div
          className="photo-lightbox"
          role="presentation"
          onClick={() => setZoomedPhoto(null)}
        >
          <section
            className="photo-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label={`Enlarged photo ${zoomedPhoto.number} for ${zoomedPhoto.company}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="photo-lightbox-close"
              aria-label="Close enlarged photo"
              onClick={() => setZoomedPhoto(null)}
            >
              ×
            </button>
            <div className="photo-lightbox-preview">
              {zoomedPhoto.src ? (
                <img src={zoomedPhoto.src} alt={`${zoomedPhoto.company} visit photo ${zoomedPhoto.number}`} />
              ) : (
                <>
                  <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
                    <rect x="4" y="6" width="24" height="20" rx="3" />
                    <circle cx="12" cy="13" r="2.5" />
                    <path d="m6 23 7-6 4 3 4-4 5 5" />
                  </svg>
                  <span>PHOTO {String(zoomedPhoto.number).padStart(2, "0")}</span>
                  <small>Add visit photo</small>
                </>
              )}
            </div>
            <p>{zoomedPhoto.company}</p>
            <span className="lightbox-hint">Press Esc or click outside to close</span>
          </section>
        </div>
      )}

      <nav className="day-pagination" aria-label="Day navigation">
        {previousDay ? (
          <Link to={`/day/${previousDay.number}`} className="pagination-link previous"><span>← PREVIOUS</span><strong>Day {previousDay.number} · {previousDay.theme}</strong></Link>
        ) : <span />}
        {nextDay ? (
          <Link to={`/day/${nextDay.number}`} className="pagination-link next"><span>NEXT UP →</span><strong>Day {nextDay.number} · {nextDay.theme}</strong></Link>
        ) : <Link to="/conclusion" className="pagination-link next"><span>FINAL REFLECTION →</span><strong>Read the conclusion</strong></Link>}
      </nav>
    </PageFrame>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = window.localStorage.getItem("educ-tour-theme");
    if (savedTheme) return savedTheme === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const toggleSidebar = () => setSidebarCollapsed((collapsed) => !collapsed);
  const toggleTheme = () => setIsDark((dark) => !dark);

  useEffect(() => {
    const theme = isDark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem("educ-tour-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      isDark ? "#111c24" : "#f5fbff",
    );
  }, [isDark]);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, tour]);

  return (
    <Routes>
      <Route path="/" element={<Overview tour={tour} sidebarCollapsed={sidebarCollapsed} onSidebarToggle={toggleSidebar} isDark={isDark} onToggleTheme={toggleTheme} />} />
      <Route path="/day/:dayNumber" element={<DayPage tour={tour} sidebarCollapsed={sidebarCollapsed} onSidebarToggle={toggleSidebar} isDark={isDark} onToggleTheme={toggleTheme} />} />
      <Route path="/conclusion" element={<Conclusion tour={tour} sidebarCollapsed={sidebarCollapsed} onSidebarToggle={toggleSidebar} isDark={isDark} onToggleTheme={toggleTheme} />} />
      <Route path="*" element={<Overview tour={tour} sidebarCollapsed={sidebarCollapsed} onSidebarToggle={toggleSidebar} isDark={isDark} onToggleTheme={toggleTheme} />} />
    </Routes>
  );
}
