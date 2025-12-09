import { Trip, TripStatus, UserRole, Truck, AssetStatus } from '../types';

export const MOCK_TRUCKS: Truck[] = [
  { id: 'TRK-001', plateNumber: 'B 9281 XA', model: 'Hino 500 Refrigerator', status: AssetStatus.ACTIVE, currentFuelLevel: 65, totalMileage: 45020, lastMaintenance: '2023-10-15' },
  { id: 'TRK-002', plateNumber: 'B 1123 ZT', model: 'Isuzu Giga Cold', status: AssetStatus.MAINTENANCE, currentFuelLevel: 12, totalMileage: 89000, lastMaintenance: '2023-09-01' },
  { id: 'TRK-003', plateNumber: 'D 8822 OP', model: 'Mitsubishi Fuso FN', status: AssetStatus.ACTIVE, currentFuelLevel: 88, totalMileage: 12500, lastMaintenance: '2023-11-02' },
];

// Helper to generate some sensor logs
const generateLogs = (baseTemp: number, count: number, isAnomaly: boolean) => {
  const logs = [];
  const now = new Date();
  for (let i = count; i > 0; i--) {
    const time = new Date(now.getTime() - i * 30 * 60000); // every 30 mins
    let val = baseTemp + (Math.random() * 2 - 1);
    
    // Inject anomaly in the middle if requested
    if (isAnomaly && i > 5 && i < 10) {
      val += 6.5; // Spike
    }

    logs.push({
      timestamp: time.toISOString(),
      value: parseFloat(val.toFixed(1)),
      location: { lat: -6.2 + (Math.random() * 0.1), lng: 106.8 + (Math.random() * 0.1) }
    });
  }
  return logs;
};

export const MOCK_TRIPS: Trip[] = [
  {
    id: 'TRIP-2023-881',
    manifestId: 'MNF-5521',
    truckId: 'TRK-001',
    driverId: 'DRV-001',
    origin: 'Jakarta Distribution Center',
    destination: 'Surabaya Cold Storage',
    status: TripStatus.IN_TRANSIT,
    goodsType: 'Frozen Wagyu Beef',
    targetTemp: -18,
    currentTemp: -17.5,
    eta: '2023-11-15T14:00:00Z',
    fuelConsumption: 120,
    logs: generateLogs(-18, 20, false)
  },
  {
    id: 'TRIP-2023-885',
    manifestId: 'MNF-5525',
    truckId: 'TRK-003',
    driverId: 'DRV-003',
    origin: 'Bandung Farm',
    destination: 'Jakarta Soekarno-Hatta Cargo',
    status: TripStatus.IN_TRANSIT,
    goodsType: 'Fresh Vaccines (Pharma)',
    targetTemp: 4,
    currentTemp: 8.2, // WARNING: High temp
    eta: '2023-11-14T09:30:00Z',
    fuelConsumption: 45,
    logs: generateLogs(4, 15, true) // Contains anomaly
  }
];

export const CURRENT_USER = {
  id: 'USR-001',
  name: 'Prof. Anderson',
  role: UserRole.FLEET_MANAGER,
  avatarUrl: 'https://picsum.photos/100/100'
};