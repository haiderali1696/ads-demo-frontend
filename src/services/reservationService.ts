import { Reservation, ReservationStatus } from '../types';
import { MOCK_RESERVATIONS } from '../constants/mockData';

export class ReservationService {
  private static reservations: Reservation[] = [...MOCK_RESERVATIONS];

  static async getReservations(filters?: {
    status?: ReservationStatus | 'All';
    search?: string;
  }): Promise<Reservation[]> {
    await new Promise((r) => setTimeout(r, 200));
    let list = [...this.reservations];

    if (filters) {
      if (filters.status && filters.status !== 'All') {
        list = list.filter((r) => r.status === filters.status);
      }
      if (filters.search) {
        const q = filters.search.toLowerCase();
        list = list.filter(
          (r) =>
            r.vehicleName.toLowerCase().includes(q) ||
            r.memberName.toLowerCase().includes(q) ||
            r.id.toLowerCase().includes(q)
        );
      }
    }
    return list;
  }

  static async createReservation(data: Omit<Reservation, 'id' | 'status'>): Promise<Reservation> {
    await new Promise((r) => setTimeout(r, 300));
    const newRes: Reservation = {
      ...data,
      id: `res_${Date.now()}`,
      status: 'Pending Approval'
    };
    this.reservations.unshift(newRes);
    return newRes;
  }

  static async updateReservationStatus(id: string, status: ReservationStatus): Promise<Reservation> {
    await new Promise((r) => setTimeout(r, 200));
    const res = this.reservations.find((r) => r.id === id);
    if (!res) throw new Error('Reservation not found');
    res.status = status;
    return res;
  }
}
