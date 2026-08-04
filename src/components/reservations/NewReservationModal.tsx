import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Car, User, MapPin } from 'lucide-react';
import { ReservationService } from '../../services/reservationService';
import { MOCK_VEHICLES, MOCK_MEMBERS } from '../../constants/mockData';
import { useToast } from '../../contexts/ToastContext';

interface NewReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const NewReservationModal: React.FC<NewReservationModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { showToast } = useToast();
  const [vehicleId, setVehicleId] = useState(MOCK_VEHICLES[0].id);
  const [memberId, setMemberId] = useState(MOCK_MEMBERS[0].id);
  const [startDate, setStartDate] = useState('2024-11-01');
  const [endDate, setEndDate] = useState('2024-11-04');
  const [location, setLocation] = useState('Miami HQ');
  const [specialRequests, setSpecialRequests] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const selectedVehicle = MOCK_VEHICLES.find((v) => v.id === vehicleId) || MOCK_VEHICLES[0];
      const selectedMember = MOCK_MEMBERS.find((m) => m.id === memberId) || MOCK_MEMBERS[0];

      await ReservationService.createReservation({
        vehicleId,
        vehicleName: `${selectedVehicle.make} ${selectedVehicle.model}`,
        vehicleImage: selectedVehicle.imageUrl,
        memberId,
        memberName: selectedMember.name,
        memberTier: selectedMember.tier,
        memberAvatar: selectedMember.avatar,
        startDate,
        endDate,
        pickupTime: '09:00 AM',
        returnTime: '06:00 PM',
        location,
        durationDays: 3,
        specialRequests,
        pointsCost: selectedVehicle.dailyRatePoints * 3
      });

      showToast('Reservation Created', `Booked ${selectedVehicle.make} ${selectedVehicle.model} for ${selectedMember.name}`);
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      showToast('Booking Failed', 'Unable to complete reservation.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col text-zinc-100"
          >
            <div className="p-5 border-b border-zinc-900 bg-zinc-900/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-red-500" />
                <h3 className="font-bold font-heading text-lg text-white">New Luxury Vehicle Booking</h3>
              </div>
              <button onClick={onClose} className="p-1 rounded-lg text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBooking} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block text-zinc-400 font-semibold mb-1">Select Vehicle</label>
                <div className="relative">
                  <Car className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
                  <select
                    value={vehicleId}
                    onChange={(e) => setVehicleId(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
                  >
                    {MOCK_VEHICLES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.year} {v.make} {v.model} ({v.hp} HP) - {v.dailyRatePoints} pts/day
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-semibold mb-1">Select Member / Client</label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
                  <select
                    value={memberId}
                    onChange={(e) => setMemberId(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
                  >
                    {MOCK_MEMBERS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} [{m.tier} Tier]
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 font-semibold mb-1">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-semibold mb-1">Pickup / Delivery Hub</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-200 focus:outline-none focus:border-red-600"
                  >
                    <option value="Miami HQ">Miami HQ</option>
                    <option value="Beverly Hills">Beverly Hills</option>
                    <option value="New York HQ">New York HQ</option>
                    <option value="San Francisco">San Francisco</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 font-semibold mb-1">Concierge & Special Requests</label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="e.g. Airport delivery, track instructor, chilled beverages..."
                  className="w-full p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-red-600"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 text-white font-bold uppercase tracking-wider shadow-lg"
                >
                  {loading ? 'Confirming...' : 'Confirm Reservation'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
