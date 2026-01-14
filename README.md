# GigFlow - Mini Freelance Marketplace

## Project Overview

GigFlow is a mini freelance marketplace platform where users can act as both Clients and Freelancers. Clients post jobs (Gigs) and Freelancers submit Bids on these gigs. This platform includes secure authentication, CRUD operations for gigs, and a robust hiring process.

---

## Tech Stack

- Frontend: React.js (Vite) + Tailwind CSS  
- Backend: Node.js + Express.js  
- Database: MongoDB (Mongoose)  
- State Management: Redux Toolkit (or Context API)  
- Authentication: JWT with HttpOnly Cookies  
- Real-time Communication : Socket.io  

---

## Features

### Authentication
- Secure user registration and login.
- Fluid roles: every user can post gigs or bid on gigs.
- JWT tokens stored in HttpOnly cookies for enhanced security.

### Gig Management
- View all open gigs with search functionality by title.
- Authenticated users can post new gigs with title, description, and budget.
- Gigs can be open or assigned.

### Bidding & Hiring Workflow
- Freelancers submit bids with message and price.
- Clients can view all bids on their gigs.
- Hiring:
  - Client hires a bid.
  - Gig status updates to "assigned".
  - Selected bid status updates to "hired".
  - All other bids on the same gig are marked "rejected".
- Atomic update logic to maintain data integrity.

---

## API Endpoints

| Method | Endpoint                  | Description                      |
|--------|---------------------------|--------------------------------|
| POST   | /api/auth/register        | Register new user               |
| POST   | /api/auth/login           | Login and set HttpOnly cookie  |
| GET    | /api/gigs                 | Fetch all open gigs (with search) |
| POST   | /api/gigs                 | Create a new gig post           |
| POST   | /api/bids                 | Submit a bid for a gig          |
| GET    | /api/bids/:gigId          | Get all bids for a gig (owner only) |
| PATCH  | /api/bids/:bidId/hire     | Hire a freelancer (atomic update) |

---

## React Compiler & ESLint Notes

This project uses React with Vite and ESLint configured.

If you want to add the React Compiler for better performance, see [React Compiler Documentation](https://react.dev/learn/react-compiler/installation).

For production, consider integrating TypeScript and type-aware linting rules. Check out the [Vite React TS Template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for details.

---

## Setup Instructions


