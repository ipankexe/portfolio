import React, { useState, useCallback, useRef, useEffect } from 'react';
import { IslandContext } from './islandContextInstance';

export const IslandProvider = ({ children }) => {
  const [activity, setActivity] = useState(null);
  const timerRef = useRef(null);

  const notifyIsland = useCallback((message, tone = 'info', duration = 2600) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setActivity({ id: Date.now(), message, tone });
    timerRef.current = setTimeout(() => {
      setActivity(null);
      timerRef.current = null;
    }, duration);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <IslandContext.Provider value={{ activity, notifyIsland }}>
      {children}
    </IslandContext.Provider>
  );
};
