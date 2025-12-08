import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, RecaptchaVerifier } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB2AcrpQpTe86RcpqKgejNRkHZSsvg2C3Y",
  authDomain: "brainwave-sms.firebaseapp.com",
  projectId: "brainwave-sms",
  storageBucket: "brainwave-sms.firebasestorage.app",
  messagingSenderId: "349625067090",
  appId: "1:349625067090:web:badb72743aa061449be18b",
  measurementId: "G-00W4JJKD2B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);

// Initialize Firestore
export const db = getFirestore(app);

// Setup invisible reCAPTCHA verifier
export const setupRecaptcha = (containerId: string): RecaptchaVerifier => {
  const recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
    size: 'invisible',
    callback: () => {
      console.log('reCAPTCHA solved');
    },
    'expired-callback': () => {
      console.log('reCAPTCHA expired');
    }
  });
  return recaptchaVerifier;
};

export default app;
