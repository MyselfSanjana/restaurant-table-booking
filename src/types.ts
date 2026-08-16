export interface MenuItem {
  id: string;
  name: string;
  category: 'Starters' | 'Main Course' | 'Breads' | 'Desserts' | 'Beverages';
  description: string;
  price: number;
  image: string;
  tags?: string[];
  isChefSpecial?: boolean;
  calories?: string;
  dietary?: 'Vegetarian' | 'Gluten-Free' | 'Vegan' | 'Chef Specialty';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Ambience' | 'Food' | 'Interior' | 'Outdoor' | string;
  image: string;
  description: string;
}

export interface TableItem {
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

export interface TableAvailability {
  table: TableItem;
  available: boolean;
  reason?: string;
  conflicts?: { code: string; startTime: string; endTime: string }[];
}

export interface ReservationRecord {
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
  guests: number;
  name: string;
  email: string;
  phone: string;
  specialRequest?: string;
  occasion?: string;
  status: 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  phone?: string;
}
