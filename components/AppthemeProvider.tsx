import React, { createContext, useContext, ReactNode } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';

interface AppThemeContextValue {
  backgroundColor: string;
}

const AppThemeContext = createContext<AppThemeContextValue | undefined>(undefined);

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const theme: AppThemeContextValue = {
    backgroundColor: '#1c1f26', // your fixed color
  };

  return (
    <AppThemeContext.Provider value={theme}>
      <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.backgroundColor }]}>
        {children}
      </SafeAreaView>
    </AppThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(AppThemeContext);
  if (!context) throw new Error('useAppTheme must be used within AppThemeProvider');
  return context;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
});