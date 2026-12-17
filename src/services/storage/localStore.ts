import { Preferences } from '@capacitor/preferences';

const PREFIX = 'ambisku:';

export const localStore = {
  async get<T>(key: string, fallback: T): Promise<T> {
    try {
      const { value } = await Preferences.get({ key: `${PREFIX}${key}` });
      if (value === null) return fallback;
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  },

  async set<T>(key: string, data: T): Promise<void> {
    await Preferences.set({
      key: `${PREFIX}${key}`,
      value: JSON.stringify(data),
    });
  },

  async remove(key: string): Promise<void> {
    await Preferences.remove({ key: `${PREFIX}${key}` });
  },
};
