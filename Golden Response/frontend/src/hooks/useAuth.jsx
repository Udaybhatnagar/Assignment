import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('accessToken') || null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (token) localStorage.setItem('accessToken', token);
    else localStorage.removeItem('accessToken');
  }, [token]);

  // attach interceptor
  useEffect(() => {
    const req = (config) => {
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    };
    const resErr = async (error) => {
      const original = error.config;
      if (error.response && error.response.status === 401 && !original._retry) {
        original._retry = true;
        try {
          const r = await api.post('/auth/refresh');
          setToken(r.data.accessToken);
          original.headers.Authorization = `Bearer ${r.data.accessToken}`;
          return api(original);
        } catch (e) {
          setToken(null);
          setUser(null);
        }
      }
      return Promise.reject(error);
    };
    const id1 = api.interceptors.request.use(req);
    const id2 = api.interceptors.response.use((r) => r, resErr);
    return () => {
      api.interceptors.request.eject(id1);
      api.interceptors.response.eject(id2);
    };
  }, [token]);

  // fetch current user when token present
  useEffect(() => {
    let mounted = true;
    const fetchMe = async () => {
      if (!token) return;
      setIsLoading(true);
      try {
        const res = await api.get('/auth/me');
        if (mounted) setUser(res.data.user);
      } catch (err) {
        setToken(null);
        setUser(null);
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    fetchMe();
    return () => { mounted = false; };
  }, [token]);

  const login = async (creds) => {
    const res = await api.post('/auth/login', creds);
    setToken(res.data.accessToken);
    setUser(res.data.user);
    return res.data;
  };

  const register = async (data) => {
    const res = await api.post('/auth/register', data);
    setToken(res.data.accessToken);
    setUser(res.data.user);
    return res.data;
  };

  const logout = async () => {
    await api.post('/auth/logout');
    setToken(null);
    setUser(null);
  };

  const value = { user, token, login, register, logout, setUser, setToken, isLoading };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
