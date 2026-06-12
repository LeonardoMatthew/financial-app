import { useAppData } from '../context/AppDataContext';

export function useSettings() {
  const { settings, updateSettings } = useAppData();
  return { settings, updateSettings };
}
