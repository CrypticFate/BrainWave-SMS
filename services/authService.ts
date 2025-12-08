import { auth, db } from './firebaseConfig';
import { 
  signInWithPhoneNumber, 
  ConfirmationResult,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { AuthUser } from '../types';

const USERS_COLLECTION = 'users';

// Demo mode flag - set to false when Firebase Phone Auth is properly configured
const DEMO_MODE = true;

class AuthService {
  private currentUser: AuthUser | null = null;
  private confirmationResult: ConfirmationResult | null = null;
  private recaptchaVerifier: any = null;
  
  // Demo mode storage
  private demoOtp: string = '';
  private demoPhone: string = '';

  constructor() {
    // Listen for auth state changes
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        await this.loadUserData(user.phoneNumber || '');
      } else if (!DEMO_MODE) {
        this.currentUser = null;
      }
    });

    // Check for existing session in localStorage
    const storedUser = localStorage.getItem('brainwave_user');
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser);
    }
  }

  private async loadUserData(phone: string): Promise<void> {
    try {
      const userDoc = await getDoc(doc(db, USERS_COLLECTION, phone));
      if (userDoc.exists()) {
        this.currentUser = userDoc.data() as AuthUser;
        localStorage.setItem('brainwave_user', JSON.stringify(this.currentUser));
      }
    } catch (error) {
      console.warn('Could not load user data from Firestore:', error);
    }
  }

  public getCurrentUser(): AuthUser | null {
    return this.currentUser;
  }

  public isLoggedIn(): boolean {
    return this.currentUser !== null;
  }

  public getFirebaseUser(): User | null {
    return auth.currentUser;
  }

  // Initialize reCAPTCHA verifier (only needed for real Firebase Phone Auth)
  public initRecaptcha(containerId: string): void {
    // Skip in demo mode
    if (DEMO_MODE) return;
    
    // Real Firebase implementation would go here
  }

  // Request OTP
  public async requestOtp(phone: string): Promise<{ success: boolean; message: string }> {
    const formattedPhone = phone.startsWith('+') ? phone : `+88${phone}`;
    
    if (DEMO_MODE) {
      // Demo mode - generate and show OTP locally
      this.demoOtp = Math.floor(100000 + Math.random() * 900000).toString();
      this.demoPhone = formattedPhone;
      
      console.log(`[DEMO MODE] OTP for ${formattedPhone}: ${this.demoOtp}`);
      alert(`Demo Mode: Your OTP is ${this.demoOtp}`);
      
      return {
        success: true,
        message: 'OTP sent successfully (Demo Mode)'
      };
    }

    // Real Firebase Phone Auth (requires proper setup)
    try {
      if (!this.recaptchaVerifier) {
        return { success: false, message: 'reCAPTCHA not initialized. Please refresh the page.' };
      }

      this.confirmationResult = await signInWithPhoneNumber(auth, formattedPhone, this.recaptchaVerifier);
      
      return {
        success: true,
        message: 'OTP sent successfully to your phone'
      };
    } catch (error: any) {
      console.error('Error sending OTP:', error);
      
      let message = 'Failed to send OTP. Please try again.';
      if (error.code === 'auth/invalid-phone-number') {
        message = 'Invalid phone number format.';
      } else if (error.code === 'auth/too-many-requests') {
        message = 'Too many requests. Please try again later.';
      } else if (error.code === 'auth/operation-not-allowed') {
        message = 'Phone authentication is not enabled. Please contact support.';
      }
      
      return { success: false, message };
    }
  }

  // Verify OTP
  public async verifyOtp(otp: string): Promise<{ 
    success: boolean; 
    message: string; 
    isNewUser?: boolean;
    user?: AuthUser;
  }> {
    if (DEMO_MODE) {
      // Demo mode - verify against stored OTP
      if (otp !== this.demoOtp) {
        return { success: false, message: 'Invalid OTP. Please check and try again.' };
      }

      const phone = this.demoPhone;
      
      // Check if user exists in local storage or Firestore
      let userData: AuthUser | null = null;
      let isNewUser = false;

      // Try local storage first
      const localUser = localStorage.getItem(`brainwave_userdata_${phone}`);
      if (localUser) {
        userData = JSON.parse(localUser);
      } else {
        // Try Firestore
        try {
          const userDoc = await getDoc(doc(db, USERS_COLLECTION, phone));
          if (userDoc.exists()) {
            userData = userDoc.data() as AuthUser;
          }
        } catch (error) {
          console.warn('Could not check Firestore:', error);
        }
      }

      if (!userData) {
        // New user
        isNewUser = true;
        userData = {
          phone,
          maskedPhone: phone.substring(0, 6) + '****' + phone.substring(phone.length - 2),
          createdAt: new Date().toISOString(),
          hasPassword: false,
          lastLogin: new Date().toISOString()
        };

        // Save to local storage
        localStorage.setItem(`brainwave_userdata_${phone}`, JSON.stringify(userData));

        // Try to save to Firestore
        try {
          await setDoc(doc(db, USERS_COLLECTION, phone), userData);
        } catch (error) {
          console.warn('Could not save to Firestore:', error);
        }
      } else {
        // Update last login
        userData.lastLogin = new Date().toISOString();
        localStorage.setItem(`brainwave_userdata_${phone}`, JSON.stringify(userData));
        
        try {
          await updateDoc(doc(db, USERS_COLLECTION, phone), { lastLogin: userData.lastLogin });
        } catch (error) {
          console.warn('Could not update Firestore:', error);
        }
      }

      this.currentUser = userData;
      localStorage.setItem('brainwave_user', JSON.stringify(this.currentUser));

      // Clear demo OTP
      this.demoOtp = '';

      return {
        success: true,
        message: isNewUser ? 'Account created successfully!' : 'Login successful!',
        isNewUser,
        user: userData
      };
    }

    // Real Firebase verification
    try {
      if (!this.confirmationResult) {
        return { success: false, message: 'Please request OTP first' };
      }

      const result = await this.confirmationResult.confirm(otp);
      const firebaseUser = result.user;
      const phone = firebaseUser.phoneNumber || '';

      const userDoc = await getDoc(doc(db, USERS_COLLECTION, phone));
      
      if (userDoc.exists()) {
        const userData = userDoc.data() as AuthUser;
        this.currentUser = userData;
        localStorage.setItem('brainwave_user', JSON.stringify(this.currentUser));
        
        await updateDoc(doc(db, USERS_COLLECTION, phone), {
          lastLogin: new Date().toISOString()
        });

        return {
          success: true,
          message: 'Login successful!',
          isNewUser: false,
          user: userData
        };
      } else {
        const newUser: AuthUser = {
          phone,
          maskedPhone: phone.substring(0, 6) + '****' + phone.substring(phone.length - 2),
          createdAt: new Date().toISOString(),
          hasPassword: false,
          lastLogin: new Date().toISOString()
        };

        await setDoc(doc(db, USERS_COLLECTION, phone), newUser);
        
        this.currentUser = newUser;
        localStorage.setItem('brainwave_user', JSON.stringify(this.currentUser));

        return {
          success: true,
          message: 'Account created successfully!',
          isNewUser: true,
          user: newUser
        };
      }
    } catch (error: any) {
      console.error('Error verifying OTP:', error);
      
      let message = 'Verification failed. Please try again.';
      if (error.code === 'auth/invalid-verification-code') {
        message = 'Invalid OTP. Please check and try again.';
      } else if (error.code === 'auth/code-expired') {
        message = 'OTP has expired. Please request a new one.';
      }
      
      return { success: false, message };
    }
  }

  // Logout
  public async logout(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error) {
      console.warn('Error signing out from Firebase:', error);
    }
    this.currentUser = null;
    this.confirmationResult = null;
    this.demoOtp = '';
    this.demoPhone = '';
    localStorage.removeItem('brainwave_user');
  }

  // Clear reCAPTCHA
  public clearRecaptcha(): void {
    if (this.recaptchaVerifier) {
      try {
        this.recaptchaVerifier.clear();
      } catch (e) {
        console.warn('Could not clear reCAPTCHA:', e);
      }
      this.recaptchaVerifier = null;
    }
  }
}

export const authService = new AuthService();
