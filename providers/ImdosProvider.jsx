'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { NextUIProvider } from '@nextui-org/react';
import { ThemeProvider } from './ThemeProvider';
import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';

const AppContext = createContext();

export const useImdosUI = () => useContext(AppContext);

export const ImdosProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [sidebar, setSidebar] = useState(false);
  const [logout, setLogout] = useState(false);
  const [user, setUser] = useState({});

  const contextValues = {
    loading,
    setLoading,
    sidebar,
    setSidebar,
    logout,
    setLogout,
    user,
    setUser,
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const user =
        JSON.parse(
          localStorage.getItem(process.env.NEXT_PUBLIC_PREFIX_KEY + '-user')
        ) || {};
      setUser(user);
    }
  }, []);

  return (
    <AppContext.Provider value={contextValues}>
      <NextUIProvider>
        <ThemeProvider
          attribute='class'
          defaultTheme='light'
          disableTransitionOnChange
        >
          <ProgressBar options={{ showSpinner: false }} height='4px' />
          {children}
          <Toaster position='top right' />
        </ThemeProvider>
      </NextUIProvider>
    </AppContext.Provider>
  );
};
