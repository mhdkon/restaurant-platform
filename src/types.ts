export type ReservationStatus =
  | "confirmed"
  | "pending"
  | "completed"
  | "cancelled";

export interface Reservation {
  id: number;
  customer: string;
  time: string;
  date: string;
  guests: number;
  table: string;
  status: ReservationStatus;
  phone: string;
  email: string;
  notes: string;
}

export interface Table {
  id: number;
  name: string;
  capacity: number;
  status: "available" | "reserved" | "occupied";
}

export interface Customer {
  id: number;
  name: string;
  phone: string;
  email: string;
  visits: number;
  lastVisit: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
}

// 👇 Nuevo tipo para empresas
export interface Company {
  id: string;
  name: string;
  slug: string;
  logo?: string;
}