# **App Name**: SAFARGAURD

## Core Features:

- SOS Button: A prominent button that, when pressed, sends the user's current GPS coordinates and a unique user ID to the Firebase Realtime Database.
- User Location: Access the device GPS and record current location of the user.
- Unique User ID: Generate and display a unique user ID within the app.
- Incident Dashboard: Display a list of SOS incidents, updated in real-time via Firebase, showing user ID, timestamp, and a link to Google Maps for location.
- Incident Alert AI: Use generative AI to analyze SOS incident data (location, time, user history) to prioritize incidents and flag potential false alarms, giving the dispatcher a recommendation on whether the alert warrants immediate escalation, acting as a decision support tool .
- GPS Coordinates: Get the GPS coordinates and send it to the Realtime Database.
- Nearby Tourist Sites: Based on current location, display nearby tourist sites.
- Document Scanner: Enable the tourist to scan and store all legal documents inside a unique blockchain.
- Home Dashboard: Shows user points, badges, a map of nearby check-ins, challenges, leaderboards, and an emergency SOS button.
- Check-in Scanner: A full-screen camera view for QR code scanning with a success animation after scanning.
- Profile & Gamification Screens: User profile with badges, a badges gallery, and a leaderboard screen.
- Settings & Security: Account settings screen and a secure document viewer with re-upload option.

## Style Guidelines:

- Primary color: A reassuring sky blue (#87CEEB), evoking trust and safety.
- Background color: A very light blue (#E0F2F7), providing a clean and calm backdrop.
- Accent color: A vibrant orange (#FFA07A), for the SOS button and important alerts, signaling urgency.
- Font: 'PT Sans', a humanist sans-serif for both headlines and body, modern and approachable.
- Simple, clear icons for map markers and status indicators, ensuring quick comprehension.
- A clean, single-page layout for both the user app and admin dashboard, emphasizing immediate information access. Admin Dashboard layout must be easily readable
- Subtle animations to indicate data loading and real-time updates, providing a sense of connectivity and responsiveness.
- PT Sans (Consistency): Continue using the "PT Sans" font, but also ensure PT Sans Bold and PT Sans Italic are used to create a clear visual hierarchy. Use larger font sizes for key metrics (like the number of active alerts).
- Status Indicators: Use a traffic light system (green, yellow, red) on the dashboard for quick visual scanning. For example, a red indicator could signal a high-priority SOS alert from a location with no previous false alarms.
- Real-time Alerts: The UI should have a persistent notification bar or a pop-up system for new SOS alerts, even when the user isn't on the incident dashboard page.