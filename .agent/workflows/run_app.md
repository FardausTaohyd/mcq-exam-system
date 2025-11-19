---
description: How to run the MCQ Exam System
---

# Run MCQ Exam System

This workflow describes how to start the full-stack application.

## Prerequisites
- Node.js installed
- Docker installed and running

## Steps

1. **Start the Backend**
   Open a terminal, navigate to the backend, and start the server:
   ```bash
   cd backend
   npm install # Run only if dependencies are not installed
   npx prisma migrate dev --name init # Run this once to set up the database
   npm run start:dev
   ```
   The backend will start on `http://localhost:3000`.

3. **Start the Frontend**
   Open another terminal, navigate to the frontend, and start the development server:
   ```bash
   cd frontend
   npm install # Run only if dependencies are not installed
   npm run dev
   ```
   The frontend will start on `http://localhost:3001` (or `3000` if backend is on a different port, check console output).

4. **Access the Application**
   Open your browser and visit the URL shown in the frontend terminal (usually `http://localhost:3001`).
