export type RoomTierId = 'standard' | 'deluxe' | 'studio';

export type UnitStatus = 'open' | 'locked' | 'occupied';

export type CalendarDayStatus = 'muted' | 'occupied' | 'open' | 'locked' | 'conflict';

export interface CalendarDayCell {
  day: number;
  label: string;
  status: CalendarDayStatus;
  note?: string;
}

export interface RoomTier {
  id: RoomTierId;
  name: string;
  headline: string;
  floorLabel: string;
  sizeSqm: number;
  summarySpecs: string;
  detailedSpecs: string;
  monthlyPrice: number;
  availableCount: number;
  statusLabel: string;
  statusTone: 'open' | 'locked';
  image: string;
  imageAlt: string;
  featuredUnitCode: string;
  featuredUnitLabel: string;
  featuredUnitPrice: number;
}

export interface RoomUnit {
  id: string;
  code: string;
  tierId: RoomTierId;
  tierName: string;
  floor: 1 | 2 | 3;
  sizeSqm: number;
  monthlyPrice: number;
  status: UnitStatus;
  specs: string[];
  occupiedDays: number[];
  lockedDays: number[];
  conflictDays: number[];
}

export interface FacilityItem {
  id: string;
  icon: 'wifi' | 'wind' | 'bath' | 'car' | 'utensils' | 'shield-check' | 'shirt';
  name: string;
  detail: string;
}

export interface LandmarkItem {
  id: string;
  name: string;
  duration: string;
  distance: string;
  x: number;
  y: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingRecord {
  ticketCode: string;
  unitCode: string;
  unitLabel: string;
  tierId: RoomTierId;
  checkInDay: number;
  checkInDateText: string;
  durationMonths: 1 | 3 | 6 | 12;
  paymentScheme: 'dp' | 'full';
  paymentMethod: 'QRIS' | 'VA BCA' | 'VA Mandiri';
  monthlyPrice: number;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  status: 'Lunas' | 'DP 30%' | 'Dibatalkan';
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  notes?: string;
  createdAt: string;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBSvwTVK_TL3wOGPiYMNHm8OUg1BVHi9WtCx4Ls6DcEkYsJSQTap11MO8Q74KoiAfAW0ZcBZtXvnEoTD1203gZU8cccCgkja9DmpUMpwt-rOfy6qR5sX8kJGzaIMD0yUm3W9DiHTXtXgnVhL1LhAhcMagfr0AgNjBaZV9dPi2b9bybdC0hxVZaeBRKNMuuMPu7ymtqHMr3sAHh73-sInzK8w2SH3fgBNIpWEIv5lajviQj7';

export const FEATURED_DELUXE_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDYSav3yXr9sH1NfqLbemfxn9uVyoe5uou54Eek8LuoOWKOFx8frA7RydeEf6Og5eSO6jw6EvvVHsvBZFhl0ZnA-DDNZ-fbgGK9HoOUfQWt4cb5pCCQr9LLN8PwCQ5sdRJM1ps5jsTgXvbOHNM9PSPmISLvvE0UXfcb_J4sG9D8ttW834GENwQRlBXWg5LGArUljPapj4ZCt7Zd4Ag0pf4eb1k_CE9Gp7DD7jx0M3al_kxSksgyuoOsflEwQEyrqg';

export const FACILITY_INTERIOR_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCrm8ZOcsgP_g6DUGyeZGBMhRaOD4zVfOTQFlbUCmSXy_LwGbYVpb4HL88KqFGi54iQibGa10wfA5NxKbzvT41GvY_MhXIxMw349Z27ZTu8f5elPCWLGXlm9faO93nhK4adaykwUxiw5EoXvsopCA3R3kNDC95k7Log9YYl6az3LRmDcHxNuGwjxzBYq1RqA5tclBeISWPLLYkm2ZDHjdWWWHh4oxvMn76wh92QzHQ1i5cDIhIauU_iO82WPg';

export const ROOM_TIERS: RoomTier[] = [
  {
    id: 'standard',
    name: 'Kamar Standard',
    headline: 'Kamar Standard · Lantai 1 & 2',
    floorLabel: 'Lantai 1 & 2',
    sizeSqm: 14,
    summarySpecs: '14 m² · Single Bed · AC · Meja Belajar',
    detailedSpecs: '14 m² · Single Bed · AC Inverter · Kamar Mandi Dalam · Meja Belajar',
    monthlyPrice: 1350000,
    availableCount: 4,
    statusLabel: 'Tersedia (4)',
    statusTone: 'open',
    image: HERO_IMAGE_URL,
    imageAlt: 'Kamar Standard Kost Griya Nusantara dengan pencahayaan hangat dan meja belajar',
    featuredUnitCode: 'A-01',
    featuredUnitLabel: 'Kamar A-01 · Standard Lantai 1',
    featuredUnitPrice: 1350000,
  },
  {
    id: 'deluxe',
    name: 'Kamar Deluxe',
    headline: 'Kamar Deluxe · Lantai 1 & 2',
    floorLabel: 'Lantai 1 & 2',
    sizeSqm: 18,
    summarySpecs: '18 m² · Queen Bed · Kamar Mandi Dalam',
    detailedSpecs: '18 m² · Kasur Queen · AC Inverter · Kamar Mandi Dalam · Meja Kerja',
    monthlyPrice: 1850000,
    availableCount: 3,
    statusLabel: 'Dikunci sementara',
    statusTone: 'locked',
    image: FEATURED_DELUXE_IMAGE_URL,
    imageAlt: 'Kamar Deluxe Kost Griya Nusantara dengan kasur Queen dan meja kerja modern',
    featuredUnitCode: 'A-03',
    featuredUnitLabel: 'Kamar A-03 · Deluxe Lantai 1',
    featuredUnitPrice: 1850000,
  },
  {
    id: 'studio',
    name: 'Kamar Studio',
    headline: 'Kamar Studio · Lantai 3',
    floorLabel: 'Lantai 3',
    sizeSqm: 24,
    summarySpecs: '24 m² · Balkon Pribadi · Smart TV',
    detailedSpecs: '24 m² · King Bed · Balkon Pribadi · Smart TV 43" · Pantry Mini',
    monthlyPrice: 2400000,
    availableCount: 2,
    statusLabel: 'Tersedia (2)',
    statusTone: 'open',
    image: FACILITY_INTERIOR_IMAGE_URL,
    imageAlt: 'Kamar Studio Kost Griya Nusantara dengan area santai luas dan pencahayaan alami',
    featuredUnitCode: 'C-02',
    featuredUnitLabel: 'Kamar C-02 · Studio Lantai 3',
    featuredUnitPrice: 2400000,
  },
];

export const HERO_CALENDAR_DAYS: CalendarDayCell[] = [
  { day: 30, label: '30 Nov', status: 'muted', note: 'Bulan sebelumnya' },
  { day: 1, label: '1 Des', status: 'occupied', note: 'Terisi penghuni aktif' },
  { day: 2, label: '2 Des', status: 'occupied', note: 'Terisi penghuni aktif' },
  { day: 3, label: '3 Des', status: 'open', note: 'Tersedia untuk check-in' },
  { day: 4, label: '4 Des', status: 'open', note: 'Tersedia untuk check-in' },
  { day: 5, label: '5 Des', status: 'open', note: 'Tersedia untuk check-in' },
  { day: 6, label: '6 Des', status: 'open', note: 'Tersedia untuk check-in' },
  { day: 7, label: '7 Des', status: 'open', note: 'Tersedia untuk check-in' },
  { day: 8, label: '8 Des', status: 'open', note: 'Tersedia untuk check-in' },
  { day: 9, label: '9 Des', status: 'locked', note: 'Dikunci sementara untuk Anda' },
  { day: 10, label: '10 Des', status: 'open', note: 'Tersedia untuk check-in' },
  { day: 11, label: '11 Des', status: 'conflict', note: 'Tanggal bentrok, sudah dipesan' },
  { day: 12, label: '12 Des', status: 'open', note: 'Tersedia untuk check-in' },
  { day: 13, label: '13 Des', status: 'open', note: 'Tersedia untuk check-in' },
];

export const INITIAL_ROOM_UNITS: RoomUnit[] = [
  // Standard (8 units)
  {
    id: 'A-01',
    code: 'A-01',
    tierId: 'standard',
    tierName: 'Kamar Standard',
    floor: 1,
    sizeSqm: 14,
    monthlyPrice: 1350000,
    status: 'open',
    specs: ['Single Bed', 'AC Inverter', 'Meja Belajar', 'Kamar Mandi Dalam'],
    occupiedDays: [1, 2],
    lockedDays: [],
    conflictDays: [11, 18],
  },
  {
    id: 'A-02',
    code: 'A-02',
    tierId: 'standard',
    tierName: 'Kamar Standard',
    floor: 1,
    sizeSqm: 14,
    monthlyPrice: 1350000,
    status: 'occupied',
    specs: ['Single Bed', 'AC Inverter', 'Meja Belajar', 'Kamar Mandi Dalam'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    lockedDays: [],
    conflictDays: [16, 17],
  },
  {
    id: 'A-04',
    code: 'A-04',
    tierId: 'standard',
    tierName: 'Kamar Standard',
    floor: 1,
    sizeSqm: 14,
    monthlyPrice: 1350000,
    status: 'open',
    specs: ['Single Bed', 'AC Inverter', 'Meja Belajar', 'Jendela Taman'],
    occupiedDays: [1],
    lockedDays: [],
    conflictDays: [14],
  },
  {
    id: 'A-05',
    code: 'A-05',
    tierId: 'standard',
    tierName: 'Kamar Standard',
    floor: 2,
    sizeSqm: 14,
    monthlyPrice: 1350000,
    status: 'open',
    specs: ['Single Bed', 'AC Inverter', 'Meja Belajar', 'Water Heater'],
    occupiedDays: [1, 2, 3],
    lockedDays: [],
    conflictDays: [11],
  },
  {
    id: 'A-06',
    code: 'A-06',
    tierId: 'standard',
    tierName: 'Kamar Standard',
    floor: 2,
    sizeSqm: 14,
    monthlyPrice: 1350000,
    status: 'occupied',
    specs: ['Single Bed', 'AC Inverter', 'Meja Belajar', 'Water Heater'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    lockedDays: [],
    conflictDays: [],
  },
  {
    id: 'A-07',
    code: 'A-07',
    tierId: 'standard',
    tierName: 'Kamar Standard',
    floor: 2,
    sizeSqm: 14,
    monthlyPrice: 1350000,
    status: 'open',
    specs: ['Single Bed', 'AC Inverter', 'Meja Belajar', 'Kamar Mandi Dalam'],
    occupiedDays: [1, 2],
    lockedDays: [],
    conflictDays: [20],
  },
  {
    id: 'A-08',
    code: 'A-08',
    tierId: 'standard',
    tierName: 'Kamar Standard',
    floor: 2,
    sizeSqm: 14,
    monthlyPrice: 1350000,
    status: 'occupied',
    specs: ['Single Bed', 'AC Inverter', 'Meja Belajar', 'Kamar Mandi Dalam'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    lockedDays: [],
    conflictDays: [],
  },
  {
    id: 'A-09',
    code: 'A-09',
    tierId: 'standard',
    tierName: 'Kamar Standard',
    floor: 2,
    sizeSqm: 14,
    monthlyPrice: 1350000,
    status: 'occupied',
    specs: ['Single Bed', 'AC Inverter', 'Meja Belajar', 'Water Heater'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    lockedDays: [],
    conflictDays: [],
  },
  // Deluxe (8 units)
  {
    id: 'A-03',
    code: 'A-03',
    tierId: 'deluxe',
    tierName: 'Kamar Deluxe',
    floor: 1,
    sizeSqm: 18,
    monthlyPrice: 1850000,
    status: 'locked',
    specs: ['Queen Bed', 'AC Inverter', 'Kamar Mandi Dalam', 'Meja Kerja'],
    occupiedDays: [1, 2],
    lockedDays: [9],
    conflictDays: [11],
  },
  {
    id: 'B-01',
    code: 'B-01',
    tierId: 'deluxe',
    tierName: 'Kamar Deluxe',
    floor: 1,
    sizeSqm: 18,
    monthlyPrice: 1850000,
    status: 'open',
    specs: ['Queen Bed', 'AC Inverter', 'Kamar Mandi Dalam', 'Meja Kerja'],
    occupiedDays: [1, 2],
    lockedDays: [],
    conflictDays: [11, 15],
  },
  {
    id: 'B-02',
    code: 'B-02',
    tierId: 'deluxe',
    tierName: 'Kamar Deluxe',
    floor: 1,
    sizeSqm: 18,
    monthlyPrice: 1850000,
    status: 'open',
    specs: ['Queen Bed', 'AC Inverter', 'Kamar Mandi Dalam', 'Water Heater'],
    occupiedDays: [1],
    lockedDays: [],
    conflictDays: [19],
  },
  {
    id: 'B-03',
    code: 'B-03',
    tierId: 'deluxe',
    tierName: 'Kamar Deluxe',
    floor: 2,
    sizeSqm: 18,
    monthlyPrice: 1850000,
    status: 'open',
    specs: ['Queen Bed', 'AC Inverter', 'Kamar Mandi Dalam', 'Smart Lock'],
    occupiedDays: [1, 2],
    lockedDays: [],
    conflictDays: [12],
  },
  {
    id: 'B-04',
    code: 'B-04',
    tierId: 'deluxe',
    tierName: 'Kamar Deluxe',
    floor: 2,
    sizeSqm: 18,
    monthlyPrice: 1850000,
    status: 'occupied',
    specs: ['Queen Bed', 'AC Inverter', 'Kamar Mandi Dalam', 'Meja Kerja'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    lockedDays: [],
    conflictDays: [],
  },
  {
    id: 'B-05',
    code: 'B-05',
    tierId: 'deluxe',
    tierName: 'Kamar Deluxe',
    floor: 2,
    sizeSqm: 18,
    monthlyPrice: 1850000,
    status: 'occupied',
    specs: ['Queen Bed', 'AC Inverter', 'Kamar Mandi Dalam', 'Meja Kerja'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    lockedDays: [],
    conflictDays: [],
  },
  {
    id: 'B-06',
    code: 'B-06',
    tierId: 'deluxe',
    tierName: 'Kamar Deluxe',
    floor: 2,
    sizeSqm: 18,
    monthlyPrice: 1850000,
    status: 'occupied',
    specs: ['Queen Bed', 'AC Inverter', 'Kamar Mandi Dalam', 'Meja Kerja'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    lockedDays: [],
    conflictDays: [],
  },
  {
    id: 'B-07',
    code: 'B-07',
    tierId: 'deluxe',
    tierName: 'Kamar Deluxe',
    floor: 2,
    sizeSqm: 18,
    monthlyPrice: 1850000,
    status: 'occupied',
    specs: ['Queen Bed', 'AC Inverter', 'Kamar Mandi Dalam', 'Meja Kerja'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    lockedDays: [],
    conflictDays: [],
  },
  // Studio (8 units)
  {
    id: 'C-01',
    code: 'C-01',
    tierId: 'studio',
    tierName: 'Kamar Studio',
    floor: 3,
    sizeSqm: 24,
    monthlyPrice: 2400000,
    status: 'open',
    specs: ['King Bed', 'Balkon Pribadi', 'Smart TV 43"', 'Pantry Mini'],
    occupiedDays: [1, 2],
    lockedDays: [],
    conflictDays: [11, 22],
  },
  {
    id: 'C-02',
    code: 'C-02',
    tierId: 'studio',
    tierName: 'Kamar Studio',
    floor: 3,
    sizeSqm: 24,
    monthlyPrice: 2400000,
    status: 'open',
    specs: ['King Bed', 'Balkon Pribadi', 'Smart TV 43"', 'Meja Kerja Luas'],
    occupiedDays: [1],
    lockedDays: [],
    conflictDays: [16],
  },
  {
    id: 'C-03',
    code: 'C-03',
    tierId: 'studio',
    tierName: 'Kamar Studio',
    floor: 3,
    sizeSqm: 24,
    monthlyPrice: 2400000,
    status: 'occupied',
    specs: ['King Bed', 'Balkon Pribadi', 'Smart TV 43"', 'Pantry Mini'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    lockedDays: [],
    conflictDays: [],
  },
  {
    id: 'C-04',
    code: 'C-04',
    tierId: 'studio',
    tierName: 'Kamar Studio',
    floor: 3,
    sizeSqm: 24,
    monthlyPrice: 2400000,
    status: 'occupied',
    specs: ['King Bed', 'Balkon Pribadi', 'Smart TV 43"', 'Pantry Mini'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    lockedDays: [],
    conflictDays: [],
  },
  {
    id: 'C-05',
    code: 'C-05',
    tierId: 'studio',
    tierName: 'Kamar Studio',
    floor: 3,
    sizeSqm: 24,
    monthlyPrice: 2400000,
    status: 'occupied',
    specs: ['King Bed', 'Balkon Pribadi', 'Smart TV 43"', 'Pantry Mini'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    lockedDays: [],
    conflictDays: [],
  },
  {
    id: 'C-06',
    code: 'C-06',
    tierId: 'studio',
    tierName: 'Kamar Studio',
    floor: 3,
    sizeSqm: 24,
    monthlyPrice: 2400000,
    status: 'occupied',
    specs: ['King Bed', 'Balkon Pribadi', 'Smart TV 43"', 'Pantry Mini'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7, 8],
    lockedDays: [],
    conflictDays: [],
  },
  {
    id: 'C-07',
    code: 'C-07',
    tierId: 'studio',
    tierName: 'Kamar Studio',
    floor: 3,
    sizeSqm: 24,
    monthlyPrice: 2400000,
    status: 'occupied',
    specs: ['King Bed', 'Balkon Pribadi', 'Smart TV 43"', 'Pantry Mini'],
    occupiedDays: [1, 2, 3, 4, 5, 6, 7],
    lockedDays: [],
    conflictDays: [],
  },
  {
    id: 'C-08',
    code: 'C-08',
    tierId: 'studio',
    tierName: 'Kamar Studio',
    floor: 3,
    sizeSqm: 24,
    monthlyPrice: 2400000,
    status: 'open',
    specs: ['King Bed', 'Balkon Pribadi', 'Smart TV 43"', 'Pantry Mini'],
    occupiedDays: [1, 2],
    lockedDays: [],
    conflictDays: [13],
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'wifi',
    icon: 'wifi',
    name: 'Wi-Fi Fiber 100 Mbps',
    detail: 'Dedicated mesh per lantai',
  },
  {
    id: 'ac',
    icon: 'wind',
    name: 'AC Inverter',
    detail: 'Servis berkala tiap 3 bulan',
  },
  {
    id: 'bath',
    icon: 'bath',
    name: 'Kamar Mandi Dalam',
    detail: 'Water heater & shower',
  },
  {
    id: 'parking',
    icon: 'car',
    name: 'Parkir Aman',
    detail: 'Area motor & mobil beratap',
  },
  {
    id: 'kitchen',
    icon: 'utensils',
    name: 'Dapur Bersama',
    detail: 'Kompor induksi & kulkas',
  },
  {
    id: 'cctv',
    icon: 'shield-check',
    name: 'CCTV 24 Jam',
    detail: 'Gerbang akses kartu RFID',
  },
  {
    id: 'laundry',
    icon: 'shirt',
    name: 'Laundry',
    detail: 'Mesin cuci & pengering bersama',
  },
];

export const LANDMARKS: LandmarkItem[] = [
  {
    id: 'mrt-blok-a',
    name: 'Stasiun MRT Blok A',
    duration: '8 menit',
    distance: '2,4 km',
    x: 135,
    y: 95,
  },
  {
    id: 'lippo-kemang',
    name: 'Lippo Mall Kemang',
    duration: '5 menit',
    distance: '1,3 km',
    x: 525,
    y: 235,
  },
  {
    id: 'scbd',
    name: 'Kawasan Perkantoran SCBD',
    duration: '15 menit',
    distance: '4,8 km',
    x: 530,
    y: 72,
  },
  {
    id: 'unas',
    name: 'Universitas Nasional',
    duration: '12 menit',
    distance: '3,6 km',
    x: 175,
    y: 280,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'dp',
    question: 'Bagaimana skema pembayaran DP dan pelunasan?',
    answer:
      'Anda dapat membayar DP 30% saat mengunci kamar untuk mengamankan tanggal masuk. Sisa 70% dilunasi paling lambat saat proses check-in di lokasi.',
  },
  {
    id: 'cancel',
    question: 'Apakah reservasi bisa dibatalkan atau dijadwalkan ulang?',
    answer:
      'Perubahan tanggal masuk dapat dilakukan gratis hingga H-3 sebelum check-in selama slot baru tersedia. Pembatalan setelah DP terkonfirmasi mengikuti kebijakan pengembalian 50% hingga H-7.',
  },
  {
    id: 'checkin',
    question: 'Jam berapa waktu check-in dan serah terima kunci?',
    answer:
      'Check-in standar dilayani pukul 13:00–21:00 WIB dengan memindai QR pada e-ticket Anda bersama pengelola di resepsionis.',
  },
  {
    id: 'deposit',
    question: 'Apakah ada uang deposit dan bagaimana pengembaliannya?',
    answer:
      'Deposit jaminan sebesar Rp 500.000 dibayarkan saat check-in dan dikembalikan penuh 100% melalui transfer bank maksimal 2×24 jam setelah check-out tanpa kerusakan unit.',
  },
  {
    id: 'extend',
    question: 'Bagaimana cara perpanjangan sewa bulanan?',
    answer:
      'Tautan perpanjangan dikirim otomatis 5 hari sebelum masa sewa berakhir. Anda cukup memilih durasi baru dan menyelesaikan pembayaran di portal penghuni.',
  },
];

export const SAMPLE_BOOKINGS: BookingRecord[] = [
  {
    ticketCode: 'KGN-2026-0412',
    unitCode: 'B-04',
    unitLabel: 'Kamar B-04 · Deluxe Lantai 2',
    tierId: 'deluxe',
    checkInDay: 9,
    checkInDateText: '9 Desember 2026',
    durationMonths: 1,
    paymentScheme: 'full',
    paymentMethod: 'QRIS',
    monthlyPrice: 1850000,
    totalAmount: 1850000,
    paidAmount: 1850000,
    remainingAmount: 0,
    status: 'Lunas',
    guestName: 'Raka Pratama',
    guestPhone: '0812-8834-1092',
    guestEmail: 'raka.pratama@example.id',
    notes: 'Tiba pukul 15:00 WIB',
    createdAt: '3 Des 2026, 14:20 WIB',
  },
];

export function formatRupiah(amount: number): string {
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(amount);
}
