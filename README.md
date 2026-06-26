# Gym Management Tracker

A full-stack web application designed to help gym administrators manage their members, equipment, classes, and daily attendance seamlessly. 

## Features

- **Member Management**: Register, update, and track all gym members.
- **Equipment Tracking**: Keep an inventory of gym equipment and monitor their status/maintenance.
- **Class Scheduling**: Manage various fitness classes, schedules, and instructors.
- **Attendance Tracking**: Easily log and view member attendance over time.
- **Admin Dashboard**: Centralized view for administrators to oversee gym operations.

## Technology Stack

- **Frontend**: React.js, Vite, React Router, Recharts (for analytics/charts)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose

## Prerequisites

Before running this project, make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) (Running locally on default port 27017)

## Installation & Setup

This project is split into a `client` (frontend) and a `server` (backend). You will need to install dependencies and run both separately.

### 1. Backend (Server) Setup

1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.example` to a new `.env` file, or simply ensure your `.env` contains:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/gym-management
   PORT=5005
   ```
4. (Optional) Seed the database with initial dummy data:
   ```bash
   npm run seed
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server should now be running on `http://localhost:5005`.*

### 2. Frontend (Client) Setup

1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *Vite will typically start the app on `http://localhost:5173`. Open this URL in your browser to view the application.*
