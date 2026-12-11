import {useCallback, useEffect, useState} from 'react';
import {trackEvent} from '../utils/analytics';

const GARAGE_KEY = 'vertice_motors_garage_v1';
const COMPARE_KEY = 'vertice_motors_compare_v1';
export const MAX_COMPARE_ITEMS = 3;

function readStorageArray(key: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function useGarageAndCompare() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => readStorageArray(GARAGE_KEY));
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStorageArray(COMPARE_KEY).slice(0, MAX_COMPARE_ITEMS)
  );
  const [compareNotice, setCompareNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(GARAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPARE_KEY, JSON.stringify(compareIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [compareIds]);

  useEffect(() => {
    if (!compareNotice) return;
    const timer = window.setTimeout(() => setCompareNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [compareNotice]);

  const isFavorite = useCallback(
    (id: string) => favoriteIds.includes(id),
    [favoriteIds]
  );

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      trackEvent('toggle_favorite', {vehicle_id: id, action: exists ? 'remove' : 'add'});
      return next;
    });
  }, []);

  const clearFavorites = useCallback(() => {
    setFavoriteIds([]);
  }, []);

  const isCompared = useCallback(
    (id: string) => compareIds.includes(id),
    [compareIds]
  );

  const toggleCompare = useCallback((id: string) => {
    setCompareIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        trackEvent('toggle_compare', {vehicle_id: id, action: 'remove'});
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= MAX_COMPARE_ITEMS) {
        setCompareNotice(`Limite máximo de ${MAX_COMPARE_ITEMS} veículos no comparador atingido.`);
        return prev;
      }
      trackEvent('toggle_compare', {vehicle_id: id, action: 'add'});
      return [...prev, id];
    });
  }, []);

  const setCompareSlot = useCallback((slotIndex: number, id: string) => {
    setCompareIds((prev) => {
      const next = [...prev];
      if (!id) {
        next.splice(slotIndex, 1);
        return next;
      }
      const filtered = next.filter((existing) => existing !== id);
      if (slotIndex < filtered.length) {
        filtered[slotIndex] = id;
      } else {
        filtered.push(id);
      }
      return filtered.slice(0, MAX_COMPARE_ITEMS);
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompareIds([]);
  }, []);

  return {
    favoriteIds,
    isFavorite,
    toggleFavorite,
    clearFavorites,
    compareIds,
    isCompared,
    toggleCompare,
    setCompareSlot,
    clearCompare,
    compareNotice,
    dismissCompareNotice: () => setCompareNotice(null),
  };
}
