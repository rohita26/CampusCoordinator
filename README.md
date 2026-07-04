# Campus Coordinator AI

An AI-powered web platform for managing campus events, resources, and student coordination at colleges and universities.

## Description

**Campus Coordinator AI** helps campus administrators, faculty, and student organizers streamline day-to-day operations. The platform uses artificial intelligence to assist with event scheduling, resource booking, notifications, and communication — reducing manual work and keeping everyone on the same page.

### Key Features

- **Event Management** — Plan and schedule campus events with AI-assisted conflict detection
- **Student Coordination** — Centralize communication between students, faculty, and organizations
- **Smart Notifications** — Timely reminders for deadlines, events, and announcements
- **Resource Booking** — Reserve classrooms, labs, and venues with availability tracking

## Tech Stack

- React 18
- Create React App
- Deployed on [Netlify](https://www.netlify.com/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- npm

### Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
```

The optimized production build is output to the `build/` folder.

## Deploy to Netlify

This project is pre-configured for Netlify deployment.

### Option 1: Deploy via Netlify UI (recommended)

1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. Log in to [Netlify](https://app.netlify.com/) and click **Add new site → Import an existing project**.
3. Connect your repository.
4. Netlify will auto-detect the settings from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
5. Click **Deploy site**.

### Option 2: Deploy via Netlify CLI

```bash
# Install the Netlify CLI globally
npm install -g netlify-cli

# Build the project
npm run build

# Deploy (first time — follow prompts to link your site)
netlify deploy --prod
```

### Configuration Files

| File | Purpose |
|------|---------|
| `netlify.toml` | Build settings, Node version, and SPA redirect rules |
| `public/_redirects` | Ensures client-side routing works for single-page apps |

## Project Structure

```
CampusCoordinator-main/
├── public/           # Static assets and HTML template
├── src/
│   ├── App.js      # Main application component
│   ├── App.css     # Application styles
│   └── index.js    # Entry point
├── netlify.toml    # Netlify deployment configuration
└── package.json    # Dependencies and scripts
```

## License

This project is for educational and campus coordination purposes.
