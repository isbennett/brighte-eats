# Brighte Eats Leads

Small end-to-end feature for collecting and viewing Brighte Eats expressions of interest.

## How to run

### Prerequisites

- Node.js 24+
- npm

### Install dependencies

From the project root:

```bash
npm run install:all
```

### Start the application

```bash
npm run dev
```

This starts:

- Backend API: http://localhost:4000
- Frontend: http://localhost:5173

### Run tests

```bash
npm test
```

---

## What I built

I built a small end-to-end feature for Brighte Eats that lets customers submit an expression of interest and lets leads be viewed in a simple list.

### Backend

- Node.js and Express API
- Create lead endpoint (`POST /api/leads`)
- List leads endpoint (`GET /api/leads`)
- Optional filtering by service type (`GET /api/leads?service=delivery`)
- File-based storage using JSON
- Server-side validation
- Automated API tests

### Frontend

- React application built with Vite
- Registration form for collecting:
  - Name
  - Email
  - Mobile
  - Postcode
  - Service preferences
- Client-side validation
- Loading, success and error states
- Leads list that retrieves data from the real API
- Service filtering

## Why I chose my storage, framework and libraries

### Express

I chose Express because it is lightweight, widely used and well suited to building a small REST API. It provides simple routing, JSON request handling and middleware support without requiring a larger framework or much setup.

### React + Vite

I chose React because it is a popular frontend framework and aligns with the requirements of the exercise. Vite provides a simple development environment with fast startup and minimal configuration.

### JSON file storage

I used a JSON file for persistence because it keeps the application easy to run locally without requiring additional database setup.

For a production application I would likely use a relational database such as PostgreSQL to better support querying, concurrent writes, scalability and data integrity.

## Validation strategy (client vs server)

I implemented validation on both the client and the server.

### Client-side validation

Client-side validation provides immediate feedback to users before a request is sent to the API.

The frontend validates:

- Required fields
- Email format
- Postcode format
- At least one service selected

### Server-side validation

The API performs its own validation because the backend should not rely on the frontend to provide valid data.

The server validates:

- Required name
- Valid email format
- Required mobile number
- Four-digit postcode
- At least one service selected
- All selected services are valid service types

This ensures invalid data cannot be saved even if requests bypass the frontend.

## What I'd change or add with more time

Given additional time, I would consider:

- Replacing file-based storage with PostgreSQL
- Adding pagination to the leads list
- Adding frontend tests
- Improve the layout so the registration form and leads list are easier to view together

## TODOs / Known gaps

- File-based storage is suitable for a small demo but not for production use.
- Mobile number validation is intentionally basic.
- No authentication has been implemented, so all leads are visible within the application.
- Styling is intentionally simple and focused on usability rather than visual polish.

## AI Assistance

AI tools were used throughout the exercise to accelerate development and support learning.

AI assisted with:

- Initial project scaffolding
- Reviewing Express API structure
- React component implementation
- Test generation ideas
- Debugging and explaining unfamiliar concepts

One place I reviewed and adjusted AI-generated output was the initially suggested `/api/services` endpoint. After building the frontend, I realised the endpoint was not being used because the service options are fixed in the exercise brief and defined directly in the React form. Rather than adding extra frontend fetching logic for static values, I removed the unused endpoint to keep the API smaller and easier to understand.

AI helped me move quickly, but some suggestions needed careful review for scope, necessity and side effects. For example, AI would suggest fixes that resolved one issue while making the code harder to reason about, so I had to keep reviewing whether the solution was still clear enough for the scope of the exercise.
