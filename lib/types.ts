export type Role = 'admin' | 'decorator' | 'storekeeper';

export type RequestStatus = 'pending' | 'preparing' | 'exited' | 'returned';

export type DamageType = 'total' | 'partial';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
}

export interface Permission {
  id: string;
  name: string;
  label: string;
}

export interface RoleDefinition {
  id: string;
  name: string;
  permissions: string[];
}

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  client: string;
  decoratorId: string;
  archived: boolean;
}

export interface Category {
  id: string;
  name: string;
}

export interface Item {
  id: string;
  name: string;
  code: string;
  categoryId: string;
  totalQuantity: number;
  availableQuantity: number;
  imageUrl?: string;
}

export interface RequestLine {
  itemId: string;
  quantity: number;
}

export interface RentalRequest {
  id: string;
  eventId: string;
  decoratorId: string;
  status: RequestStatus;
  items: RequestLine[];
  createdAt: string;
}

export interface ReturnRecord {
  requestId: string;
  returnedItems: RequestLine[];
  lostItems: RequestLine[];
  damagedItems: { itemId: string; quantity: number; damageType: DamageType }[];
}

export interface StocktakingLine {
  itemId: string;
  bookQuantity: number;
  actualQuantity: number;
}

export interface StocktakingSession {
  id: string;
  name: string;
  date: string;
  categoryId?: string;
  lines: StocktakingLine[];
  approved: boolean;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  target: string;
  createdAt: string;
}
