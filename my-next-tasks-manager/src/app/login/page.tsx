'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/auth.store';
import { loginUser } from '@/actions/login';
import { theme } from '@/styles/theme';
import { customAlert } from '@/utils/notification';

export default function LoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const setAuthState = useAuthStore((state) => state.setAuthState);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const primaryColor = theme.colors.primary;
  const background = theme.colors.background;
  const inputBorder = theme.colors.inputBorder;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      customAlert(t('error') || "Error", t('login_enter_credentials') || "Please enter your email and password.");
      return;
    }

    const result = await loginUser({ email, password });

    if (result.status === 'success' && result.user && result.accessToken) {
      
      customAlert(t('success') || "Success", t('login_success_message') || 'Logged in successfully!');
      
      setAuthState(
        "authenticated", 
        result.user,
        result.accessToken
      );

      router.push('/'); 
    } else {
      const errorTitle = t('login_error_title') || 'Login Error';
      const errorMessage = result.message || t('error_try_later') || 'Please try again later.';
      
      customAlert(errorTitle, errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start" style={{ background: background }}>
      
      <header
        className="w-full bg-[#012333] flex items-center justify-between px-4"
        style={{ height: 70 }}
      >
        <button onClick={() => router.push('/')}>
          <p className="text-[#50FFA1] text-[16px] font-medium">
            {t('login.header_home')}
          </p>
        </button>
  
        <p className="text-white font-bold text-[20px]">
          {t('login.header_title')}
        </p>
  
        <button onClick={() => router.push('/signup')}>
          <p className="text-[#50FFA1] text-[16px] font-medium">
            {t('login.header_signup')}
          </p>
        </button>
      </header>
  
      <main className="flex flex-col w-full max-w-md mt-10 px-4">
        <div
          className="w-full bg-white p-6 rounded-2xl shadow-md"
        >
          <h1
            className="text-center font-bold mb-6"
            style={{ color: primaryColor, fontSize: theme.fontSizes.xxxl }}
          >
            {t('login.welcome')}
          </h1>
  
          <input
            type="email"
            placeholder={t('login.email_placeholder') || "Email"}
            className="w-full border rounded-lg mb-4 px-3 py-3 text-[16px] 
                      focus:ring-2 focus:ring-[#012333] focus:outline-none text-black 
                      placeholder-gray-400"
            style={{ borderColor: inputBorder }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder={t('login.password_placeholder') || "Password"}
            className="w-full border rounded-lg mb-6 px-3 py-3 text-[16px] 
                      focus:ring-2 focus:ring-[#012333] focus:outline-none text-black 
                      placeholder-gray-400"
            style={{ borderColor: inputBorder }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

  
          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-lg text-white font-bold text-[18px] transition bg-[#012333] hover:bg-[#003347]"
          >
            {t('login.button')}
          </button>
        </div>
      </main>
    </div>
  );  
}