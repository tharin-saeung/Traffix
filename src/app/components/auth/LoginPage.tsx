"use client";
import React, { useState } from 'react';
import { useLanguage } from '@/app/context/LanguageContext';
import { Button } from '@/app/components/ui/Button';

interface LoginPageProps {
  onSwitchToRegister: () => void;
  onLogin: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
}

const LoginPage: React.FC<LoginPageProps> = ({ onSwitchToRegister, onLogin }) => {
  const { language } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await onLogin(email, password);
      if (!result.success) {
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const t = {
    en: {
      title: 'BKK TRAFFIX',
      subtitle: 'Bangkok Traffic Management System',
      welcome: 'Please sign in to continue',
      email: 'Email Address',
      password: 'Password',
      login: 'Sign In',
      noAccount: "Don't have an account?",
      register: 'Register here',
      emailPlaceholder: 'Enter your email',
      passwordPlaceholder: 'Enter your password'
    },
    th: {
      title: 'BKK TRAFFIX',
      subtitle: 'ระบบจัดการการจราจรกรุงเทพฯ',
      welcome: 'กรุณากรอกข้อมูลเพื่อเข้าสู่ระบบ',
      email: 'อีเมล',
      password: 'รหัสผ่าน',
      login: 'เข้าสู่ระบบ',
      noAccount: 'ยังไม่มีบัญชี?',
      register: 'สมัครสมาชิก',
      emailPlaceholder: 'กรอกอีเมลของคุณ',
      passwordPlaceholder: 'กรอกรหัสผ่านของคุณ'
    }
  };

  const text = t[language];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-600 rounded-full mb-4">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-green-800 font-['Sarabun']">{text.title}</h1>
          <p className="text-green-600 font-['Sarabun']">{text.subtitle}</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-6 font-['Sarabun']">
            {text.welcome}
          </h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 font-['Sarabun']">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2 font-['Sarabun']">
                {text.email}
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors font-['Sarabun'] text-gray-900 placeholder-gray-600 cursor-text"
                placeholder={text.emailPlaceholder}
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2 font-['Sarabun']">
                {text.password}
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors font-['Sarabun'] text-gray-900 placeholder-gray-600 cursor-text"
                placeholder={text.passwordPlaceholder}
                required
              />
            </div>

            <Button
              type="submit"
              variant="green"
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {language === 'th' ? 'กำลังเข้าสู่ระบบ...' : 'Signing in...'}
                </div>
              ) : (
                text.login
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 font-['Sarabun']">
              {text.noAccount}{' '}
              <button
                onClick={onSwitchToRegister}
                className="text-green-600 hover:text-green-700 font-medium transition-colors cursor-pointer"
              >
                {text.register}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
