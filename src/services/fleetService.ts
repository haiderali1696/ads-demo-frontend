import { Vehicle, VehicleCategory, VehicleStatus } from '../types';
import { MOCK_VEHICLES } from '../constants/mockData';

export class FleetService {
  private static vehicles: Vehicle[] = [...MOCK_VEHICLES];

  static async getVehicles(filters?: {
    category?: VehicleCategory | 'All';
    status?: VehicleStatus | 'All';
    search?: string;
    location?: string;
  }): Promise<Vehicle[]> {
    await new Promise((r) => setTimeout(r, 200));
    let list = [...this.vehicles];

    if (filters) {
      if (filters.category && filters.category !== 'All') {
        list = list.filter((v) => v.category === filters.category);
      }
      if (filters.status && filters.status !== 'All') {
        list = list.filter((v) => v.status === filters.status);
      }
      if (filters.location && filters.location !== 'All') {
        list = list.filter((v) => v.location === filters.location);
      }
      if (filters.search) {
        const query = filters.search.toLowerCase();
        list = list.filter(
          (v) =>
            v.make.toLowerCase().includes(query) ||
            v.model.toLowerCase().includes(query) ||
            v.color.toLowerCase().includes(query) ||
            v.vin.toLowerCase().includes(query)
        );
      }
    }
    return list;
  }

  static async getVehicleById(id: string): Promise<Vehicle | null> {
    await new Promise((r) => setTimeout(r, 150));
    return this.vehicles.find((v) => v.id === id) || null;
  }

  static async createVehicle(vehicleData: Omit<Vehicle, 'id' | 'health' | 'maintenanceHistory'>): Promise<Vehicle> {
    await new Promise((r) => setTimeout(r, 300));
    const newVehicle: Vehicle = {
      ...vehicleData,
      id: `v_${Date.now()}`,
      health: {
        tireHealth: 100,
        fluidHealth: 100,
        engineStatus: 'OPTIMAL',
        oilLevel: 100,
        brakeWear: 5,
        tirePressure: { frontRight: 32, frontLeft: 32, rearRight: 35, rearLeft: 35 }
      },
      maintenanceHistory: []
    };
    this.vehicles.unshift(newVehicle);
    return newVehicle;
  }

  static async updateVehicleStatus(id: string, status: VehicleStatus): Promise<Vehicle> {
    await new Promise((r) => setTimeout(r, 200));
    const vehicle = this.vehicles.find((v) => v.id === id);
    if (!vehicle) throw new Error('Vehicle not found');
    vehicle.status = status;
    return vehicle;
  }
}
