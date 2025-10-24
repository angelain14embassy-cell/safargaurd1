// src/lib/firebase-admin.ts
import admin from 'firebase-admin';

// We only export the admin object. Initialization will be handled on-demand
// in the service functions that need it. This prevents the SDK from being
// initialized in every context where it's imported, which can cause issues
// with the Next.js app router and server components.

export default admin;
