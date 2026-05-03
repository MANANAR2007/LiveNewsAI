export function readStorage(key, fallbackValue) {
  if (typeof window === 'undefined') return fallbackValue;

  try {
    const stored = window.localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallbackValue;
  } catch (error) {
    console.warn(`Unable to read localStorage key "${key}"`, error);
    return fallbackValue;
  }
}

export function writeStorage(key, value) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Unable to write localStorage key "${key}"`, error);
  }
}
