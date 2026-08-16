import dotenv from 'dotenv';
dotenv.config();

import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { createServer as createViteServer } from 'vite';
import {
  db,
  parseTimeToMinutes,
  Table,
  Reservation,
  connectDatabase
} from './server/db.js';
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const JWT_SECRET =
  process.env.JWT_SECRET || 'aura_dining_super_secret_jwt_key_2026';

app.use(express.json());

// Extend express Request to include auth user
interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    name: string;
  };
}

// Authentication Middleware
function authenticateToken(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return next();
  }

  jwt.verify(token, JWT_SECRET, (err, decoded: any) => {
    if (!err && decoded) {
      req.user = {
        userId: decoded.userId,
        email: decoded.email,
        name: decoded.name,
      };
    }
    next();
  });
}

function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res
      .status(401)
      .json({ error: 'Authentication required. Please log in.' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded: any) => {
    if (err || !decoded) {
      return res.status(403).json({
        error: 'Invalid or expired session token. Please log in again.',
      });
    }

    req.user = {
      userId: decoded.userId,
      email: decoded.email,
      name: decoded.name,
    };

    next();
  });
}

app.use(authenticateToken);

// ==========================================
// 1. AUTHENTICATION ROUTES
// ==========================================

app.post(
  '/api/auth/register',
  async (req: Request, res: Response) => {
    try {
      const { name, email, password, phone } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({
          error: 'Please provide full name, email, and password.',
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          error: 'Password must be at least 6 characters long.',
        });
      }

      const existing = await db.getUserByEmail(email);

      if (existing) {
        return res.status(400).json({
          error:
            'An account with this email already exists. Please log in.',
        });
      }

      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      const newUser = await db.createUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        passwordHash,
        phone: phone ? phone.trim() : undefined,
      });

      const token = jwt.sign(
        {
          userId: newUser._id,
          email: newUser.email,
          name: newUser.name,
        },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.status(201).json({
        message: 'Account created successfully',
        token,
        user: {
          _id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          phone: newUser.phone,
        },
      });
    } catch (err: any) {
      console.error('Registration error:', err);
      return res.status(500).json({
        error: 'Internal server error during registration.',
      });
    }
  }
);

app.post(
  '/api/auth/login',
  async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          error: 'Please provide both email and password.',
        });
      }

      const user = await db.getUserByEmail(email);

      if (!user) {
        return res.status(401).json({
          error: 'Invalid email or password.',
        });
      }

      const match = await bcrypt.compare(
        password,
        user.passwordHash
      );

      if (!match) {
        return res.status(401).json({
          error: 'Invalid email or password.',
        });
      }

      const token = jwt.sign(
        {
          userId: user._id,
          email: user.email,
          name: user.name,
        },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.json({
        message: 'Logged in successfully',
        token,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
        },
      });
    } catch (err: any) {
      console.error('Login error:', err);
      return res.status(500).json({
        error: 'Internal server error during login.',
      });
    }
  }
);

app.get(
  '/api/auth/me',
  async (req: AuthRequest, res: Response) => {
    if (!req.user) {
      return res.status(401).json({ user: null });
    }

    const user = await db.getUserById(req.user.userId);

    if (!user) {
      return res.status(404).json({ user: null });
    }

    return res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  }
);

app.post(
  '/api/auth/logout',
  (_req: Request, res: Response) => {
    return res.json({
      message: 'Logged out successfully.',
    });
  }
);

// ==========================================
// 2. TABLE ROUTES & AVAILABILITY
// ==========================================

app.get(
  '/api/tables',
  async (_req: Request, res: Response) => {
    const tables = await db.getTables();

    return res.json({ tables });
  }
);

// Real-time Availability Check with Time Conflict Detection
app.get(
  '/api/tables/availability',
  async (req: Request, res: Response) => {
    const { date, time, guests } = req.query;

    if (!date || !time) {
      return res.status(400).json({
        error:
          'Date and time parameters are required (e.g. date=2026-08-25&time=7:30 PM).',
      });
    }

    const guestCount =
      parseInt(guests as string, 10) || 2;

    if (guestCount <= 0 || guestCount > 20) {
      return res.status(400).json({
        error: 'Guests must be between 1 and 20.',
      });
    }

    const results = await db.getAvailableTables(
      date as string,
      time as string,
      guestCount
    );

    const availableCount = results.filter(
      (r) => r.available
    ).length;

    const totalCount = results.length;

    return res.json({
      date,
      time,
      guests: guestCount,
      availableCount,
      totalCount,
      tables: results,
    });
  }
);

// ==========================================
// 3. RESERVATION ROUTES
// ==========================================

// Create reservation
app.post(
  '/api/reservations',
  async (req: AuthRequest, res: Response) => {
    const {
      tableId,
      date,
      time,
      guests,
      name,
      email,
      phone,
      specialRequest,
      occasion,
    } = req.body;

    if (
      !tableId ||
      !date ||
      !time ||
      !name ||
      !email ||
      !phone
    ) {
      return res.status(400).json({
        error:
          'Please fill in all required fields: table, date, time, name, email, and phone number.',
      });
    }

    // Validate guest count
    const guestCount = parseInt(guests, 10);

    if (!guestCount || guestCount <= 0) {
      return res.status(400).json({
        error: 'Guest count must be at least 1.',
      });
    }

    // Validate date (cannot be in past)
    const todayStr = new Date()
      .toISOString()
      .split('T')[0];

    if (date < todayStr) {
      return res.status(400).json({
        error: 'Reservation date cannot be in the past.',
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Please enter a valid email address.',
      });
    }

    const result = await db.createReservation({
      userId: req.user?.userId,
      tableId,
      date,
      time,
      guests: guestCount,
      name,
      email,
      phone,
      specialRequest,
      occasion,
    });

    if (!result.success) {
      return res.status(409).json({
        error: result.error,
      });
    }

    return res.status(201).json({
      message: 'Reservation confirmed successfully!',
      reservation: result.reservation,
    });
  }
);

// Get user's reservations
app.get(
  '/api/reservations/my',
  async (req: AuthRequest, res: Response) => {
    const emailQuery =
      req.query.email as string | undefined;

    const userId = req.user?.userId;

    if (!userId && !emailQuery) {
      return res.status(400).json({
        error:
          'Please provide an email or sign in to look up your reservations.',
      });
    }

    const reservations = await db.getReservationsByUser(
      userId,
      emailQuery
    );

    const todayStr = new Date()
      .toISOString()
      .split('T')[0];

    const upcoming = reservations.filter(
      (r) =>
        r.date >= todayStr &&
        r.status === 'confirmed'
    );

    const past = reservations.filter(
      (r) =>
        r.date < todayStr ||
        r.status !== 'confirmed'
    );

    return res.json({
      total: reservations.length,
      upcoming,
      past,
      all: reservations,
    });
  }
);

// Get single reservation by ID or confirmation code
app.get(
  '/api/reservations/:id',
  async (req: Request, res: Response) => {
    const reservation = await db.getReservationById(
      req.params.id
    );

    if (!reservation) {
      return res.status(404).json({
        error: 'Reservation not found.',
      });
    }

    return res.json({ reservation });
  }
);

// Cancel reservation (strictly verified)
app.delete(
  '/api/reservations/:id',
  async (req: AuthRequest, res: Response) => {
    const reservationId = req.params.id;

    const emailBody =
      req.body?.email ||
      (req.query.email as string);

    const userId = req.user?.userId;

    const result = await db.cancelReservation(
      reservationId,
      userId,
      emailBody
    );

    if (!result.success) {
      return res.status(403).json({
        error: result.error,
      });
    }

    return res.json({
      message:
        'Your reservation has been cancelled successfully and the table is now released.',
      reservation: result.reservation,
    });
  }
);

// Health check
app.get(
  '/api/health',
  (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      restaurant:
        'Aura Dining - Modern Indian Restaurant',
      time: new Date().toISOString(),
    });
  }
);

// ==========================================
// 4. VITE & STATIC MIDDLEWARE SETUP
// ==========================================

async function startServer() {
  try {
    // Connect to MongoDB before starting the server
    await connectDatabase();

    if (process.env.NODE_ENV !== 'production') {
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa'
      });

      app.use(vite.middlewares);
    } else {
      const distPath = path.join(process.cwd(), 'dist');

      app.use(express.static(distPath));

      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }

    app.listen(PORT, '0.0.0.0', () => {
      console.log(
        `[Aura Dining] Server running on http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error('[Aura Dining] Failed to start server:', error);
    process.exit(1);
  }
}

startServer();