import { useCallback, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage.js';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue));

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  const updateValue = useCallback((nextValue) => {
    setValue((currentValue) =>
      typeof nextValue === 'function' ? nextValue(currentValue) : nextValue,
    );
  }, []);

  return [value, updateValue];
}
