import { useQuery } from '@tanstack/react-query';
import api from '../services/api';

export const useMyBlogs = (page = 1, limit = 10) => {
  return useQuery({ 
    queryKey: ['myblogs', page, limit], 
    queryFn: async () => {
      const res = await api.get('/blogs/me/list', { params: { page, limit } });
      return res.data;
    },
    placeholderData: (previousData) => previousData
  });
};
