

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

export type EmergencyContact = {
  id: string;
  name: string;
  relationship: string;
  phone: string;
};

export const emergencyContacts: EmergencyContact[] = [
  { id: 'contact-1', name: 'Anil Kumar', relationship: 'Father', phone: '+91 98765 43210' },
  { id: 'contact-2', name: 'Sunita Kumar', relationship: 'Mother', phone: '+91 98765 43211' },
];

export const responseTeam = {
  name: 'Regional Safety Unit - Delhi',
  contact: '112',
};


export type HistoricalSite = {
  id: string;
  name: string;
  description: string;
  location: {
    latitude: number;
    longitude: number;
  };
  imageId: string;
  history: string;
};

export const historicalSites: HistoricalSite[] = [
  {
    id: 'hampi',
    name: 'Hampi, Karnataka',
    description: 'An ancient village, home to the ruins of the Vijayanagara Empire.',
    location: { latitude: 15.3350, longitude: 76.4600 },
    imageId: 'hampi',
    history: 'Hampi, a UNESCO World Heritage Site in Karnataka, was the capital of the prosperous Vijayanagara Empire in the 14th century. It thrived as one of the largest and richest cities in the world, with impressive temples, palaces, and markets. After the Battle of Talikota in 1565, the city was conquered, pillaged, and abandoned. Today, its captivating ruins, set in a surreal landscape of giant boulders, attract tourists and historians alike.'
  },
  {
    id: 'mahabalipuram',
    name: 'Mahabalipuram, Tamil Nadu',
    description: 'Famous for its intricately carved temples and rock-cut caves.',
    location: { latitude: 12.6271, longitude: 80.1932 },
    imageId: 'mahabalipuram',
    history: 'Mahabalipuram, a coastal town in Tamil Nadu, was a major port city of the ancient Pallava dynasty during the 7th century. It is renowned for its monolithic rock-cut shrines, temples, and giant open-air reliefs, such as the famous \'Descent of the Ganges\'. The Shore Temple, overlooking the Bay of Bengal, is a spectacular example of early Dravidian architecture. The entire collection of monuments is a UNESCO World Heritage Site.'
  },
  {
    id: 'meenakshi-temple',
    name: 'Meenakshi Temple, Madurai',
    description: 'A historic Hindu temple with stunning architecture.',
    location: { latitude: 9.9195, longitude: 78.1196 },
    imageId: 'meenakshi-temple',
    history: 'The Meenakshi Amman Temple, located in the heart of Madurai, Tamil Nadu, is a historic Hindu temple dedicated to Goddess Meenakshi (a form of Parvati) and her consort, Sundareshwar (a form of Shiva). The temple complex is a masterpiece of Dravidian architecture, with 14 towering gopurams (gateway towers) covered in thousands of vibrant stone figures. Its origins date back to the 6th century BCE, though the current structure was largely built in the 16th-17th centuries.'
  },
  {
    id: 'mysore-palace',
    name: 'Mysore Palace, Karnataka',
    description: 'The historical palace and the royal residence at Mysore.',
    location: { latitude: 12.3052, longitude: 76.6552 },
    imageId: 'mysore-palace',
    history: 'The Mysore Palace, also known as the Amba Vilas Palace, is the magnificent former seat of the Wadiyar dynasty, the erstwhile royal family of Mysore. The original palace was built in the 14th century but was rebuilt in 1912 after a fire. It is a stunning example of Indo-Saracenic architecture, blending Hindu, Mughal, Rajput, and Gothic styles. The palace is famously illuminated with nearly 100,000 bulbs on Sundays and public holidays.'
  },
  {
    id: 'amer-fort',
    name: 'Amer Fort, Jaipur',
    description: 'Known for its artistic Hindu style elements, with large ramparts and series of gates and cobbled paths.',
    location: { latitude: 26.9855, longitude: 75.8513 },
    imageId: 'amer-fort',
    history: 'Amer Fort, located in Amer near Jaipur, Rajasthan, is a magnificent fortress-palace built by Raja Man Singh in the 16th century. A fine example of Rajput architecture, it is constructed from red sandstone and marble. The fort overlooks Maota Lake and is known for its artistic elements, including the Sheesh Mahal (Mirror Palace), Diwan-i-Aam (Hall of Public Audience), and the Sukh Niwas. Its grandeur and history make it a prime tourist attraction.'
  },
  {
    id: 'hawa-mahal',
    name: 'Hawa Mahal, Jaipur',
    description: 'A palace of winds, it is constructed of red and pink sandstone.',
    location: { latitude: 26.9239, longitude: 75.8267 },
    imageId: 'hawa-mahal',
    history: 'The Hawa Mahal, or "Palace of Winds," is an iconic landmark in Jaipur, Rajasthan. Built in 1799 by Maharaja Sawai Pratap Singh, its unique five-story facade resembles a honeycomb, with 953 small windows called jharokhas. These were designed to allow royal women to observe street festivities and daily life unseen. The red and pink sandstone structure is a beautiful example of Rajput architecture and an enduring symbol of the Pink City.'
  },
  {
    id: 'city-palace',
    name: 'City Palace, Jaipur',
    description: 'A palace complex which includes the Chandra Mahal and Mubarak Mahal palaces and other buildings.',
    location: { latitude: 26.9258, longitude: 75.8237 },
    imageId: 'city-palace',
    history: 'The City Palace of Jaipur was established at the same time as the city of Jaipur, by Maharaja Sawai Jai Singh II, who moved his court to Jaipur from Amer in 1727. It is a vast complex of courtyards, gardens, and buildings that blends Rajasthani and Mughal architectural styles. The Chandra Mahal palace within the complex still serves as a residence for the former royal family, while other parts have been converted into the Maharaja Sawai Man Singh II Museum.'
  },
  {
    id: 'qutub-minar',
    name: 'Qutub Minar, Delhi',
    description: 'A UNESCO World Heritage Site, this minaret is a towering masterpiece of Indo-Islamic Afghan architecture.',
    location: { latitude: 28.5245, longitude: 77.1855 },
    imageId: 'qutub-minar',
    history: 'The Qutub Minar, a UNESCO World Heritage Site in Delhi, is a 73-meter-tall tapering tower of five storeys. Its construction was initiated in 1192 by Qutb-ud-din Aibak, the founder of the Delhi Sultanate. The minaret is a fine example of Indo-Islamic architecture, with intricate carvings and verses from the Quran. The surrounding complex includes the Quwwat-ul-Islam Mosque and the mysterious Iron Pillar of Delhi, which has resisted rust for over 1600 years.'
  },
  {
    id: 'konark-sun-temple',
    name: 'Konark Sun Temple, Odisha',
    description: 'A 13th-century temple dedicated to the sun god Surya, famous for its giant chariot-like structure.',
    location: { latitude: 19.8876, longitude: 86.0945 },
    imageId: 'konark-sun-temple',
    history: 'The Konark Sun Temple in Odisha, built in the 13th century by King Narasimhadeva I, is a monumental representation of the sun god Surya\'s chariot. Its 24 intricately carved stone wheels represent the hours of the day, and it is drawn by seven horses. Though largely in ruins, the temple is a masterpiece of Kalinga architecture and is a UNESCO World Heritage Site, celebrated for its detailed and often erotic sculptures.'
  },
  {
    id: 'sanchi-stupa',
    name: 'Sanchi Stupa, Madhya Pradesh',
    description: 'One of the oldest Buddhist monuments in India, commissioned by the emperor Ashoka in the 3rd century BCE.',
    location: { latitude: 23.4791, longitude: 77.7398 },
    imageId: 'sanchi-stupa',
    history: 'The Great Stupa at Sanchi is one of the most important Buddhist monuments in India. Originally commissioned by the Mauryan emperor Ashoka in the 3rd century BCE, it was later enlarged. The stupa is a hemispherical brick structure built over the relics of the Buddha. It is surrounded by four intricately carved gateways (toranas) that depict scenes from the life of the Buddha and Jataka tales. It stands as a testament to the patronage of Buddhism by the Mauryan Empire.'
  },
  {
    id: 'nalanda',
    name: 'Nalanda, Bihar',
    description: 'The ruins of an ancient Mahavihara, a revered Buddhist monastery which also served as a renowned centre of learning.',
    location: { latitude: 25.1351, longitude: 85.4446 },
    imageId: 'nalanda',
    history: 'Nalanda was an ancient Mahavihara, a large and revered Buddhist monastery in the ancient kingdom of Magadha (modern-day Bihar) in India. The site was a center of learning from the 5th to the 12th century CE. It was one of the world\'s first residential universities, attracting scholars and students from as far away as Tibet, China, Korea, and Central Asia. The ruins of Nalanda, a UNESCO World Heritage Site, reveal a highly organized system of education and monastic life.'
  },
  {
    id: 'elephanta-caves',
    name: 'Elephanta Caves, Maharashtra',
    description: 'A network of sculpted caves located on an island in Mumbai Harbour, dedicated to the Hindu god Shiva.',
    location: { latitude: 18.9633, longitude: 72.9317 },
    imageId: 'elephanta-caves',
    history: 'The Elephanta Caves are a UNESCO World Heritage Site on Elephanta Island in Mumbai Harbour. The caves are a collection of rock-cut temples dating back to the 5th to 6th centuries. The main cave is dedicated to the Hindu god Shiva and contains a number of magnificent sculptures, including the famous Trimurti Sadashiva, a 20-foot-high statue representing Shiva as the creator, preserver, and destroyer. The caves are a major tourist attraction.'
  }
];
