# StickyNote

A modern, sticky-note style note-taking application.

## Tech Stack

- **Frontend**: Next.js 15, Tailwind CSS, Framer Motion
- **Backend**: FastAPI, SQLModel, SQLite

## Prerequisites

- Python 3.8+
- Node.js 18+
- npm or yarn

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install fastapi uvicorn sqlmodel
   ```

4. Run the server:
   ```bash
   uvicorn main:app --reload
   ```
   The backend will start at `http://localhost:8000`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   The frontend will start at `http://localhost:3000`.

## Usage

Open `http://localhost:3000` in your browser. You can create, edit, view, and delete sticky notes. The notes are persisted in the SQLite database via the FastAPI backend.
