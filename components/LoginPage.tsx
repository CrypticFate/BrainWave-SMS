import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  KeyRound, 
  ArrowRight, 
  ArrowLeft,
  Loader2,
  CheckCircle,
  Smartphone
} from 'lucide-react';
import { authService } from '../services/authService';
import { LoginStep } from '../types';

interface LoginPageProps {
  onLoginSuccess: () => void;
  onBack: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onBack }) => {
  const [step, setStep] = useState<LoginStep>(LoginStep.PHONE_INPUT);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Initialize reCAPTCHA when component mounts
  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      authService.initRecaptcha('recaptcha-container');
    }, 500);

    return () => {
      clearTimeout(timer);
      authService.clearRecaptcha();
    };
  }, []);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 11) {
      setError('Please enter a valid phone number (11 digits)');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await authService.requestOtp(phone);
      if (result.success) {
        setStep(LoginStep.OTP_INPUT);
      } else {
        setError(result.message);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await authService.verifyOtp(otp);
      if (result.success) {
        // Successfully logged in
        onLoginSuccess();
      } else {
        setError(result.message);
      }
    } catch (err: any) {
      setError(err.message || 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    setError('');
    setOtp('');
    
    // Need to re-initialize reCAPTCHA
    authService.clearRecaptcha();
    setTimeout(() => {
      authService.initRecaptcha('recaptcha-container');
    }, 100);

    try {
      const result = await authService.requestOtp(phone);
      if (!result.success) {
        setError(result.message);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to resend OTP.');
    } finally {
      setLoading(false);
    }
  };

  const renderPhoneInput = () => (
    <form onSubmit={handleSendOtp} className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Smartphone className="w-8 h-8 text-indigo-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Welcome</h2>
        <p className="text-slate-500 mt-2">Enter your phone number to continue</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Phone Number
        </label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <div className="absolute left-10 top-1/2 -translate-y-1/2 text-slate-500 font-medium">
            +88
          </div>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
            placeholder="01XXXXXXXXX"
            maxLength={11}
            className="w-full pl-20 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">Bangladesh phone number (11 digits)</p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading || phone.length < 11}
        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <>
            Send OTP
            <ArrowRight size={20} />
          </>
        )}
      </button>

      <button
        type="button"
        onClick={onBack}
        className="w-full text-slate-600 py-2 font-medium hover:text-slate-800 transition-colors flex items-center justify-center gap-2"
      >
        <ArrowLeft size={18} />
        Back to Home
      </button>

      {/* Hidden reCAPTCHA container */}
      <div id="recaptcha-container"></div>
    </form>
  );

  const renderOtpInput = () => (
    <form onSubmit={handleVerifyOtp} className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <KeyRound className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Verify OTP</h2>
        <p className="text-slate-500 mt-2">
          Enter the 6-digit code sent to<br />
          <span className="font-medium text-slate-700">+88{phone}</span>
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          OTP Code
        </label>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
          placeholder="Enter 6-digit OTP"
          maxLength={6}
          autoFocus
          className="w-full px-4 py-3 text-center text-2xl tracking-widest font-mono border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
        />
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading || otp.length !== 6}
        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <>
            Verify & Login
            <CheckCircle size={20} />
          </>
        )}
      </button>

      <div className="flex items-center justify-between text-sm">
        <button
          type="button"
          onClick={() => {
            setStep(LoginStep.PHONE_INPUT);
            setOtp('');
            setError('');
          }}
          className="text-slate-600 hover:text-slate-800 flex items-center gap-1"
        >
          <ArrowLeft size={16} />
          Change Number
        </button>
        <button
          type="button"
          onClick={handleResendOtp}
          disabled={loading}
          className="text-indigo-600 hover:text-indigo-800 font-medium disabled:opacity-50"
        >
          Resend OTP
        </button>
      </div>

      {/* Hidden reCAPTCHA container for resend */}
      <div id="recaptcha-container"></div>
    </form>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {step === LoginStep.PHONE_INPUT && renderPhoneInput()}
          {step === LoginStep.OTP_INPUT && renderOtpInput()}
        </div>

        <p className="text-center text-slate-400 text-sm mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};
