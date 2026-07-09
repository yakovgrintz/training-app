import { useState } from 'react';

export type MobileTab = 'today' | 'workout' | 'progress' | 'surveys' | 'settings';

export const useMobileApp = () => {
  const [activeTab, setActiveTab] = useState<MobileTab>('today');

  return {
    activeTab,
    setActiveTab,
  };
};
