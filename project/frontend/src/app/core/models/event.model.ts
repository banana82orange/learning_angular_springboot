export interface Event {
  id: string;
  title: string;
  artist: string;
  genre: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  price: number;
  image: string;
  featured?: boolean;
  tags?: string[];
}

export type SeatStatus = 'available' | 'reserved' | 'sold' | 'selected';

export interface Seat {
  id: string;
  row: number;
  col: number;
  status: SeatStatus;
  price: number;
  section: string;
}

export interface Booking {
  id: string;
  customer: string;
  email: string;
  initials: string;
  avatarColor: string;
  eventSeries: string;
  purchaseDate: string;
  quantity: number;
  amount: number;
  paymentStatus: 'confirmed' | 'pending' | 'cancelled';
}

export interface StatCard {
  icon: string;
  label: string;
  value: string;
  trend: string;
  trendPositive: boolean;
  badge?: string;
}

export interface RevenueData {
  month: string;
  value: number;
}
