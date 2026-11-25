import { useContext } from 'react';
import { IslandContext } from '../context/islandContextInstance';

export const useIsland = () => useContext(IslandContext);
