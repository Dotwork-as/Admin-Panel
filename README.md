# Next Panel

> An internal admin panel foundation built on modern React/Next.js architecture, designed with scalability, clean code principles, and production-ready patterns in mind.

---

## 🚀 Overview

Next Panel is a modern foundation for building internal dashboards and admin tools. It demonstrates how a real-world back-office system should be structured using scalable frontend architecture.

The project includes:

* A marketing landing page
* Authentication system (Email + Phone OTP)
* Analytics dashboard with KPIs and charts
* Design-system management module
* Custom reusable UI component library

It is designed not just as a demo, but as a **production-ready base** for internal tools.

---

## ✨ Features

### Core Features

* 🔐 Dual authentication (Email & Phone OTP)
* 📊 Dashboard with KPI cards, charts, and activity feed
* 🧩 Advanced data table (search, filter, sorting, pagination, bulk actions)
* 📝 Component creation workflow

### UI / UX

* 🎨 20+ reusable UI components
* 🧱 Compound component pattern (Tabs, Table, Filters)
* ✨ Smooth GSAP animations
* 🌌 Modern glassmorphism design system
* 📱 Fully responsive layout

### Technical Features

* ⚡ Next.js App Router architecture
* 🧠 Presenter / Container pattern
* 🔌 Service layer with Axios interceptors
* 🗄 Zustand for client state
* 📡 TanStack Query for server state
* 📋 React Hook Form for form handling
* 🧪 Cypress testing setup

---

## 🛠 Tech Stack

* **Framework:** Next.js (App Router), React
* **Language:** TypeScript (strict mode)
* **Styling:** Tailwind CSS
* **State Management:**

  * Zustand (client state)
  * TanStack Query (server state)
* **Forms:** React Hook Form
* **HTTP:** Axios (with interceptors)
* **Animation:** GSAP
* **Testing:** Cypress
* **Tooling:** ESLint, Prettier, Bun

---

## ⚙️ Installation

```bash
# Clone repository
cd next-panel

# Install dependencies
npm install
# or bun install / pnpm install

# Run development server
npm run dev
```

Open your browser at:
http://localhost:3000

---

## 📂 Project Structure

```
src/
├── app/              # Next.js routes (auth / dashboard)
├── components/       # UI and feature-based components
├── services/         # API layer (Axios + services)
├── stores/           # Zustand state management
├── hooks/            # Custom reusable hooks
├── providers/        # App-level providers
└── lib/              # Utilities and helpers
```

---

## 🧠 Architecture Highlights

### Presenter Pattern

All components are split into:

* View (UI only)
* Presenter (logic & state)

This improves:

* Testability
* Maintainability
* Separation of concerns

### Service Layer

Centralized API handling using Axios with interceptors for:

* Token injection
* Error handling

### Compound Components

Flexible UI composition using patterns like:

* Tabs.List / Tabs.Trigger
* TableFilters.Search

### Modular Structure

Each feature is isolated and exposed via barrel exports, making the project scalable and refactor-friendly.

---

## 📈 Future Improvements

* Add route protection using Next.js middleware
* Improve authentication security (httpOnly cookies)
* Connect to real backend APIs
* Increase test coverage
* Improve accessibility (keyboard navigation, ARIA)
* Add theme support (dark/light mode)

---

<sub>Built with Next.js, React, TypeScript, Tailwind CSS, GSAP</sub>
