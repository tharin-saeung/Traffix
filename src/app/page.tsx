"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import LanguageToggle from "./components/LanguageToggle";
import { useAuth } from "./context/AuthContext";
import LoginPage from "./components/auth/LoginPage";
import RegisterPage from "./components/auth/RegisterPage";
import LoadingSpinner from "./components/ui/LoadingSpinner";

export default function Home() {
  const [showRegister, setShowRegister] = useState(false);
  const { user, isAuthenticated, isLoading, login, register } = useAuth();
  const router = useRouter();

  // Redirect to dashboard if authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, user, router]);

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
        <LoadingSpinner size="lg" />
        <LanguageToggle />
      </div>
    );
  }

  // If authenticated, show loading while redirecting
  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
        <LoadingSpinner size="lg" text="Redirecting to dashboard..." />
        <LanguageToggle />
      </div>
    );
  }

  return (
    <div>
      {showRegister ? (
        <RegisterPage 
          onSwitchToLogin={() => setShowRegister(false)}
          onRegister={register}
        />
      ) : (
        <LoginPage 
          onSwitchToRegister={() => setShowRegister(true)}
          onLogin={login}
        />
      )}
      <LanguageToggle />
    </div>
  );
}
