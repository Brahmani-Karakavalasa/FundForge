# ForgeFund AI — AI-Powered Startup Funding Marketplace

> **From Idea to Investment.** 
> An active, explainable AI platform that coaches founders and accelerates deal-flow triage for verified investors.

---

## 🚀 Key Features

### 1. ForgeAI Evaluation Engine
- **10-Dimension Audit:** Evaluates startups across Innovation, Market Validation, Revenue Model, Business Model, Scalability, Team, Technology, Competitive Advantage, Documentation Quality, and Investor Readiness.
- **Explainable Feedback:** Every score has structured *Reason, Evidence, Suggestion, and Confidence Level* parameters to build trust.

### 2. Actionable Growth Roadmap
- **Dynamic Checklists:** Auto-generates weekly milestones and monthly tasks based on evaluation gaps.
- **Real-Time Tracking:** Interactive checklists persist completion progress directly to the database.

### 3. Investor Interview Simulator
- **Simulated VC Partner Q&A:** Practice pitches with an interactive AI mock partner asking hard traction, regulatory, and GTM questions.
- **Clarity & Confidence Scorecard:** Instant post-session evaluation scorecard.

### 4. Marketplace & Opportunities Directory
- **Two-Sided Matching:** Discover verified investors, funding requirements/mandates, and public startup portfolios.
- **Compatibility Fit:** Real-time alignment percentage highlighting with matching factors and potential concerns.

### 5. Application Tracker & Timeline
- **Visual Status Pipeline:** Glowing stage timeline tracking status changes (`Submitted` → `AI Screening` → `Investor Review` → `Shortlisted` → `Meeting Requested` → `Approved / Rejected`).
- **Rejection Loop:** ForgeAI auto-generates specific improvement recommendations if an application is rejected.

---

## 🛠 Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Framer Motion, Axios, React Router DOM, Lucide Icons
- **Backend:** Node.js, Express.js, Mongoose, JWT + bcrypt, Multer
- **Database:** MongoDB (with automatic, high-performance in-memory fallback layer for local/offline testing)

---

## 📂 Project Architecture

```
FundForge/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/     # Button, Card, Input, Modal, Badge, CommandPalette, Toasts
│   │   │   └── layout/     # Sticky Glassmorphism Navbar, Footer
│   │   ├── context/        # AuthSession & App Contexts
│   │   ├── pages/          # Landing, Onboarding, Dashboard, Wizard, AI evaluation, Roadmap
│   │   ├── App.jsx         # App Router
│   │   └── index.css       # Design System Tokens & Glassmorphism classes
│   └── tailwind.config.js  # Theme Configuration
│
└── server/                 # Express Backend
    ├── src/
    │   ├── config/         # DB Connection with memory fallback
    │   ├── controllers/    # Auth, Startup, Requirement, AI Engines, Demo loader
    │   ├── middleware/     # JWT Auth, RBAC, Centralized Error Handler
    │   ├── models/         # Mongoose Schemas (User, Startup, Mandate, Report, Roadmap)
    │   ├── routes/         # Express endpoint definitions
    │   ├── utils/          # DemoSeeder utility
    │   └── server.js       # Main server entrypoint
```

---

## ⚙️ Environment Variables

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/forgefund
JWT_SECRET=forgefund_ai_super_secret_jwt_key_2026_production_ready
NODE_ENV=development
```

---

## 🏁 Quick Start & Installation

### Prerequisites
- Node.js (v18+)
- MongoDB (Optional, falls back to in-memory store if offline)

### Step 1: Install Server Dependencies
```bash
cd server
npm install
```

### Step 2: Install Client Dependencies
```bash
cd ../client
npm install
```

### Step 3: Start the Backend API Server
```bash
cd ../server
npm run dev
```

### Step 4: Start the Frontend Client
```bash
cd ../client
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Demo & Judge Walkthrough Mode
ForgeFund AI is presentation-ready immediately. The backend automatically seeds a complete realistic test dataset on boot, including:
- **5 Startups** (e.g., Starlight Health AI, FinFlow Technologies, EcoPulse Energy)
- **5 Verified Investors & Mandates** (e.g., Horizon Capital VC, Apex Ventures Seed Fund)
- **AI Reports, Roadmaps, and Active Applications** in different tracker stages.
- An interactive **Command Palette** triggered via `⌘K / Ctrl+K` for instant fuzzy searching and quick navigation.
