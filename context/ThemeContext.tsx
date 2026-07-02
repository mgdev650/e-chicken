import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';

interface ThemeColors {
  primary: string;
  secondary: string;
  textDark: string;
  textGray: string;
  background: string;
  white: string;
  card: string;
  border: string;
  inputBg: string;
  placeholder: string;
  success: string;
  pending: string;
  delete: string;
  orange: string;
  mtn: string;
  overlay: string;
  tabBar: string;
  tabBarBorder: string;
  headerBg: string;
  shadow: string;
}

interface Theme {
  dark: boolean;
  colors: ThemeColors;
}

const LightTheme: ThemeColors = {
  primary: '#E36E2B',
  secondary: '#F8F3EC',
  textDark: '#1A1A1A',
  textGray: '#8E8E93',
  background: '#F2F2F7',
  white: '#FFFFFF',
  card: '#FFFFFF',
  border: '#E5E5EA',
  inputBg: '#FFFFFF',
  placeholder: '#B0B0B0',
  success: '#2E7D32',
  pending: '#FF9800',
  delete: '#FF3B30',
  orange: '#FF6600',
  mtn: '#FFCC00',
  overlay: 'rgba(0,0,0,0.5)',
  tabBar: '#FFFFFF',
  tabBarBorder: '#E5E5EA',
  headerBg: '#FFFFFF',
  shadow: '#000',
};

const DarkTheme: ThemeColors = {
  primary: '#E36E2B',
  secondary: '#2C2C2E',
  textDark: '#FFFFFF',
  textGray: '#8E8E93',
  background: '#1C1C1E',
  white: '#2C2C2E',
  card: '#2C2C2E',
  border: '#3A3A3C',
  inputBg: '#3A3A3C',
  placeholder: '#636366',
  success: '#4CAF50',
  pending: '#FF9800',
  delete: '#FF453A',
  orange: '#FF6600',
  mtn: '#FFCC00',
  overlay: 'rgba(0,0,0,0.7)',
  tabBar: '#1C1C1E',
  tabBarBorder: '#3A3A3C',
  headerBg: '#1C1C1E',
  shadow: '#000',
};

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
}>({
  theme: { dark: false, colors: LightTheme },
  toggleTheme: () => {},
  isDark: false,
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const colorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(colorScheme === 'dark');

  useEffect(() => {
    setIsDark(colorScheme === 'dark');
  }, [colorScheme]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const theme: Theme = {
    dark: isDark,
    colors: isDark ? DarkTheme : LightTheme,
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
};