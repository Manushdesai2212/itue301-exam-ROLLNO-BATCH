# SwiftParcel - Courier Booking & Tracking System

React (Vite) + Express + MongoDB (Mongoose).

## MongoDB setup
1. Start MongoDB locally (or create an Atlas cluster and copy its connection string).
2. In `backend`, copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET`, `PORT`.
3. Run `npm run seed` to add 3 hubs (one is not operational).
4. Agent account: register a user, then set `role: "agent"` for it in Compass.

## Run the backend
    cd backend
    npm install
    npm run seed
    npm start

## Run the frontend
Copy `frontend/.env.example` to `frontend/.env`, then:

    cd frontend
    npm install
    npm run dev

## Richardson Maturity Model: Level 2
The API uses separate resource URIs (auth, hubs, parcels) with proper HTTP verbs (GET, POST, PATCH) and status codes.
It is not Level 3 because responses contain no hypermedia links (HATEOAS).

## Bundle size (lazy loading)
| Build | Main JS bundle | AgentPanel chunk |
|---|---|---|
| Before React.lazy | 264.60 kB | none |
| After React.lazy | 266.33 kB | 0.22 kB |

AgentPanel is only a placeholder, so the code React adds for lazy/Suspense is bigger than the code moved out. The saving appears as the panel grows.

## Cache timing for GET /api/v1/hubs
| Request | MISS (ms) | HIT (ms) |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |
| Average | | |

Interpretation: 

## Scaling analysis (3 instances behind a load balancer)
Each instance has its own node-cache, so a PATCH clears only one cache and the other two can serve old hub data for up to 60 s; use a shared cache such as Redis.
The EventEmitter lives inside one process, so a pending notification is lost if that instance crashes and other instances cannot pick it up; use a message queue such as BullMQ or RabbitMQ.
A stateless service keeps no shared data in its own memory, so any instance can handle any request. JWT login is already stateless; cache and events must also move outside the process.
