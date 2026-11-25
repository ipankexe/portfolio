import { createContext } from 'react';

export const IslandContext = createContext({
  activity: null,
  notifyIsland: () => {},
});
