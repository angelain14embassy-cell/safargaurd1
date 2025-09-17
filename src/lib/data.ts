
export type Badge = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export const badges: Badge[] = [
  { id: 'first-checkin', name: 'First Check-in', description: 'You made your first check-in!', icon: '✅' },
  { id: 'explorer', name: 'Explorer', description: 'Visited 5 different locations.', icon: '🗺️' },
  { id: 'city-hopper', name: 'City Hopper', description: 'Visited 3 different cities.', icon: '🏙️' },
  { id: 'night-owl', name: 'Night Owl', description: 'Checked in after midnight.', icon: '🦉' },
  { id: 'early-bird', name: 'Early Bird', description: 'Checked in before 6 AM.', icon: '🐦' },
  { id: 'history-buff', name: 'History Buff', description: 'Visited a historical site.', icon: '🏺' },
  { id: 'wanderer', name: 'Wanderer', description: 'Traveled over 1000km.', icon: '✈️' },
];

export const userBadges: Badge[] = [
    ...badges.slice(0, 3),
    { id: 'history-buff', name: 'History Buff', description: 'Visited a historical site.', icon: '🏺' },
    { id: 'wanderer', name: 'Wanderer', description: 'Traveled over 1000km.', icon: '✈️' },
];


export type LeaderboardUser = {
  id: string;
  rank: number;
  name: string;
  points: number;
  avatar: string;
  badge: string;
  nationality: string;
  flag: string;
};

export const leaderboard: LeaderboardUser[] = [
  { id: 'user-1', rank: 1, name: 'Rhea', points: 8600, avatar: 'avatar-gia', badge: 'Globetrotter', nationality: 'Indian', flag: '🇮🇳' },
  { id: 'user-2', rank: 2, name: 'Angela', points: 8450, avatar: 'avatar-1', badge: 'Globetrotter', nationality: 'German', flag: '🇩🇪' },
  { id: 'user-6', rank: 3, name: 'Archana', points: 8100, avatar: 'avatar-5', badge: 'Traveler', nationality: 'Indian', flag: '🇮🇳' },
  { id: 'user-4', rank: 4, name: 'Kanak', points: 7800, avatar: 'avatar-3', badge: 'Explorer', nationality: 'Brazilian', flag: '🇧🇷' },
  { id: 'user-5', rank: 5, name: 'Diya', points: 7500, avatar: 'avatar-4', badge: 'Explorer', nationality: 'American', flag: '🇺🇸' },
  { id: 'user-3', rank: 6, name: 'Muskan', points: 7200, avatar: 'avatar-2', badge: 'Adventurer', nationality: 'Japanese', flag: '🇯🇵' },
  { id: 'user-7', rank: 7, name: 'Dharya', points: 6900, avatar: 'avatar-6', badge: 'Traveler', nationality: 'French', flag: '🇫🇷' },
];

export type Challenge = {
  name: string;
  points: number;
};

export const challenges: Challenge[] = [
  { name: 'Visit a historical landmark', points: 1500 },
  { name: 'Try a local delicacy', points: 800 },
  { name: 'Check in at 3 locations in a day', points: 2000 },
];

export type Document = {
  id: string;
  name: string;
  type: 'Passport' | 'Visa' | 'Ticket' | 'Other';
  dateAdded: string;
  status: 'Verified' | 'Pending';
};

export const documents: Document[] = [
    { id: 'doc-1', name: 'Passport - J.Doe', type: 'Passport', dateAdded: '2023-10-15', status: 'Verified' },
    { id: 'doc-2', name: 'US Visa', type: 'Visa', dateAdded: '2023-10-18', status: 'Verified' },
    { id: 'doc-3', name: 'Flight to SFO', type: 'Ticket', dateAdded: '2023-11-01', status: 'Pending' },
];

export type HistoricalSite = {
  id: string;
  name: string;
  description: string;
  location: {
    latitude: number;
    longitude: number;
  };
  imageId: string;
};

export const historicalSites: HistoricalSite[] = [
  {
    id: 'hampi',
    name: 'Hampi, Karnataka',
    description: 'An ancient village, home to the ruins of the Vijayanagara Empire.',
    location: { latitude: 15.3350, longitude: 76.4600 },
    imageId: 'hampi',
  },
  {
    id: 'mahabalipuram',
    name: 'Mahabalipuram, Tamil Nadu',
    description: 'Famous for its intricately carved temples and rock-cut caves.',
    location: { latitude: 12.6271, longitude: 80.1932 },
    imageId: 'mahabalipuram',
  },
  {
    id: 'meenakshi-temple',
    name: 'Meenakshi Temple, Madurai',
    description: 'A historic Hindu temple with stunning architecture.',
    location: { latitude: 9.9195, longitude: 78.1196 },
    imageId: 'meenakshi-temple',
  },
  {
    id: 'mysore-palace',
    name: 'Mysore Palace, Karnataka',
    description: 'The historical palace and the royal residence at Mysore.',
    location: { latitude: 12.3052, longitude: 76.6552 },
    imageId: 'mysore-palace',
  },
  {
    id: 'amer-fort',
    name: 'Amer Fort, Jaipur',
    description: 'Known for its artistic Hindu style elements, with large ramparts and series of gates and cobbled paths.',
    location: { latitude: 26.9855, longitude: 75.8513 },
    imageId: 'amer-fort',
  },
  {
    id: 'hawa-mahal',
    name: 'Hawa Mahal, Jaipur',
    description: 'A palace of winds, it is constructed of red and pink sandstone.',
    location: { latitude: 26.9239, longitude: 75.8267 },
    imageId: 'hawa-mahal',
  },
  {
    id: 'city-palace',
    name: 'City Palace, Jaipur',
    description: 'A palace complex which includes the Chandra Mahal and Mubarak Mahal palaces and other buildings.',
    location: { latitude: 26.9258, longitude: 75.8237 },
    imageId: 'city-palace',
  },
  {
    id: 'qutub-minar',
    name: 'Qutub Minar, Delhi',
    description: 'A UNESCO World Heritage Site, this minaret is a towering masterpiece of Indo-Islamic Afghan architecture.',
    location: { latitude: 28.5245, longitude: 77.1855 },
    imageId: 'qutub-minar',
  },
  {
    id: 'konark-sun-temple',
    name: 'Konark Sun Temple, Odisha',
    description: 'A 13th-century temple dedicated to the sun god Surya, famous for its giant chariot-like structure.',
    location: { latitude: 19.8876, longitude: 86.0945 },
    imageId: 'konark-sun-temple',
  },
  {
    id: 'sanchi-stupa',
    name: 'Sanchi Stupa, Madhya Pradesh',
    description: 'One of the oldest Buddhist monuments in India, commissioned by the emperor Ashoka in the 3rd century BCE.',
    location: { latitude: 23.4791, longitude: 77.7398 },
    imageId: 'sanchi-stupa',
  },
  {
    id: 'nalanda',
    name: 'Nalanda, Bihar',
    description: 'The ruins of an ancient Mahavihara, a revered Buddhist monastery which also served as a renowned centre of learning.',
    location: { latitude: 25.1351, longitude: 85.4446 },
    imageId: 'nalanda',
  },
  {
    id: 'elephanta-caves',
    name: 'Elephanta Caves, Maharashtra',
    description: 'A network of sculpted caves located on an island in Mumbai Harbour, dedicated to the Hindu god Shiva.',
    location: { latitude: 18.9633, longitude: 72.9317 },
    imageId: 'elephanta-caves',
  }
];
