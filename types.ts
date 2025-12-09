export enum UserRole {
  ADMIN = 'Administrator',
  FLEET_MANAGER = 'Fleet Manager',
  DRIVER = 'Driver',
  FINANCE = 'Finance Manager'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl: string;
}

export enum TripStatus {
  SCHEDULED = 'Scheduled',
  IN_TRANSIT = 'In Transit',
  COMPLETED = 'Completed',
  DELAYED = 'Delayed'
}

export enum AssetStatus {
  ACTIVE = 'Active',
  MAINTENANCE = 'Maintenance',
  IDLE = 'Idle'
}

export interface TemperatureLog {
  timestamp: string;
  value: number; // Celsius
  location?: { lat: number; lng: number };
}

export interface Truck {
  id: string;
  plateNumber: string;
  model: string;
  status: AssetStatus;
  currentFuelLevel: number; // Percentage
  totalMileage: number;
  lastMaintenance: string;
}

export interface Trip {
  id: string;
  manifestId: string;
  truckId: string;
  driverId: string;
  origin: string;
  destination: string;
  status: TripStatus;
  goodsType: string;
  targetTemp: number; // Target temperature in Celsius
  currentTemp: number;
  eta: string;
  logs: TemperatureLog[];
  fuelConsumption: number; // Liters so far
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  allowedRoles: UserRole[];
}