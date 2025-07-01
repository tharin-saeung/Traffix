"use client";
import React, { useState } from 'react';
import { useLanguage } from '@/app/context/LanguageContext';
import { Button } from '@/app/components/ui/Button';

interface RegisterPageProps {
  onSwitchToLogin: () => void;
  onRegister: (userData: RegisterData) => Promise<{ success: boolean; error?: string }>;
}

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  district: string;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onSwitchToLogin, onRegister }) => {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    district: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const districts = [
    { value: 'sathon', en: 'Sathon', th: 'สาทร' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError(language === 'th' ? 'รหัสผ่านไม่ตรงกัน' : 'Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError(language === 'th' ? 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' : 'Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);

    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { confirmPassword, ...registerData } = formData;
      const result = await onRegister(registerData);
      if (!result.success) {
        setError(result.error || 'Registration failed');
      }
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const t = {
    en: {
      title: 'BKK TRAFFIX',
      subtitle: 'Traffic Management System',
      createAccount: 'Create Account',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email Address',
      district: 'District',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      register: 'Register',
      haveAccount: 'Already have an account?',
      login: 'Sign in here',
      selectDistrict: 'Select District',
      firstNamePlaceholder: 'Enter your first name',
      lastNamePlaceholder: 'Enter your last name',
      emailPlaceholder: 'Enter your email',
      passwordPlaceholder: 'Enter your password',
      confirmPasswordPlaceholder: 'Confirm your password'
    },
    th: {
      title: 'BKK TRAFFIX',
      subtitle: 'ระบบจัดการการจราจร',
      createAccount: 'สร้างบัญชี',
      firstName: 'ชื่อ',
      lastName: 'นามสกุล',
      email: 'อีเมล',
      district: 'เขต',
      password: 'รหัสผ่าน',
      confirmPassword: 'ยืนยันรหัสผ่าน',
      register: 'สมัครสมาชิก',
      haveAccount: 'มีบัญชีแล้ว?',
      login: 'เข้าสู่ระบบ',
      selectDistrict: 'เลือกเขต',
      firstNamePlaceholder: 'กรอกชื่อของคุณ',
      lastNamePlaceholder: 'กรอกนามสกุลของคุณ',
      emailPlaceholder: 'กรอกอีเมลของคุณ',
      passwordPlaceholder: 'กรอกรหัสผ่านของคุณ',
      confirmPasswordPlaceholder: 'ยืนยันรหัสผ่านของคุณ'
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

        {/* Register Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-6 font-['Sarabun']">
            {text.createAccount}
          </h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 font-['Sarabun']">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2 font-['Sarabun']">
                  {text.firstName}
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors font-['Sarabun'] text-gray-900 placeholder-gray-600 cursor-text"
                  placeholder={text.firstNamePlaceholder}
                  required
                />
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2 font-['Sarabun']">
                  {text.lastName}
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors font-['Sarabun'] text-gray-900 placeholder-gray-600 cursor-text"
                  placeholder={text.lastNamePlaceholder}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2 font-['Sarabun']">
                {text.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors font-['Sarabun'] text-gray-900 placeholder-gray-600 cursor-text"
                placeholder={text.emailPlaceholder}
                required
              />
            </div>

            <div>
              <label htmlFor="district" className="block text-sm font-medium text-gray-700 mb-2 font-['Sarabun']">
                {text.district}
              </label>
              <select
                id="district"
                name="district"
                value={formData.district}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors font-['Sarabun'] text-gray-900 cursor-pointer"
                required
              >
                <option value="">{text.selectDistrict}</option>
                {districts.map(district => (
                  <option key={district.value} value={district.value}>
                    {district[language]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2 font-['Sarabun']">
                {text.password}
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors font-['Sarabun'] text-gray-900 placeholder-gray-500 cursor-text"
                placeholder={text.passwordPlaceholder}
                required
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2 font-['Sarabun']">
                {text.confirmPassword}
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors font-['Sarabun'] text-gray-900 placeholder-gray-500 cursor-text"
                placeholder={text.confirmPasswordPlaceholder}
                required
              />
            </div>

            <Button
              type="submit"
              variant="green"
              size="lg"
              className="w-full mt-6"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {language === 'th' ? 'กำลังสมัครสมาชิก...' : 'Creating account...'}
                </div>
              ) : (
                text.register
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 font-['Sarabun']">
              {text.haveAccount}{' '}
              <button
                onClick={onSwitchToLogin}
                className="text-green-600 hover:text-green-700 font-medium transition-colors cursor-pointer"
              >
                {text.login}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
