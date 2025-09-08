# Bands API Frontend

This is a Next.js frontend application for the FastAPI Bands backend service. It provides a modern, responsive interface for managing bands and their albums.

## Features

- 📋 **View Bands**: Browse all bands with their associated albums
- 🔍 **Filter & Search**: Filter bands by genre and search by name
- ➕ **Add Bands**: Create new bands with optional albums
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- ⚡ **Real-time Updates**: Automatically refreshes data after changes

## Getting Started

### Prerequisites

Make sure you have the following installed:
- Node.js (v18 or higher)
- pnpm (or npm/yarn)
- The FastAPI backend running on `http://localhost:8000`

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Set up environment variables:
```bash
# The .env.local file is already created with the default backend URL
# Modify NEXT_PUBLIC_API_URL if your backend runs on a different port
```

3. Start the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
frontend/
├── src/
│   ├── app/                 # Next.js app router pages
│   │   ├── layout.tsx       # Root layout component
│   │   └── page.tsx         # Home page with bands list
│   ├── components/          # Reusable React components
│   │   ├── BandCard.tsx     # Individual band display card
│   │   ├── BandFilters.tsx  # Genre and search filters
│   │   └── BandForm.tsx     # Form for creating new bands
│   ├── lib/                 # Utility functions
│   │   └── api.ts           # API client for backend communication
│   └── types/               # TypeScript type definitions
│       └── index.ts         # Band, Album, and enum types
├── .env.local               # Environment variables
└── package.json             # Project dependencies and scripts
```

## API Integration

The frontend connects to the FastAPI backend with the following endpoints:

- `GET /bands` - Fetch all bands (with optional genre and search filters)
- `GET /bands/search` - Get a specific band by ID
- `POST /bands` - Create a new band with optional albums

## Components

### BandCard
Displays individual band information including name, genre, and albums.

### BandFilters
Provides filtering controls for genre selection and band name search.

### BandForm
Form component for creating new bands with the ability to add multiple albums.

## Environment Variables

- `NEXT_PUBLIC_API_URL`: The URL of the FastAPI backend (default: `http://localhost:8000`)

## Scripts

- `pnpm dev`: Start development server
- `pnpm build`: Build for production
- `pnpm start`: Start production server
- `pnpm lint`: Run ESLint

## Backend Requirements

Make sure your FastAPI backend is running and accessible. The backend should be located in `../backend/src/` and provide the bands API endpoints.

To start the backend:
```bash
cd ../backend/src
uvicorn main:app --reload
```
