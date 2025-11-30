import { AppConfig, QuizCategory, Subscriber, UserLeaderboard } from '../types';

const STORAGE_KEY = 'brainwave_config';

// Default config for demo purposes
const DEFAULT_CONFIG: AppConfig = {
  applicationId: 'APP_000123',
  password: 'demo-password-hash'
};

class ApplinkService {
  private config: AppConfig;
  private mockSubscribers: Subscriber[] = [];

  constructor() {
    const stored = localStorage.getItem(STORAGE_KEY);
    this.config = stored ? JSON.parse(stored) : DEFAULT_CONFIG;
    this.initializeMockData();
  }

  private initializeMockData() {
    // Generate some dummy subscribers
    const categories = Object.values(QuizCategory);
    for (let i = 0; i < 50; i++) {
      const cat = categories[Math.floor(Math.random() * categories.length)];
      const phone = `01${Math.floor(Math.random() * 9 + 3)}` + Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
      this.mockSubscribers.push({
        id: `SUB-${i}`,
        phone: phone,
        maskedPhone: phone.substring(0, 3) + '****' + phone.substring(7),
        category: cat,
        status: Math.random() > 0.1 ? 'ACTIVE' : 'INACTIVE',
        joinDate: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split('T')[0],
        score: Math.floor(Math.random() * 2000)
      });
    }
  }

  public getConfig(): AppConfig {
    return this.config;
  }

  public updateConfig(newConfig: AppConfig): void {
    this.config = newConfig;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newConfig));
  }

  // --- Mock API Calls (simulating the hSenid Mobile / Applink APIs) ---

  public async requestOtp(subscriberId: string): Promise<{ statusCode: string; statusDetail: string; referenceNo: string }> {
    console.log(`[API CALL] POST /otp/request`, {
      applicationId: this.config.applicationId,
      password: '***',
      subscriberId: `tel:${subscriberId}`
    });
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      statusCode: "S1000",
      statusDetail: "Success",
      referenceNo: "REF-" + Math.random().toString(36).substring(7).toUpperCase()
    };
  }

  public async verifyOtp(subscriberId: string, referenceNo: string, otp: string, category: QuizCategory): Promise<{ statusCode: string; statusDetail: string }> {
    console.log(`[API CALL] POST /otp/verify`, {
      applicationId: this.config.applicationId,
      referenceNo,
      otp,
      subscriberId: `tel:${subscriberId}`
    });

    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simulate success for any 6-digit OTP in demo
    if (otp.length === 6) {
      this.subscribeUser(subscriberId, category);
      return { statusCode: "S1000", statusDetail: "Success" };
    } else {
      throw new Error("Invalid OTP");
    }
  }

  public async subscribeUser(subscriberId: string, category: QuizCategory): Promise<void> {
    console.log(`[API CALL] POST /subscription/userSubscription`, {
      action: "1",
      subscriberId: `tel:${subscriberId}`,
      meta: { category }
    });
    // Add to mock data for demo
    this.mockSubscribers.unshift({
      id: `SUB-NEW-${Date.now()}`,
      phone: subscriberId,
      maskedPhone: subscriberId.substring(0, 3) + '****' + subscriberId.substring(7),
      category: category,
      status: 'ACTIVE',
      joinDate: new Date().toISOString().split('T')[0],
      score: 0
    });
  }

  public async getBaseSize(): Promise<number> {
    console.log(`[API CALL] POST /subscription/baseSize`);
    return this.mockSubscribers.filter(s => s.status === 'ACTIVE').length + 10000; // +10k historic
  }

  public async getSubscribers(): Promise<Subscriber[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...this.mockSubscribers];
  }

  public async getLeaderboard(): Promise<UserLeaderboard[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return this.mockSubscribers
      .sort((a, b) => b.score - a.score)
      .slice(0, 20)
      .map((s, idx) => ({
        rank: idx + 1,
        maskedPhone: s.maskedPhone,
        category: s.category,
        score: s.score
      }));
  }

  public async sendBroadcast(message: string, category: QuizCategory): Promise<{ statusCode: string }> {
     console.log(`[API CALL] POST /sms/send`, {
      message,
      destinationAddresses: [`tel:all?category=${category}`]
    });
    await new Promise(resolve => setTimeout(resolve, 600));
    return { statusCode: "S1000" };
  }
}

export const applinkService = new ApplinkService();