import { useEffect } from 'react';

export const useWOW = () => {
  useEffect(() => {
    if (window.WOW) {
      new window.WOW().init();
    }
  }, []);
};
