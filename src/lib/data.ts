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
];

export const userBadges = badges.slice(0, 3);

export type LeaderboardUser = {
  id: string;
  rank: number;
  name: string;
  points: number;
  avatar: string;
  badge: string;
};

export const leaderboard: LeaderboardUser[] = [
  { id: 'user-2', rank: 1, name: 'Jane Doe', points: 2500, avatar: 'avatar-1', badge: 'Globetrotter' },
  { id: 'user-3', rank: 2, name: 'John Smith', points: 2250, avatar: 'avatar-2', badge: 'Adventurer' },
  { id: 'user-4', rank: 3, name: 'Alex Ray', points: 2100, avatar: 'avatar-3', badge: 'Explorer' },
  { id: 'user-1', rank: 12, name: 'You', points: 1250, avatar: 'user', badge: 'Traveler' },
];

export type Challenge = {
  name: string;
  points: number;
};

export const challenges: Challenge[] = [
  { name: 'Visit a historical landmark', points: 150 },
  { name: 'Try a local delicacy', points: 100 },
  { name: 'Check in at 3 locations in a day', points: 200 },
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
];
