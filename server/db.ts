import mongoose, { Model } from 'mongoose';
import { randomUUID } from 'crypto';

export interface Table {
  _id: string;
  tableNumber: number;
  name: string;
  capacity: number;
  minGuests: number;
  location:
    | 'Main Dining Room'
    | 'Courtyard Patio'
    | 'Window Side'
    | 'Private Dining Area'
    | 'Garden Terrace'
    | 'Lounge Area'
    | string;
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
  date: string;
  startTime: string;
  endTime: string;
  startMinutes: number;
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

const tableSchema = new mongoose.Schema<Table>(
  {
    _id: { type: String, required: true },
    tableNumber: { type: Number, required: true },
    name: { type: String, required: true },
    capacity: { type: Number, required: true },
    minGuests: { type: Number, required: true },
    location: { type: String, required: true },
    shape: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, required: true },
  },
  {
    _id: false,
    versionKey: false,
  }
);

const reservationSchema = new mongoose.Schema<Reservation>(
  {
    _id: { type: String, required: true },
    reservationCode: {
      type: String,
      required: true,
      unique: true,
    },
    userId: { type: String },
    tableId: { type: String, required: true },
    tableName: { type: String, required: true },
    tableLocation: { type: String, required: true },
    tableCapacity: { type: Number, required: true },
    date: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    startMinutes: { type: Number, required: true },
    endMinutes: { type: Number, required: true },
    guests: { type: Number, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    specialRequest: { type: String },
    occasion: { type: String },
    status: { type: String, required: true },
    createdAt: { type: String, required: true },
  },
  {
    _id: false,
    versionKey: false,
  }
);

const userSchema = new mongoose.Schema<User>(
  {
    _id: { type: String, required: true },
    name: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    phone: { type: String },
    createdAt: { type: String, required: true },
  },
  {
    _id: false,
    versionKey: false,
  }
);

const TableModel: Model<Table> =
  (mongoose.models.Table as Model<Table>) ||
  mongoose.model<Table>('Table', tableSchema);

const ReservationModel: Model<Reservation> =
  (mongoose.models.Reservation as Model<Reservation>) ||
  mongoose.model<Reservation>('Reservation', reservationSchema);

const UserModel: Model<User> =
  (mongoose.models.User as Model<User>) ||
  mongoose.model<User>('User', userSchema);

const INITIAL_TABLES: Table[] = [
  {
    _id: 'tbl-1',
    tableNumber: 1,
    name: 'Window Table 1',
    capacity: 2,
    minGuests: 1,
    location: 'Window Side',
    shape: 'round',
    description:
      'Quiet table by the large glass windows with garden views.',
    status: 'active',
  },
  {
    _id: 'tbl-2',
    tableNumber: 2,
    name: 'Window Table 2',
    capacity: 2,
    minGuests: 1,
    location: 'Window Side',
    shape: 'round',
    description:
      'Comfortable booth by the window with warm ambient lighting.',
    status: 'active',
  },
  {
    _id: 'tbl-3',
    tableNumber: 3,
    name: 'Courtyard Patio 1',
    capacity: 2,
    minGuests: 1,
    location: 'Courtyard Patio',
    shape: 'square',
    description:
      'Open-air patio table for pleasant evening dining.',
    status: 'active',
  },
  {
    _id: 'tbl-4',
    tableNumber: 4,
    name: 'Courtyard Patio 2',
    capacity: 4,
    minGuests: 2,
    location: 'Courtyard Patio',
    shape: 'square',
    description:
      'Spacious patio table under the evening sky, perfect for dinner.',
    status: 'active',
  },
  {
    _id: 'tbl-5',
    tableNumber: 5,
    name: 'Main Dining 1',
    capacity: 4,
    minGuests: 2,
    location: 'Main Dining Room',
    shape: 'round',
    description:
      'Central dining room seating with views of the open kitchen.',
    status: 'active',
  },
  {
    _id: 'tbl-6',
    tableNumber: 6,
    name: 'Main Dining 2',
    capacity: 4,
    minGuests: 2,
    location: 'Main Dining Room',
    shape: 'square',
    description:
      'Comfortable cushioned booth table in our main dining area.',
    status: 'active',
  },
  {
    _id: 'tbl-7',
    tableNumber: 7,
    name: 'Family Booth',
    capacity: 6,
    minGuests: 3,
    location: 'Main Dining Room',
    shape: 'rectangle',
    description:
      'Spacious dining booth suited for family dinners and group get-togethers.',
    status: 'active',
  },
  {
    _id: 'tbl-8',
    tableNumber: 8,
    name: 'Garden Terrace',
    capacity: 6,
    minGuests: 3,
    location: 'Garden Terrace',
    shape: 'rectangle',
    description:
      'Covered terrace seating overlooking the outdoor greenery.',
    status: 'active',
  },
  {
    _id: 'tbl-9',
    tableNumber: 9,
    name: 'Private Dining 1',
    capacity: 6,
    minGuests: 4,
    location: 'Private Dining Area',
    shape: 'round',
    description:
      'Private dining room suited for intimate family gatherings or celebrations.',
    status: 'active',
  },
  {
    _id: 'tbl-10',
    tableNumber: 10,
    name: 'Private Dining 2',
    capacity: 8,
    minGuests: 5,
    location: 'Private Dining Area',
    shape: 'rectangle',
    description:
      'Spacious private dining room with dedicated table service.',
    status: 'active',
  },
  {
    _id: 'tbl-11',
    tableNumber: 11,
    name: 'Large Group Table',
    capacity: 10,
    minGuests: 6,
    location: 'Main Dining Room',
    shape: 'rectangle',
    description:
      'Long dining table ideal for celebrations and group gatherings.',
    status: 'active',
  },
  {
    _id: 'tbl-12',
    tableNumber: 12,
    name: 'Lounge Table',
    capacity: 2,
    minGuests: 1,
    location: 'Lounge Area',
    shape: 'round',
    description:
      'Casual table in the lounge area, close to our beverage and mocktail bar.',
    status: 'active',
  },
];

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

export function checkTimeOverlap(
  start1: number,
  end1: number,
  start2: number,
  end2: number
): boolean {
  return Math.max(start1, start2) < Math.min(end1, end2);
}

class Database {
  async connect(): Promise<void> {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error('MONGODB_URI is not configured.');
    }

    if (mongoose.connection.readyState === 1) {
      return;
    }

    await mongoose.connect(mongoUri);

    console.log('[Aura Dining] MongoDB connected successfully');

    await this.seedDatabase();
  }

  private async seedDatabase(): Promise<void> {
    const tableCount = await TableModel.countDocuments();

    if (tableCount === 0) {
      await TableModel.insertMany(INITIAL_TABLES);
      console.log('[Aura Dining] Initial tables seeded');
    }

    const reservationCount = await ReservationModel.countDocuments();

    if (reservationCount === 0) {
      const sampleReservations: Reservation[] = [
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
          specialRequest:
            'Anniversary celebration. Would appreciate a quiet courtyard table.',
          occasion: 'Anniversary',
          status: 'confirmed',
          createdAt: new Date().toISOString(),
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
          createdAt: new Date().toISOString(),
        },
      ];

      await ReservationModel.insertMany(sampleReservations);
      console.log('[Aura Dining] Sample reservations seeded');
    }
  }

  // ---------- TABLES ----------

  async getTables(): Promise<Table[]> {
    const tables = await TableModel.find({ status: 'active' })
      .sort({ tableNumber: 1 })
      .lean();

    return tables as unknown as Table[];
  }

  async getTableById(id: string): Promise<Table | undefined> {
    const table = await TableModel.findOne({ _id: id }).lean();

    return table ? (table as unknown as Table) : undefined;
  }

  // ---------- AVAILABILITY ----------

  async getAvailableTables(
    date: string,
    requestedTime: string,
    guests: number
  ): Promise<
    {
      table: Table;
      available: boolean;
      reason?: string;
      conflicts?: {
        code: string;
        startTime: string;
        endTime: string;
      }[];
    }[]
  > {
    const DINING_DURATION_MINUTES = 90;
    const reqStart = parseTimeToMinutes(requestedTime);
    const reqEnd = reqStart + DINING_DURATION_MINUTES;

    const tables = await this.getTables();

    const activeReservations =
      (await ReservationModel.find({
        date,
        status: 'confirmed',
      }).lean()) as unknown as Reservation[];

    return tables.map((table) => {
      if (table.capacity < guests) {
        return {
          table,
          available: false,
          reason: `Capacity (${table.capacity} guests) is less than required (${guests} guests)`,
        };
      }

      if (table.status !== 'active') {
        return {
          table,
          available: false,
          reason: 'Table is temporarily unavailable for maintenance',
        };
      }

      const tableBookings = activeReservations.filter(
        (reservation) => reservation.tableId === table._id
      );

      const conflictingBookings = tableBookings.filter((booking) =>
        checkTimeOverlap(
          booking.startMinutes,
          booking.endMinutes,
          reqStart,
          reqEnd
        )
      );

      if (conflictingBookings.length > 0) {
        return {
          table,
          available: false,
          reason: `Reserved from ${conflictingBookings[0].startTime} to ${conflictingBookings[0].endTime}`,
          conflicts: conflictingBookings.map((booking) => ({
            code: booking.reservationCode,
            startTime: booking.startTime,
            endTime: booking.endTime,
          })),
        };
      }

      return {
        table,
        available: true,
      };
    });
  }

  // ---------- RESERVATIONS ----------

  async createReservation(params: {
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
  }): Promise<{
    success: boolean;
    reservation?: Reservation;
    error?: string;
  }> {
    const table = await this.getTableById(params.tableId);

    if (!table) {
      return {
        success: false,
        error: 'Selected table does not exist.',
      };
    }

    if (table.capacity < params.guests) {
      return {
        success: false,
        error: `Table capacity (${table.capacity}) is too small for ${params.guests} guests.`,
      };
    }

    const DINING_DURATION_MINUTES = 90;
    const reqStart = parseTimeToMinutes(params.time);
    const reqEnd = reqStart + DINING_DURATION_MINUTES;

    const activeReservations =
      (await ReservationModel.find({
        date: params.date,
        tableId: params.tableId,
        status: 'confirmed',
      }).lean()) as unknown as Reservation[];

    const hasConflict = activeReservations.some((reservation) =>
      checkTimeOverlap(
        reservation.startMinutes,
        reservation.endMinutes,
        reqStart,
        reqEnd
      )
    );

    if (hasConflict) {
      return {
        success: false,
        error:
          'This table has just been reserved by another guest for this time window. Please select another table.',
      };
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
      createdAt: new Date().toISOString(),
    };

    await ReservationModel.create(newReservation);

    return {
      success: true,
      reservation: newReservation,
    };
  }

  async getReservationById(
    id: string
  ): Promise<Reservation | undefined> {
    const reservation = await ReservationModel.findOne({
      $or: [{ _id: id }, { reservationCode: id }],
    }).lean();

    return reservation
      ? (reservation as unknown as Reservation)
      : undefined;
  }

  async getReservationsByUser(
    userId?: string,
    email?: string
  ): Promise<Reservation[]> {
    const conditions: Record<string, string>[] = [];

    if (userId) {
      conditions.push({ userId });
    }

    if (email) {
      conditions.push({ email: email.toLowerCase() });
    }

    if (conditions.length === 0) {
      return [];
    }

    const reservations = await ReservationModel.find({
      $or: conditions,
    })
      .sort({ date: -1 })
      .lean();

    return reservations as unknown as Reservation[];
  }

  async cancelReservation(
    id: string,
    requesterUserId?: string,
    requesterEmail?: string
  ): Promise<{
    success: boolean;
    error?: string;
    reservation?: Reservation;
  }> {
    const reservation = await this.getReservationById(id);

    if (!reservation) {
      return {
        success: false,
        error: 'Reservation not found.',
      };
    }

    if (
      requesterUserId &&
      reservation.userId &&
      reservation.userId !== requesterUserId
    ) {
      return {
        success: false,
        error: 'Unauthorized to cancel this reservation.',
      };
    }

    if (
      requesterEmail &&
      reservation.email.toLowerCase() !== requesterEmail.toLowerCase()
    ) {
      return {
        success: false,
        error: 'Unauthorized: Email does not match reservation record.',
      };
    }

    if (reservation.status === 'cancelled') {
      return {
        success: false,
        error: 'Reservation is already cancelled.',
      };
    }

    await ReservationModel.updateOne(
      { _id: reservation._id },
      { $set: { status: 'cancelled' } }
    );

    const updatedReservation: Reservation = {
      ...reservation,
      status: 'cancelled',
    };

    return {
      success: true,
      reservation: updatedReservation,
    };
  }

  // ---------- USERS ----------

  async getUserByEmail(email: string): Promise<User | undefined> {
    const user = await UserModel.findOne({
      email: email.trim().toLowerCase(),
    }).lean();

    return user ? (user as unknown as User) : undefined;
  }

  async getUserById(id: string): Promise<User | undefined> {
    const user = await UserModel.findOne({
      _id: id,
    }).lean();

    return user ? (user as unknown as User) : undefined;
  }

  async createUser(
    user: Omit<User, '_id' | 'createdAt'>
  ): Promise<User> {
    const newUser: User = {
      _id: `usr-${randomUUID()}`,
      ...user,
      email: user.email.trim().toLowerCase(),
      createdAt: new Date().toISOString(),
    };

    await UserModel.create(newUser);

    return newUser;
  }
}

export const db = new Database();

export async function connectDatabase(): Promise<void> {
  await db.connect();
}