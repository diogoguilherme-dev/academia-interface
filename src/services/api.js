import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  const userData = localStorage.getItem('academia:userData');

  if (userData) {
    try {
      const parsedUser = JSON.parse(userData);
      const token = parsedUser?.token;

      if (token) {
        config.headers.authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Erro ao ler os dados do usuário do localStorage', error);
    }
  }

  return config;
});
