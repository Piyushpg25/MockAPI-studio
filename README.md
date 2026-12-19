# MockAPI Studio

A developer-focused SaaS platform for creating,
configuring, testing and sharing custom mock REST APIs.

## Project Overview

MockAPI Studio helps frontend developers work
independently of actual backend development.

Users will be able to create custom API endpoints,
configure JSON responses, select HTTP status codes,
and generate unique mock API URLs.

## Key Features

- User registration and authentication
- Custom REST API endpoint creation
- HTTP method configuration
- JSON response editor
- Custom HTTP status codes
- Dynamic mock API execution
- API testing interface
- Request history
- Usage analytics

## Technology Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Redux Toolkit
- Monaco Editor
- Recharts

### Backend

- Node.js
- Express.js
- Zod

### Database

- PostgreSQL
- Prisma ORM

### Testing

- Jest
- Supertest
- Postman

## Project Architecture

MockAPI Studio follows a layered architecture.

Frontend communicates with the Express backend
through REST APIs.

The backend separates routes, controllers,
services, middleware and database operations.

## Project Structure

- client/ - React frontend
- server/ - Express backend

## Local Development Setup

### 1. Clone the repository

git clone YOUR_REPOSITORY_URL

### 2. Frontend setup

cd client
npm install

Create client/.env:

VITE_API_BASE_URL=http://localhost:5000

Start frontend:

npm run dev

### 3. Backend setup

cd server
npm install

Create server/.env:

PORT=5000
CLIENT_URL=http://localhost:5173

Start backend:

npm run dev

## Development Status

Phase 1 - Project Foundation

## Future Development

- PostgreSQL database integration
- Authentication system
- Endpoint management
- Dynamic mock API engine
- API testing interface
- Request analytics
- Production deployment

## Author

MCA Student | Full Stack Developer
