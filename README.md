# Aura Dining – Restaurant Table Booking

A full-stack web app for reserving tables at a modern Indian restaurant. Guests can check which tables are free for a date, time and party size, book one, and manage their reservations.

**Live demo:** https://aura-dining.onrender.com

## Features

- User registration and login
- Table availability by date, time and number of guests
- Table booking with a confirmation code
- Overlap check based on a 90-minute dining slot
- "My Reservations" view and booking cancellation

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens, bcrypt

## Run Locally

**Prerequisites:** Node.js and a MongoDB database (local or MongoDB Atlas)

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=a_long_random_secret
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000

### Production Build

```bash
npm run build
NODE_ENV=production npm start
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get the current user |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/tables` | List tables |
| GET | `/api/tables/availability` | Check availability (`date`, `time`, `guests`) |
| POST | `/api/reservations` | Create a reservation |
| GET | `/api/reservations/my` | List your reservations |
| GET | `/api/reservations/:id` | Get a reservation |
| DELETE | `/api/reservations/:id` | Cancel a reservation |
| GET | `/api/health` | Health check |

## Known Limitations

- **Concurrent bookings:** the overlap check and the booking are separate database operations, so simultaneous requests for the same table can both succeed.
- **Access control:** permission checks on reservation routes need to be stricter.
- **Testing:** there are no automated tests yet.

## Planned Improvements

- Prevent double booking with a MongoDB transaction and a per-table, per-date lock
- Require verified ownership to view or cancel reservations
- Add stronger server-side validation
- Add API tests, including simultaneous booking requests
- Add an admin view for restaurant staff
