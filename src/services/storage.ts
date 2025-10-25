import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER: '@user',
  THEME: '@theme',
};

export const saveUser = async (email: string) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify({ email, isLoggedIn: true }));
  } catch (error) {
    console.error('Error saving user:', error);
    throw error;
  }
};

export const getUser = async () => {
  try {
    const userStr = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
};

export const removeUser = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER);
  } catch (error) {
    console.error('Error removing user:', error);
    throw error;
  }
};

export const saveTheme = async (isDark: boolean) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify({ isDark }));
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

export const getTheme = async (): Promise<boolean> => {
  try {
    const themeStr = await AsyncStorage.getItem(STORAGE_KEYS.THEME);
    return themeStr ? JSON.parse(themeStr).isDark : false;
  } catch (error) {
    console.error('Error getting theme:', error);
    return false;
  }
};
