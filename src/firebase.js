import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

// TODO: Replace with your actual Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA-wINDp8xN-8J7PR6YbAlYnE8oofDbJ7E",
  authDomain: "gondal-manpower.firebaseapp.com",
  projectId: "gondal-manpower",
  storageBucket: "gondal-manpower.firebasestorage.app",
  messagingSenderId: "584237163304",
  appId: "1:584237163304:web:c950edc7854464e828a61d"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
export default app;
