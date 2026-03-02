import { useState, useEffect } from 'react';

export function useLocalStorage(key, defaultValue) {
  // Get the initial value from localStorage or use default
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  });

  // Update localStorage whenever the value changes
  const setStoredValue = (newValue) => {
    try {
      setValue(newValue);
      window.localStorage.setItem(key, JSON.stringify(newValue));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  // Listen for changes in other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setValue(JSON.parse(e.newValue));
        } catch (error) {
          console.warn(`Error parsing localStorage change for "${key}":`, error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [value, setStoredValue];
}

export function useLocalStorageObject(key, defaultValue) {
  const [value, setValue] = useLocalStorage(key, defaultValue);

  // Helper to update specific nested properties
  const updateProperty = (path, newValue) => {
    setValue(prev => {
      const updated = { ...prev };
      const keys = path.split('.');
      let current = updated;

      // Navigate to the parent of the target property
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
      }

      // Set the final property
      current[keys[keys.length - 1]] = newValue;
      return updated;
    });
  };

  return [value, setValue, updateProperty];
}