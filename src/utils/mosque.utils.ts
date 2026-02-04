import type { Mosque } from '../types/types.utils';

export const getSavedMosques = (): Mosque[] => {
  try {
    const saved = localStorage.getItem('savedMosques');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const isMosqueSaved = (mosqueId: string): boolean => {
  const savedMosques = getSavedMosques();
  return savedMosques.some(mosque => mosque.id === mosqueId);
};

export const saveMosque = (mosque: Mosque): void => {
  try {
    const savedMosques = getSavedMosques();
    if (!savedMosques.some(m => m.id === mosque.id)) {
      savedMosques.push(mosque);
      localStorage.setItem('savedMosques', JSON.stringify(savedMosques));
    }
  } catch (error) {
    console.error('Error saving mosque:', error);
  }
};

export const unsaveMosque = (mosqueId: string): void => {
  try {
    const savedMosques = getSavedMosques();
    const updatedMosques = savedMosques.filter(mosque => mosque.id !== mosqueId);
    localStorage.setItem('savedMosques', JSON.stringify(updatedMosques));
  } catch (error) {
    console.error('Error removing saved mosque:', error);
  }
};