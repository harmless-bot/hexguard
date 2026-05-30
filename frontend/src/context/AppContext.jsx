import { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [apiKey, setApiKey] = useState(localStorage.getItem('ai_api_key') || '');
  const [apiProvider, setApiProvider] = useState(localStorage.getItem('ai_api_provider') || 'groq');
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('ai_api_key'));
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (apiKey) {
      localStorage.setItem('ai_api_key', apiKey);
      localStorage.setItem('ai_api_provider', apiProvider);
      setIsAuthenticated(true);
    } else {
      localStorage.removeItem('ai_api_key');
      localStorage.removeItem('ai_api_provider');
      setIsAuthenticated(false);
    }
  }, [apiKey, apiProvider]);

  return (
    <AppContext.Provider value={{ apiKey, setApiKey, apiProvider, setApiProvider, isAuthenticated, stats, setStats }}>
      {children}
    </AppContext.Provider>
  );
};
