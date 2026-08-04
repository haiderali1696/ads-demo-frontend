// Auth Types
export type UserRole = 'Administrator' | 'Location Manager' | 'Road Crew' | 'Executive' | 'Member';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  location?: string;
  membershipTier?: MembershipTier;
  phoneNumber?: string;
  memberSince?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
  isLoading: boolean;
}

export interface DemoAccount {
  role: UserRole;
  title: string;
  email: string;
  name: string;
  description: string;
}

// Fleet Types
export type VehicleCategory = 'Supercars' | 'Grand Tourers' | 'Luxury SUVs' | 'Exotics' | 'Hybrids';

export type VehicleStatus = 'Available' | 'Reserved' | 'In-Use' | 'Maintenance' | 'Staging';

export interface VehicleHealth {
  tireHealth: number; // percentage
  fluidHealth: number; // percentage
  engineStatus: 'OPTIMAL' | 'SERVICE_REQUIRED' | 'WARNING';
  oilLevel: number; // percentage
  brakeWear: number; // percentage
  tirePressure: {
    frontRight: number;
    frontLeft: number;
    rearRight: number;
    rearLeft: number;
  };
}

export interface MaintenanceRecord {
  id: string;
  date: string;
  type: string;
  description: string;
  technician: string;
  cost?: number;
}

export interface Vehicle {
  id: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  category: VehicleCategory;
  color: string;
  colorName: string;
  hp: number;
  zeroToSixty: string;
  engine: string;
  topSpeed?: string;
  imageUrl: string;
  status: VehicleStatus;
  location: string;
  health: VehicleHealth;
  dailyRatePoints: number;
  nextReservationDate?: string;
  currentMember?: string;
  maintenanceHistory: MaintenanceRecord[];
}

// Reservation Types
export type ReservationStatus = 'Confirmed' | 'Pending Approval' | 'Out on Road' | 'Completed' | 'Cancelled' | 'Maintenance';

export interface Reservation {
  id: string;
  vehicleId: string;
  vehicleName: string;
  vehicleImage: string;
  memberId: string;
  memberName: string;
  memberTier: MembershipTier;
  memberAvatar?: string;
  startDate: string;
  endDate: string;
  pickupTime: string;
  returnTime: string;
  location: string;
  status: ReservationStatus;
  durationDays: number;
  specialRequests?: string;
  pointsCost: number;
  assignedCrew?: string;
}

// Member Types
export type MembershipTier = 'Executive' | 'Platinum' | 'Black' | 'Founder';

export interface DrivingRecord {
  totalEvents: number;
  annualMileage: number;
  allowedMileage: number;
  totalClubMileage: number;
  incidentsCount: number;
  lastDriveDate: string;
}

export interface MemberDocument {
  id: string;
  title: string;
  type: 'Driving Record' | 'Insurance Policy' | 'Membership Agreement' | 'ID Verification';
  fileUrl: string;
  updatedAt: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: MembershipTier;
  status: 'Active' | 'Inactive' | 'Pending';
  lastActive: string;
  avatar: string;
  memberSince: string;
  location: string;
  drivingHistory: DrivingRecord;
  documents: MemberDocument[];
  currentVehicleId?: string;
  currentVehicleName?: string;
}

// Operations Types
export type KanbanColumnId = 'Inspection' | 'Detailing' | 'Diagnostics' | 'Staging';

export interface OperationsTask {
  id: string;
  vin: string;
  vehicleId: string;
  vehicleName: string;
  vehicleImage: string;
  columnId: KanbanColumnId;
  statusText: string;
  progressPercent: number;
  assignedTo: string;
  urgent?: boolean;
}

export interface RoadCrewTask {
  id: string;
  title: string;
  type: 'Tire Service' | 'Transport' | 'Client Pickup' | 'Detailing' | 'Inspection' | 'Charging';
  location: string;
  assignedMember: string;
  assignee?: string;
  time: string;
  status: 'Pending' | 'In Progress' | 'Complete';
  vehicleName: string;
}

export interface PickupAlert {
  id: string;
  vehicleName: string;
  location: string;
  timeText: string;
  urgent?: boolean;
}

// Analytics Types
export interface SupercarDemand {
  id: string;
  name: string;
  imageUrl: string;
  percentage: number;
}

export interface MonthlyDemandPoint {
  month: string;
  Supercars: number;
  LuxurySUVs: number;
  SportsCars: number;
  Exotics: number;
}

export interface AnalyticsSummary {
  revenueYTD: string;
  totalRevenue: number;
  fleetUtilizationPercent: number;
  fleetUtilization: number;
  totalReservationsCount: number;
  totalReservations: number;
  memberRetentionRate: number;
  activeMembersCount: number;
  activeVehiclesCount: number;
  upcomingEventsCount: number;
  revenueGrowthPercent: number;
}

// Settings Types
export interface TeamMemberRole {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  accessTier: 'Full Access' | 'Limited' | 'Specific' | 'Administrator';
  status: boolean;
  avatar?: string;
}

export interface WorkspaceSettings {
  brandName: string;
  primaryDomain: string;
  brandColorHex: string;
  enablePublicProfile: boolean;
  enablePublicShowroom: boolean;
  emailAlerts: boolean;
  systemNotifications: boolean;
}

// AI Abstraction Types
export type AIProvider = 'Grok' | 'Gemini' | 'DeepSeek';

export interface AIAnalysisRequest {
  provider?: AIProvider;
  prompt: string;
  contextType: 'fleet_optimization' | 'member_concierge' | 'demand_forecast' | 'telemetry_diagnostics';
  payload?: any;
}

export interface AIAnalysisResponse {
  provider: AIProvider;
  summary: string;
  recommendations: string[];
  confidenceScore: number;
  generatedTimestamp: string;
}

export interface ADCNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'reservation' | 'vehicle' | 'maintenance' | 'member' | 'system';
  read: boolean;
  actionUrl?: string;
}

