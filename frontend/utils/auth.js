import { createContext, useContext, useEffect, useState } from 'react';
import api from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => typeof window !== 'undefined' && localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      // fetch profile
      api.get('/api/profile').then((r) => setUser(r.data)).catch(() => { setUser(null); setToken(null); localStorage.removeItem('token'); });
    } else {
      delete api.defaults.headers.common.Authorization;
      localStorage.removeItem('token');
      setUser(null);
    }
  }, [token]);

  const login = async (email, password) => {
    const r = await api.post('/api/auth/login', { email, password });
    setToken(r.data.token);
    return r.data;
  };

  const register = async (name, email, password) => {
    const r = await api.post('/api/auth/register', { name, email, password });
    setToken(r.data.token);
    return r.data;
  };

  const logout = () => setToken(null);

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
 
