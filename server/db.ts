import fs from 'fs';
import path from 'path';

export interface Table {
  _id: string;
  tableNumber: number;
  name: string;
  capacity: number;
  minGuests: number;
  location: 'Main Dining Room' | 'Courtyard Patio' | 'Window Side' | 'Private Dining Area' | 'Garden Terrace' | 'Lounge Area' | string;
  shape: 'round' | 'square' | 'rectangle';
  description: string;
  status: 'active' | 'maintenance';
}

export interface Reservation {
  _id: string;
  reservationCode: string;
  userId?: string;
  tableId: string;
  tableName: string;
  tableLocation: string;
  tableCapacity: number;
  date: string; // YYYY-MM-DD
  startTime: string; // e.g. "19:30" (24h) or "7:30 PM"
  endTime: string; // e.g. "21:00"
  startMinutes: number; // minutes from 00:00
  endMinutes: number;
  guests: number;
  name: string;
  email: string;
  phone: string;
  specialRequest?: string;
  occasion?: string;
  status: 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  passwordHash: string;
  phone?: string;
  createdAt: string;
}

interface DatabaseSchema {
  tables: Table[];
  reservations: Reservation[];
  users: User[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'restaurant_db.json');

const INITIAL_TABLES: Table[] = [
  {
    _id: 'tbl-1',
    tableNumber: 1,
    name: 'Window Table 1',
    capacity: 2,
    minGuests: 1,
    location: 'Window Side',
    shape: 'round',
    description: 'Quiet table by the large glass windows with garden views.',
    status: 'active'
  },
  {
    _id: 'tbl-2',
    tableNumber: 2,
    name: 'Window Table 2',
    capacity: 2,
    minGuests: 1,
    location: 'Window Side',
    shape: 'round',
    description: 'Comfortable booth by the window with warm ambient lighting.',
    status: 'active'
  },
  {
    _id: 'tbl-3',
    tableNumber: 3,
    name: 'Courtyard Patio 1',
    capacity: 2,
    minGuests: 1,
    location: 'Courtyard Patio',
    shape: 'square',
    description: 'Open-air patio table for pleasant evening dining.',
    status: 'active'
  },
  {
    _id: 'tbl-4',
    tableNumber: 4,
    name: 'Courtyard Patio 2',
    capacity: 4,
    minGuests: 2,
    location: 'Courtyard Patio',
    shape: 'square',
    description: 'Spacious patio table under the evening sky, perfect for dinner.',
    status: 'active'
  },
  {
    _id: 'tbl-5',
    tableNumber: 5,
    name: 'Main Dining 1',
    capacity: 4,
    minGuests: 2,
    location: 'Main Dining Room',
    shape: 'round',
    description: 'Central dining room seating with views of the open kitchen.',
    status: 'active'
  },
  {
    _id: 'tbl-6',
    tableNumber: 6,
    name: 'Main Dining 2',
    capacity: 4,
    minGuests: 2,
    location: 'Main Dining Room',
    shape: 'square',
    description: 'Comfortable cushioned booth table in our main dining area.',
    status: 'active'
  },
  {
    _id: 'tbl-7',
    tableNumber: 7,
    name: 'Family Booth',
    capacity: 6,
    minGuests: 3,
    location: 'Main Dining Room',
    shape: 'rectangle',
    description: 'Spacious dining booth suited for family dinners and group get-togethers.',
    status: 'active'
  },
  {
    _id: 'tbl-8',
    tableNumber: 8,
    name: 'Garden Terrace',
    capacity: 6,
    minGuests: 3,
    location: 'Garden Terrace',
    shape: 'rectangle',
    description: 'Covered terrace seating overlooking the outdoor greenery.',
    status: 'active'
  },
  {
    _id: 'tbl-9',
    tableNumber: 9,
    name: 'Private Dining 1',
    capacity: 6,
    minGuests: 4,
    location: 'Private Dining Area',
    shape: 'round',
    description: 'Private dining room suited for intimate family gatherings or celebrations.',
    status: 'active'
  },
  {
    _id: 'tbl-10',
    tableNumber: 10,
    name: 'Private Dining 2',
    capacity: 8,
    minGuests: 5,
    location: 'Private Dining Area',
    shape: 'rectangle',
    description: 'Spacious private dining room with dedicated table service.',
    status: 'active'
  },
  {
    _id: 'tbl-11',
    tableNumber: 11,
    name: 'Large Group Table',
    capacity: 10,
    minGuests: 6,
    location: 'Main Dining Room',
    shape: 'rectangle',
    description: 'Long dining table ideal for celebrations and group gatherings.',
    status: 'active'
  },
  {
    _id: 'tbl-12',
    tableNumber: 12,
    name: 'Lounge Table',
    capacity: 2,
    minGuests: 1,
    location: 'Lounge Area',
    shape: 'round',
    description: 'Casual table in the lounge area, close to our beverage and mocktail bar.',
    status: 'active'
  }
];

// Helper to convert time string (e.g., "19:30" or "7:30 PM") to minutes from midnight
export function parseTimeToMinutes(timeStr: string): number {
  if (!timeStr) return 0;
  const clean = timeStr.trim().toUpperCase();
  
  if (clean.includes('PM') || clean.includes('AM')) {
    const isPM = clean.includes('PM');
    const timeWithoutAmPm = clean.replace(/(AM|PM)/g, '').trim();
    const parts = timeWithoutAmPm.split(':');
    let hours = parseInt(parts[0], 10);
    const minutes = parts[1] ? parseInt(parts[1], 10) : 0;
    
    if (isPM && hours !== 12) hours += 12;
    if (!isPM && hours === 12) hours = 0;
    return hours * 60 + minutes;
  }
  
  // Format "HH:mm"
  const parts = clean.split(':');
  const hours = parseInt(parts[0], 10) || 0;
  const minutes = parts[1] ? parseInt(parts[1], 10) : 0;
  return hours * 60 + minutes;
}

export function formatMinutesToTime(minutes: number): string {
  const hours24 = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const minStr = mins < 10 ? `0${mins}` : `${mins}`;
  return `${hours12}:${minStr} ${period}`;
}

export function checkTimeOverlap(start1: number, end1: number, start2: number, end2: number): boolean {
  return Math.max(start1, start2) < Math.min(end1, end2);
}

class Database {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.loadDatabase();
  }

  private loadDatabase(): DatabaseSchema {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed.tables && parsed.reservations) {
          return parsed;
        }
      }
    } catch (err) {
      console.warn('Could not read persistent DB file, initializing fresh store', err);
    }

    // Default seeded initial database
    const initialData: DatabaseSchema = {
      tables: INITIAL_TABLES,
      reservations: [
        {
          _id: 'res-sample-1',
          reservationCode: 'AURA-44912',
          tableId: 'tbl-4',
          tableName: 'Courtyard Patio 2',
          tableLocation: 'Courtyard Patio',
          tableCapacity: 4,
          date: '2026-08-25',
          startTime: '7:30 PM',
          endTime: '9:00 PM',
          startMinutes: parseTimeToMinutes('7:30 PM'),
          endMinutes: parseTimeToMinutes('9:00 PM'),
          guests: 4,
          name: 'Vikramaditya Rathore',
          email: 'vikram.rathore@example.in',
          phone: '+91 98290 44812',
          specialRequest: 'Anniversary celebration. Would appreciate a quiet courtyard table.',
          occasion: 'Anniversary',
          status: 'confirmed',
          createdAt: new Date().toISOString()
        },
        {
          _id: 'res-sample-2',
          reservationCode: 'AURA-88231',
          tableId: 'tbl-1',
          tableName: 'Window Table 1',
          tableLocation: 'Window Side',
          tableCapacity: 2,
          date: '2026-08-25',
          startTime: '8:00 PM',
          endTime: '9:30 PM',
          startMinutes: parseTimeToMinutes('8:00 PM'),
          endMinutes: parseTimeToMinutes('9:30 PM'),
          guests: 2,
          name: 'Ananya Sharma',
          email: 'ananya.sharma@example.in',
          phone: '+91 98110 52319',
          specialRequest: 'Vegetarian tasting menu preferred.',
          occasion: 'Dinner',
          status: 'confirmed',
          createdAt: new Date().toISOString()
        }
      ],
      users: []
    };

    this.saveData(initialData);
    return initialData;
  }

  private saveData(dataToSave?: DatabaseSchema) {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(dataToSave || this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error saving DB file:', err);
    }
  }

  // --- Tables ---
  getTables(): Table[] {
    return this.data.tables.filter(t => t.status === 'active');
  }

  getTableById(id: string): Table | undefined {
    return this.data.tables.find(t => t._id === id);
  }

  // --- Availability Check ---
  getAvailableTables(date: string, requestedTime: string, guests: number): {
    table: Table;
    available: boolean;
    reason?: string;
    conflicts?: { code: string; startTime: string; endTime: string }[];
  }[] {
    const DINING_DURATION_MINUTES = 90; // Standard 1.5 hours reservation slot
    const reqStart = parseTimeToMinutes(requestedTime);
    const reqEnd = reqStart + DINING_DURATION_MINUTES;

    const activeReservationsOnDate = this.data.reservations.filter(
      r => r.date === date && r.status === 'confirmed'
    );

    return this.data.tables.map(table => {
      // 1. Capacity check
      if (table.capacity < guests) {
        return {
          table,
          available: false,
          reason: `Capacity (${table.capacity} guests) is less than required (${guests} guests)`
        };
      }

      // 2. Active status check
      if (table.status !== 'active') {
        return {
          table,
          available: false,
          reason: 'Table is temporarily unavailable for maintenance'
        };
      }

      // 3. Conflict / overlap check
      const tableBookings = activeReservationsOnDate.filter(r => r.tableId === table._id);
      const conflictingBookings = tableBookings.filter(booking => 
        checkTimeOverlap(booking.startMinutes, booking.endMinutes, reqStart, reqEnd)
      );

      if (conflictingBookings.length > 0) {
        return {
          table,
          available: false,
          reason: `Reserved from ${conflictingBookings[0].startTime} to ${conflictingBookings[0].endTime}`,
          conflicts: conflictingBookings.map(c => ({
            code: c.reservationCode,
            startTime: c.startTime,
            endTime: c.endTime
          }))
        };
      }

      return {
        table,
        available: true
      };
    });
  }

  // --- Reservations ---
  createReservation(params: {
    userId?: string;
    tableId: string;
    date: string;
    time: string;
    guests: number;
    name: string;
    email: string;
    phone: string;
    specialRequest?: string;
    occasion?: string;
  }): { success: boolean; reservation?: Reservation; error?: string } {
    const table = this.getTableById(params.tableId);
    if (!table) {
      return { success: false, error: 'Selected table does not exist.' };
    }

    if (table.capacity < params.guests) {
      return { success: false, error: `Table capacity (${table.capacity}) is too small for ${params.guests} guests.` };
    }

    const DINING_DURATION_MINUTES = 90;
    const reqStart = parseTimeToMinutes(params.time);
    const reqEnd = reqStart + DINING_DURATION_MINUTES;

    // Check double booking / conflicts
    const activeReservations = this.data.reservations.filter(
      r => r.date === params.date && r.tableId === params.tableId && r.status === 'confirmed'
    );

    const hasConflict = activeReservations.some(r =>
      checkTimeOverlap(r.startMinutes, r.endMinutes, reqStart, reqEnd)
    );

    if (hasConflict) {
      return { success: false, error: 'This table has just been reserved by another guest for this time window. Please select another table.' };
    }

    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const reservationCode = `AURA-${randomSuffix}`;
    const formattedEndTime = formatMinutesToTime(reqEnd);

    const newReservation: Reservation = {
      _id: `res-${Date.now()}-${randomSuffix}`,
      reservationCode,
      userId: params.userId,
      tableId: table._id,
      tableName: table.name,
      tableLocation: table.location,
      tableCapacity: table.capacity,
      date: params.date,
      startTime: params.time,
      endTime: formattedEndTime,
      startMinutes: reqStart,
      endMinutes: reqEnd,
      guests: params.guests,
      name: params.name.trim(),
      email: params.email.trim().toLowerCase(),
      phone: params.phone.trim(),
      specialRequest: params.specialRequest?.trim(),
      occasion: params.occasion,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    this.data.reservations.push(newReservation);
    this.saveData();

    return { success: true, reservation: newReservation };
  }

  getReservationById(id: string): Reservation | undefined {
    return this.data.reservations.find(r => r._id === id || r.reservationCode === id);
  }

  getReservationsByUser(userId?: string, email?: string): Reservation[] {
    return this.data.reservations.filter(r => {
      if (userId && r.userId === userId) return true;
      if (email && r.email.toLowerCase() === email.toLowerCase()) return true;
      return false;
    }).sort((a, b) => new Date(`${b.date}T12:00:00`).getTime() - new Date(`${a.date}T12:00:00`).getTime());
  }

  cancelReservation(id: string, requesterUserId?: string, requesterEmail?: string): { success: boolean; error?: string; reservation?: Reservation } {
    const res = this.data.reservations.find(r => r._id === id || r.reservationCode === id);
    if (!res) {
      return { success: false, error: 'Reservation not found.' };
    }

    // Ownership check
    if (requesterUserId && res.userId && res.userId !== requesterUserId) {
      return { success: false, error: 'Unauthorized to cancel this reservation.' };
    }
    if (requesterEmail && res.email.toLowerCase() !== requesterEmail.toLowerCase()) {
      return { success: false, error: 'Unauthorized: Email does not match reservation record.' };
    }

    if (res.status === 'cancelled') {
      return { success: false, error: 'Reservation is already cancelled.' };
    }

    res.status = 'cancelled';
    this.saveData();

    return { success: true, reservation: res };
  }

  // --- Users ---
  getUserByEmail(email: string): User | undefined {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  getUserById(id: string): User | undefined {
    return this.data.users.find(u => u._id === id);
  }

  createUser(user: Omit<User, '_id' | 'createdAt'>): User {
    const newUser: User = {
      _id: `usr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ...user,
      createdAt: new Date().toISOString()
    };
    this.data.users.push(newUser);
    this.saveData();
    return newUser;
  }
}

export const db = new Database();
