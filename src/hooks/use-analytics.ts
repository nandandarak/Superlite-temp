import { analytics } from '@/lib/firebase';
import { logEvent as firebaseLogEvent } from 'firebase/analytics';

// Simple analytics hook for essential tracking
export const useAnalytics = () => {
  // Simple page view tracking
  const logPageView = (pageName: string) => {
    if (analytics) {
      firebaseLogEvent(analytics, 'page_view', {
        page_title: pageName,
        page_location: window.location.href,
      });
    }
  };

  // Simple button click tracking
  const logButtonClick = (buttonText: string, location: string) => {
    if (analytics) {
      firebaseLogEvent(analytics, 'button_click', {
        button_text: buttonText,
        button_location: location,
      });
    }
  };

  return {
    logPageView,
    logButtonClick,
  };
};