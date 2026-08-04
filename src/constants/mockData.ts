import {
  User,
  Vehicle,
  Reservation,
  Member,
  OperationsTask,
  RoadCrewTask,
  PickupAlert,
  SupercarDemand,
  MonthlyDemandPoint,
  AnalyticsSummary,
  TeamMemberRole,
  WorkspaceSettings,
  DemoAccount
} from '../types';

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: 'Administrator',
    title: 'Administrator',
    email: 'admin@andersondriveclub.com',
    name: 'Emily White',
    description: 'Full workspace governance, permissions, and system administration'
  },
  {
    role: 'Location Manager',
    title: 'Location Manager',
    email: 'manager@andersondriveclub.com',
    name: 'Sarah Davis',
    description: 'Location fleet dispatch, staging schedules, and regional operations'
  },
  {
    role: 'Road Crew',
    title: 'Road Crew',
    email: 'roadcrew@andersondriveclub.com',
    name: 'Mike Brown',
    description: 'Vehicle detailing, pre-trip inspections, transport, and delivery'
  },
  {
    role: 'Executive',
    title: 'Executive',
    email: 'executive@andersondriveclub.com',
    name: 'John Smith',
    description: 'High-tier member access, executive dashboards, priority bookings'
  }
];

export const MOCK_CURRENT_USER: User = {
  id: 'usr_exec_01',
  name: 'John Smith',
  email: 'executive@andersondriveclub.com',
  role: 'Executive',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  location: 'Miami HQ',
  membershipTier: 'Executive',
  phoneNumber: '+1 (305) 888-2910',
  memberSince: '2020'
};

export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 'v_sf90_01',
    vin: 'ZFF89R3S1782',
    make: 'Ferrari',
    model: 'SF90 Stradale',
    year: 2024,
    category: 'Supercars',
    color: 'Rosso Corsa',
    colorName: 'Rosso Corsa',
    hp: 986,
    zeroToSixty: '2.5s',
    engine: '4.0L Twin-Turbo V8 Hybrid',
    topSpeed: '211 mph',
    imageUrl: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1000',
    status: 'In-Use',
    location: 'Miami HQ',
    dailyRatePoints: 450,
    nextReservationDate: 'Nov 02',
    currentMember: 'John Smith',
    health: {
      tireHealth: 95,
      fluidHealth: 98,
      engineStatus: 'OPTIMAL',
      oilLevel: 100,
      brakeWear: 15,
      tirePressure: { frontRight: 32, frontLeft: 32, rearRight: 35, rearLeft: 35 }
    },
    maintenanceHistory: [
      { id: 'm1', date: '2024-02-17', type: 'Annual Service', description: 'Fluid replacement & telemetry recalibration', technician: 'Ferrari Master Tech' },
      { id: 'm2', date: '2024-05-23', type: 'Tire Refresh', description: 'Pirelli P Zero Corsa set replaced', technician: 'ADC Road Crew' }
    ]
  },
  {
    id: 'v_aventador_02',
    vin: 'ZH329A88129S',
    make: 'Lamborghini',
    model: 'Aventador SVJ',
    year: 2023,
    category: 'Supercars',
    color: 'Matte Gray',
    colorName: 'Grigio Titans',
    hp: 770,
    zeroToSixty: '2.8s',
    engine: '6.5L Naturally Aspirated V12',
    topSpeed: '217 mph',
    imageUrl: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=1000',
    status: 'Available',
    location: 'Beverly Hills',
    dailyRatePoints: 480,
    nextReservationDate: 'Nov 05',
    health: {
      tireHealth: 92,
      fluidHealth: 96,
      engineStatus: 'OPTIMAL',
      oilLevel: 98,
      brakeWear: 18,
      tirePressure: { frontRight: 33, frontLeft: 33, rearRight: 36, rearLeft: 36 }
    },
    maintenanceHistory: [
      { id: 'm3', date: '2024-03-10', type: 'Brake Inspection', description: 'Carbon ceramic disc wear analysis pass', technician: 'Lamborghini Certified' }
    ]
  },
  {
    id: 'v_mclaren720s_03',
    vin: 'SBM12A43099X',
    make: 'McLaren',
    model: '720S',
    year: 2024,
    category: 'Supercars',
    color: 'Papaya Spark',
    colorName: 'Papaya Spark',
    hp: 755,
    zeroToSixty: '2.7s',
    engine: '4.0L Twin-Turbo V8',
    topSpeed: '212 mph',
    imageUrl: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=1000',
    status: 'Available',
    location: 'Miami HQ',
    dailyRatePoints: 420,
    nextReservationDate: 'Nov 08',
    health: {
      tireHealth: 88,
      fluidHealth: 92,
      engineStatus: 'OPTIMAL',
      oilLevel: 95,
      brakeWear: 22,
      tirePressure: { frontRight: 31, frontLeft: 31, rearRight: 34, rearLeft: 34 }
    },
    maintenanceHistory: []
  },
  {
    id: 'v_porsche911gt3_04',
    vin: '4J8893A90111',
    make: 'Porsche',
    model: '911 GT3 RS',
    year: 2023,
    category: 'Supercars',
    color: 'GT Silver',
    colorName: 'GT Silver Metallic',
    hp: 518,
    zeroToSixty: '3.0s',
    engine: '4.0L Flat-6',
    topSpeed: '184 mph',
    imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1000',
    status: 'Maintenance',
    location: 'Miami HQ',
    dailyRatePoints: 380,
    nextReservationDate: 'Nov 12',
    health: {
      tireHealth: 70,
      fluidHealth: 85,
      engineStatus: 'SERVICE_REQUIRED',
      oilLevel: 80,
      brakeWear: 35,
      tirePressure: { frontRight: 30, frontLeft: 30, rearRight: 33, rearLeft: 33 }
    },
    maintenanceHistory: [
      { id: 'm4', date: '2024-06-01', type: 'Track Prep Inspection', description: 'Suspension setup alignment for Road Crew track day', technician: 'Porsche Motorsport Tech' }
    ]
  },
  {
    id: 'v_aston_dbs_05',
    vin: 'SCF882A00911',
    make: 'Aston Martin',
    model: 'DBS Superleggera',
    year: 2023,
    category: 'Grand Tourers',
    color: 'Hyper Red',
    colorName: 'Hyper Red',
    hp: 715,
    zeroToSixty: '3.4s',
    engine: '5.2L Twin-Turbo V12',
    topSpeed: '211 mph',
    imageUrl: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1000',
    status: 'Reserved',
    location: 'New York HQ',
    dailyRatePoints: 400,
    nextReservationDate: 'Oct 31',
    health: {
      tireHealth: 94,
      fluidHealth: 97,
      engineStatus: 'OPTIMAL',
      oilLevel: 100,
      brakeWear: 12,
      tirePressure: { frontRight: 32, frontLeft: 32, rearRight: 35, rearLeft: 35 }
    },
    maintenanceHistory: []
  },
  {
    id: 'v_bugatti_chiron_06',
    vin: 'VF8839210088',
    make: 'Bugatti',
    model: 'Chiron Pur Sport',
    year: 2024,
    category: 'Exotics',
    color: 'Blue Carbon',
    colorName: 'French Racing Blue / Exposed Carbon',
    hp: 1578,
    zeroToSixty: '2.3s',
    engine: '8.0L Quad-Turbo W16',
    topSpeed: '217 mph',
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000',
    status: 'Reserved',
    location: 'Beverly Hills',
    dailyRatePoints: 1200,
    nextReservationDate: 'Nov 01',
    health: {
      tireHealth: 98,
      fluidHealth: 99,
      engineStatus: 'OPTIMAL',
      oilLevel: 100,
      brakeWear: 8,
      tirePressure: { frontRight: 34, frontLeft: 34, rearRight: 38, rearLeft: 38 }
    },
    maintenanceHistory: []
  },
  {
    id: 'v_ferrari_f8_07',
    vin: 'ZFF82A900821',
    make: 'Ferrari',
    model: 'F8 Tributo',
    year: 2022,
    category: 'Supercars',
    color: 'Rosso Corsa',
    colorName: 'Rosso Corsa',
    hp: 710,
    zeroToSixty: '2.9s',
    engine: '3.9L Twin-Turbo V8',
    topSpeed: '211 mph',
    imageUrl: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1000',
    status: 'Available',
    location: 'Miami HQ',
    dailyRatePoints: 390,
    nextReservationDate: 'Oct 29',
    health: {
      tireHealth: 90,
      fluidHealth: 95,
      engineStatus: 'OPTIMAL',
      oilLevel: 96,
      brakeWear: 20,
      tirePressure: { frontRight: 32, frontLeft: 32, rearRight: 35, rearLeft: 35 }
    },
    maintenanceHistory: []
  },
  {
    id: 'v_lambo_huracan_08',
    vin: 'ZH338A991201',
    make: 'Lamborghini',
    model: 'Huracán Evo',
    year: 2023,
    category: 'Supercars',
    color: 'Verde Mantis',
    colorName: 'Verde Mantis',
    hp: 631,
    zeroToSixty: '2.9s',
    engine: '5.2L Naturally Aspirated V10',
    topSpeed: '202 mph',
    imageUrl: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1000',
    status: 'In-Use',
    location: 'Beverly Hills',
    dailyRatePoints: 360,
    nextReservationDate: 'Oct 30',
    currentMember: 'Sarah Chen',
    health: {
      tireHealth: 86,
      fluidHealth: 93,
      engineStatus: 'OPTIMAL',
      oilLevel: 92,
      brakeWear: 24,
      tirePressure: { frontRight: 31, frontLeft: 31, rearRight: 34, rearLeft: 34 }
    },
    maintenanceHistory: []
  }
];

export const MOCK_RESERVATIONS: Reservation[] = [
  {
    id: 'res_101',
    vehicleId: 'v_sf90_01',
    vehicleName: 'Ferrari SF90 Stradale',
    vehicleImage: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=400',
    memberId: 'usr_exec_01',
    memberName: 'John Smith',
    memberTier: 'Executive',
    memberAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    startDate: '2024-10-27',
    endDate: '2024-10-30',
    pickupTime: '09:00 AM',
    returnTime: '06:00 PM',
    location: 'ADC HQ Miami',
    status: 'Confirmed',
    durationDays: 4,
    specialRequests: 'Chauffeur transport to airport & track telemetry logging enabled',
    pointsCost: 1800,
    assignedCrew: 'Mike Brown'
  },
  {
    id: 'res_102',
    vehicleId: 'v_lambo_huracan_08',
    vehicleName: 'Lamborghini Huracán Evo',
    vehicleImage: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=400',
    memberId: 'usr_mem_02',
    memberName: 'Sarah Chen',
    memberTier: 'Platinum',
    memberAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    startDate: '2024-11-01',
    endDate: '2024-11-04',
    pickupTime: '10:00 AM',
    returnTime: '05:00 PM',
    location: 'Beverly Hills',
    status: 'Pending Approval',
    durationDays: 4,
    specialRequests: 'Concierge drop-off at Montage Beverly Hills',
    pointsCost: 1440
  },
  {
    id: 'res_103',
    vehicleId: 'v_porsche911gt3_04',
    vehicleName: 'Porsche 911 GT3 RS',
    vehicleImage: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=400',
    memberId: 'usr_mem_03',
    memberName: 'Michael Lee',
    memberTier: 'Black',
    memberAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    startDate: '2024-10-30',
    endDate: '2024-11-02',
    pickupTime: '08:30 AM',
    returnTime: '04:00 PM',
    location: 'Miami HQ',
    status: 'Maintenance',
    durationDays: 3,
    specialRequests: 'Pre-trip track inspection required',
    pointsCost: 1140
  },
  {
    id: 'res_104',
    vehicleId: 'v_mclaren720s_03',
    vehicleName: 'McLaren 720S',
    vehicleImage: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=400',
    memberId: 'usr_mem_04',
    memberName: 'Corporate VIP (TechCorp)',
    memberTier: 'Founder',
    startDate: '2024-11-05',
    endDate: '2024-11-07',
    pickupTime: '09:00 AM',
    returnTime: '06:00 PM',
    location: 'New York HQ',
    status: 'Pending Approval',
    durationDays: 3,
    specialRequests: 'Corporate event package with 3 supercars staging',
    pointsCost: 2500
  }
];

export const MOCK_MEMBERS: Member[] = [
  {
    id: 'usr_exec_01',
    name: 'John Thompson',
    email: 'j.thompson@andersondriveclub.com',
    phone: '+1 (305) 991-0022',
    tier: 'Executive',
    status: 'Active',
    lastActive: 'Today',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    memberSince: '2020',
    location: 'Miami HQ',
    drivingHistory: {
      totalEvents: 45,
      annualMileage: 8500,
      allowedMileage: 12000,
      totalClubMileage: 45000,
      incidentsCount: 0,
      lastDriveDate: '07/20/2024'
    },
    documents: [
      { id: 'doc1', title: 'Custom Driving Record', type: 'Driving Record', fileUrl: '#', updatedAt: '2024-01-15' },
      { id: 'doc2', title: 'Insurance Policy ($5M Umbrella)', type: 'Insurance Policy', fileUrl: '#', updatedAt: '2024-03-20' },
      { id: 'doc3', title: 'Executive Membership Agreement', type: 'Membership Agreement', fileUrl: '#', updatedAt: '2020-05-10' }
    ],
    currentVehicleId: 'v_sf90_01',
    currentVehicleName: 'Ferrari SF90 Stradale'
  },
  {
    id: 'usr_mem_02',
    name: 'K. Patel',
    email: 'k.patel@andersonclub.com',
    phone: '+1 (310) 441-9021',
    tier: 'Platinum',
    status: 'Active',
    lastActive: 'Yesterday',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250',
    memberSince: '2021',
    location: 'Beverly Hills',
    drivingHistory: {
      totalEvents: 32,
      annualMileage: 6200,
      allowedMileage: 10000,
      totalClubMileage: 28000,
      incidentsCount: 0,
      lastDriveDate: '07/18/2024'
    },
    documents: [
      { id: 'doc4', title: 'Insurance Policy', type: 'Insurance Policy', fileUrl: '#', updatedAt: '2024-02-10' }
    ]
  },
  {
    id: 'usr_mem_03',
    name: 'A. Orila',
    email: 'a.orila@andersonclub.com',
    phone: '+1 (212) 880-1199',
    tier: 'Executive',
    status: 'Active',
    lastActive: 'Today',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    memberSince: '2020',
    location: 'New York HQ',
    drivingHistory: {
      totalEvents: 50,
      annualMileage: 9100,
      allowedMileage: 12000,
      totalClubMileage: 52000,
      incidentsCount: 0,
      lastDriveDate: '07/21/2024'
    },
    documents: []
  },
  {
    id: 'usr_mem_04',
    name: 'F. Genti',
    email: 'f.genti@andersonclub.com',
    phone: '+1 (305) 772-0091',
    tier: 'Platinum',
    status: 'Active',
    lastActive: '2 Days Ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    memberSince: '2022',
    location: 'Miami HQ',
    drivingHistory: {
      totalEvents: 24,
      annualMileage: 4800,
      allowedMileage: 10000,
      totalClubMileage: 19000,
      incidentsCount: 0,
      lastDriveDate: '07/15/2024'
    },
    documents: []
  },
  {
    id: 'usr_mem_05',
    name: 'Michael Chen',
    email: 'm.chen@andersonclub.com',
    phone: '+1 (415) 890-3311',
    tier: 'Black',
    status: 'Active',
    lastActive: 'Today',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    memberSince: '2019',
    location: 'San Francisco',
    drivingHistory: {
      totalEvents: 68,
      annualMileage: 11200,
      allowedMileage: 15000,
      totalClubMileage: 74000,
      incidentsCount: 0,
      lastDriveDate: '07/20/2024'
    },
    documents: [
      { id: 'doc5', title: 'Custom Driving Record', type: 'Driving Record', fileUrl: '#', updatedAt: '2024-04-01' },
      { id: 'doc6', title: 'Insurance Policy', type: 'Insurance Policy', fileUrl: '#', updatedAt: '2024-01-10' }
    ]
  }
];

export const MOCK_OPERATIONS_TASKS: OperationsTask[] = [
  {
    id: 'op_1',
    vin: '4J8...7B1',
    vehicleId: 'v_porsche911gt3_04',
    vehicleName: '2023 Porsche 911 GT3 RS',
    vehicleImage: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=300',
    columnId: 'Inspection',
    statusText: 'In Progress - Suspension & Telemetry Check',
    progressPercent: 45,
    assignedTo: 'Mike Brown',
    urgent: true
  },
  {
    id: 'op_2',
    vin: 'ZFF...1C9',
    vehicleId: 'v_ferrari_f8_07',
    vehicleName: '2022 Ferrari F8 Tributo',
    vehicleImage: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=300',
    columnId: 'Detailing',
    statusText: 'Pending Final Polish & Ceramic Seal',
    progressPercent: 80,
    assignedTo: 'Road Crew A'
  },
  {
    id: 'op_3',
    vin: 'SBM...5H2',
    vehicleId: 'v_mclaren720s_03',
    vehicleName: '2024 McLaren 720S',
    vehicleImage: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=300',
    columnId: 'Diagnostics',
    statusText: 'Engine Check & Fluid Calibration',
    progressPercent: 60,
    assignedTo: 'Tech Specialist'
  },
  {
    id: 'op_4',
    vin: 'WBA...8D4',
    vehicleId: 'v_bmw_m4',
    vehicleName: '2023 BMW M4 CSL',
    vehicleImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=300',
    columnId: 'Staging',
    statusText: 'Ready for Member Pickup - HQ Lounge',
    progressPercent: 100,
    assignedTo: 'Sarah Davis'
  }
];

export const MOCK_ROAD_CREW_TASKS: RoadCrewTask[] = [
  {
    id: 'rc_1',
    title: 'Urgent: Tire Change & Pressure Adjustment',
    type: 'Tire Service',
    location: 'Miami Beach Bayfront',
    assignedMember: 'John Smith',
    time: '8:00 AM',
    status: 'In Progress',
    vehicleName: 'Ferrari F8 Tributo'
  },
  {
    id: 'rc_2',
    title: 'Vehicle Transport: NYC to Hamptons Staging',
    type: 'Transport',
    location: 'NYC HQ Garage',
    assignedMember: 'A. Orila',
    time: '9:30 AM',
    status: 'Pending',
    vehicleName: 'Aston Martin DBS'
  },
  {
    id: 'rc_3',
    title: 'Executive Client Delivery: Airport Terminal 4',
    type: 'Client Pickup',
    location: 'LAX Airport',
    assignedMember: 'K. Patel',
    time: '11:00 AM',
    status: 'Pending',
    vehicleName: 'Porsche 911 Turbo S'
  }
];

export const MOCK_PICKUP_ALERTS: PickupAlert[] = [
  {
    id: 'pa_1',
    vehicleName: 'Ferrari SF90 Stradale',
    location: 'Miami HQ',
    timeText: 'Ready at Miami HQ Lounge',
    urgent: false
  },
  {
    id: 'pa_2',
    vehicleName: 'Lamborghini Huracán Tecnica',
    location: 'Beverly Hills',
    timeText: 'Pickup in 15 min, Beverly Hills',
    urgent: true
  }
];

export const MOCK_SUPERCAR_DEMAND: SupercarDemand[] = [
  { id: 'sp1', name: 'Ferrari SF90 Stradale', imageUrl: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=200', percentage: 50 },
  { id: 'sp2', name: 'Lamborghini Aventador SVJ', imageUrl: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=200', percentage: 45 },
  { id: 'sp3', name: 'McLaren 720S', imageUrl: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=200', percentage: 29 },
  { id: 'sp4', name: 'Porsche 911 Turbo S', imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=200', percentage: 17 },
  { id: 'sp5', name: 'Aston Martin DBS', imageUrl: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=200', percentage: 11 }
];

export const MOCK_MONTHLY_DEMAND: MonthlyDemandPoint[] = [
  { month: 'July', Supercars: 120, LuxurySUVs: 80, SportsCars: 70, Exotics: 50 },
  { month: 'August', Supercars: 280, LuxurySUVs: 200, SportsCars: 380, Exotics: 140 },
  { month: 'September', Supercars: 240, LuxurySUVs: 320, SportsCars: 450, Exotics: 350 }
];

export const MOCK_MEMBERSHIP_TIERS = [
  {
    tier: 'Executive',
    name: 'Executive Tier',
    annualFee: 35000,
    monthlyPoints: 2500,
    allowedDrivingDays: 30,
    perks: [
      'Guaranteed weekend supercar access',
      'Miami & NYC Hub staging',
      'Enclosed transporter delivery included',
      '24/7 Road Crew Concierge'
    ]
  },
  {
    tier: 'Platinum',
    name: 'Platinum Tier',
    annualFee: 65000,
    monthlyPoints: 5000,
    allowedDrivingDays: 60,
    perks: [
      'Priority access to Bugatti & Ferrari SF90',
      'All Hubs (Miami, LA, NYC, SF) access',
      '2 Private track days with instructor',
      'Private jet tarmac delivery'
    ]
  },
  {
    tier: 'Black',
    name: 'Black Card Tier',
    annualFee: 120000,
    monthlyPoints: 10000,
    allowedDrivingDays: 120,
    perks: [
      'Unlimited vehicle interchange',
      'Dedicated personal concierge driver',
      'Private club track rallies across USA',
      'Custom vehicle specification requests'
    ]
  },
  {
    tier: 'Founder',
    name: "Founder's Circle",
    annualFee: 250000,
    monthlyPoints: 25000,
    allowedDrivingDays: 365,
    perks: [
      'Guaranteed 1-of-1 hypercar allocations',
      'Exclusive international driving tours (Monaco, Alps)',
      'Equity participation advisory seat',
      'Customized livery and vehicle branding'
    ]
  }
];

export const MOCK_KANBAN_COLUMNS = [
  {
    id: 'Inspection',
    title: '100-Point Inspection',
    cards: [
      {
        id: 'op_1',
        vehicleModel: '2023 Porsche 911 GT3 RS',
        stage: 'Inspection',
        progress: 45,
        assignee: 'Mike Brown',
        imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=300'
      }
    ]
  },
  {
    id: 'Detailing',
    title: 'White-Glove Detailing',
    cards: [
      {
        id: 'op_2',
        vehicleModel: '2022 Ferrari F8 Tributo',
        stage: 'In-Detailing',
        progress: 80,
        assignee: 'Road Crew A',
        imageUrl: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=300'
      }
    ]
  },
  {
    id: 'Diagnostics',
    title: 'Predictive Diagnostics',
    cards: [
      {
        id: 'op_3',
        vehicleModel: '2024 McLaren 720S',
        stage: 'Diagnostics',
        progress: 60,
        assignee: 'Tech Specialist',
        imageUrl: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=300'
      }
    ]
  },
  {
    id: 'Staging',
    title: 'Lounge Staging',
    cards: [
      {
        id: 'op_4',
        vehicleModel: '2023 BMW M4 CSL',
        stage: 'Staging',
        progress: 100,
        assignee: 'Sarah Davis',
        imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=300'
      }
    ]
  }
];

export const MOCK_ANALYTICS_SUMMARY: AnalyticsSummary = {
  revenueYTD: '$1.2M',
  totalRevenue: 1200000,
  fleetUtilizationPercent: 88,
  fleetUtilization: 88,
  totalReservationsCount: 4520,
  totalReservations: 4520,
  memberRetentionRate: 98,
  activeMembersCount: 150,
  activeVehiclesCount: 85,
  upcomingEventsCount: 5,
  revenueGrowthPercent: 17.0
};

export const MOCK_TEAM_MEMBERS: TeamMemberRole[] = [
  { id: 't1', name: 'John Smith', email: 'john.smith@andersondriveclub.com', role: 'Executive', accessTier: 'Full Access', status: true },
  { id: 't2', name: 'Sarah Davis', email: 'sarah.davis@andersondriveclub.com', role: 'Location Manager', accessTier: 'Limited', status: true },
  { id: 't3', name: 'Mike Brown', email: 'mike.brown@andersondriveclub.com', role: 'Road Crew', accessTier: 'Specific', status: true },
  { id: 't4', name: 'Emily White', email: 'emily.white@andersondriveclub.com', role: 'Administrator', accessTier: 'Full Access', status: true }
];

export const MOCK_WORKSPACE_SETTINGS: WorkspaceSettings = {
  brandName: 'Anderson Drive Club',
  primaryDomain: 'andersondriveclub.com',
  brandColorHex: '#C4122A',
  enablePublicProfile: true,
  enablePublicShowroom: true,
  emailAlerts: true,
  systemNotifications: true
};
