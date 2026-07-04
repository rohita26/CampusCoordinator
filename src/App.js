import './App.css';

const features = [
  {
    title: 'Event Management',
    description:
      'Plan, schedule, and coordinate campus events with AI-assisted scheduling and conflict detection.',
    icon: '📅',
  },
  {
    title: 'Student Coordination',
    description:
      'Streamline communication between students, faculty, and campus organizations in one place.',
    icon: '🎓',
  },
  {
    title: 'Smart Notifications',
    description:
      'Get timely reminders and updates about deadlines, events, and campus announcements.',
    icon: '🔔',
  },
  {
    title: 'Resource Booking',
    description:
      'Reserve classrooms, labs, and venues with intelligent availability tracking.',
    icon: '🏛️',
  },
];

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-brand">
          <span className="nav-icon">🤖</span>
          Campus Coordinator AI
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <span className="hero-badge">AI-Powered Campus Management</span>
          <h1>Coordinate Your Campus, Smarter</h1>
          <p className="hero-description">
            Campus Coordinator AI is an intelligent platform that helps colleges
            and universities manage events, resources, and student coordination —
            all powered by artificial intelligence.
          </p>
          <div className="hero-actions">
            <a href="#features" className="btn btn-primary">
              Explore Features
            </a>
            <a href="#about" className="btn btn-secondary">
              Learn More
            </a>
          </div>
        </div>
      </header>

      <section id="features" className="features">
        <h2>What We Offer</h2>
        <p className="section-subtitle">
          Everything you need to run a well-organized campus
        </p>
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.title} className="feature-card">
              <span className="feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="about">
        <div className="about-content">
          <h2>About Campus Coordinator AI</h2>
          <p>
            Campus Coordinator AI was built to solve the everyday challenges of
            campus administration. From juggling event schedules and room
            bookings to keeping students informed, our platform uses AI to
            automate repetitive tasks and surface insights that help coordinators
            make better decisions.
          </p>
          <p>
            Whether you are a student organizer, faculty member, or campus
            administrator, Campus Coordinator AI gives you the tools to keep
            everything running smoothly — so you can focus on what matters most.
          </p>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Campus Coordinator AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
