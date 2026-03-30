import { useState } from 'react';

const SESSION_KEY = 'journey-to-mars:preloader-seen';

export function useSessionPreloader() {
  const [showPreloader, setShowPreloader] = useState(() => {
    if (typeof window === 'undefined') {
      return true;
    }

    return window.sessionStorage.getItem(SESSION_KEY) !== 'true';
  });

  const dismissPreloader = () => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
    }

    setShowPreloader(false);
  };

  return { showPreloader, dismissPreloader };
}
