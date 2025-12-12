"use client";

import { useEffect, useState } from 'react';
import '@/lib/i18n'; 

export default function I18nProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const init = async () => {
      setMounted(true);
    };
    
    init();
  }, []);

  if (!mounted) {
    return null;
  }

  return <>{children}</>;
}