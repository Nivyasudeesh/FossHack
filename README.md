# PRacticeHub

A full-stack platform to simulate open-source contributions, track mission progress, and compete on a global leaderboard.

## Tech Stack
- **Frontend**: React (Vite) + Tailwind CSS 4.0
- **Backend**: Flask (Python) + Flask-SQLAlchemy
- **Database**: MySQL (via PyMySQL)
- **Auth**: JWT (Flask-JWT-Extended)

## Features
- 🚀 **JWT Authentication**: Secure login and registration.
- 🎯 **Missions Hub**: Complete challenges to earn experience points (XP).
- 🏆 **Global Leaderboard**: Compete with other developers for the top spot.
- 📊 **Dynamic Dashboard**: Track your total points, rank, and mission stats.
- ⚡ **Admin Control Hub**: specialized panel for administrators to create missions and manage users.

---

## Setup Instructions

### 1. Backend Setup (Flask)
1. Navigate to the `backend/` directory.
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure Database:
   - Make sure MySQL is running.
   - Update `app.config['SQLALCHEMY_DATABASE_URI']` in `app.py` with your credentials or set the `DATABASE_URL` environment variable.
5. Start the server:
   ```bash
   python app.py
   ```

### 2. Frontend Setup (React)
1. Navigate to the `frontend/` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run in development mode:
   ```bash
   npm run dev
   ```

## API Base URL
The frontend is configured to communicate with the backend at `http://localhost:5000/api`.
The React App runs at `http://localhost:5173`.