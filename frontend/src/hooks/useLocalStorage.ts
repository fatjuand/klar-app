'use client'

import { useState, useEffect, useCallback } from 'react'

/**
 * Hook that syncs state with localStorage.
 * Works with SSR (Next.js) — reads from localStorage only after mount.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  // Initialize with initialValue (SSR-safe)
  const [storedValue, setStoredValue] = useState<T>(initialValue)
  const [isHydrated, setIsHydrated] = useState(false)

  // Read from localStorage after mount
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key)
      if (item) {
        setStoredValue(JSON.parse(item))
      }
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error)
    }
    setIsHydrated(true)
  }, [key])

  // Write to localStorage when value changes (only after hydration)
  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setStoredValue((prev) => {
      const valueToStore = value instanceof Function ? value(prev) : value
      try {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      } catch (error) {
        console.warn(`Error writing localStorage key "${key}":`, error)
      }
      return valueToStore
    })
  }, [key])

  return [storedValue, setValue]
}

/**
 * Hook for persisting a Set (useful for checked items).
 * Serializes/deserializes Set ↔ Array for localStorage.
 */
export function useLocalStorageSet<T>(key: string): [Set<T>, (updater: (prev: Set<T>) => Set<T>) => void] {
  const [storedArray, setStoredArray] = useLocalStorage<T[]>(key, [])

  const set = new Set(storedArray)

  const updateSet = useCallback((updater: (prev: Set<T>) => Set<T>) => {
    setStoredArray((prevArray) => {
      const prevSet = new Set(prevArray)
      const newSet = updater(prevSet)
      return Array.from(newSet)
    })
  }, [setStoredArray])

  return [set, updateSet]
}
