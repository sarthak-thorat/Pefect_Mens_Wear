# Perfect Men's Wear - Setup Guide

## Project Structure
*   **client/**: React Frontend (Vite + Tailwind)
*   **server/**: Node.js Backend (Express)

## How to Run
Since this is a fresh setup, you need to install dependencies once.

### 1. Install Dependencies
Open your terminal in the `perfect-mens-wear` folder:

```bash
# Install Client Dependencies
cd client
npm install

# Install Server Dependencies (Open a new terminal)
cd ../server
npm install
```

### 2. Start the Application
**Frontend (Client):**
```bash
cd client
npm run dev
```
> Access at: `http://localhost:5173`

**Backend (Server):**
```bash
cd server
npm start
```
> Access at: `http://localhost:5000`

## Features Implemented So Far
*   **Home Page**: Hero section & categories.
*   **Shop Page**: Product grid with dummy data.
*   **Track Order**: Dedicated page to track order status (Mock functionality).
*   **Responsive UI**: Mobile-friendly Navbar & Layout.
