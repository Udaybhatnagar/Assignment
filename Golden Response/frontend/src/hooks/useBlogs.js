import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

export const useBlogs = (params) => {
  return useQuery({ 
    queryKey: ['blogs', params], 
    queryFn: async () => {
      const res = await api.get('/blogs', { params });
      return res.data;
    },
    placeholderData: (previousData) => previousData
  });
};

export const useBlog = (slug) => useQuery({ 
  queryKey: ['blog', slug], 
  queryFn: async () => {
    const res = await api.get(`/blogs/${slug}`);
    return res.data.blog;
  }
});

export const useCreateBlog = () => {
  const qc = useQueryClient();
  return useMutation({ 
    mutationFn: (payload) => api.post('/blogs', payload), 
    onSuccess: () => qc.invalidateQueries({ queryKey: ['blogs'] })
  });
};
