import React, { createContext, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';
import { light, dark, Colors } from '../theme';

type ThemeValue = { c: Colors; isDark: boolean; toggle: () => void };
const ThemeContext = createContext<ThemeValue>({ c: light, isDark: false, toggle: () => { } });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [isDark, setIsDark] = useState(useColorScheme() === 'dark');
    return (
        <ThemeContext.Provider value={{ c: isDark ? dark : light, isDark, toggle: () => setIsDark((v) => !v) }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);