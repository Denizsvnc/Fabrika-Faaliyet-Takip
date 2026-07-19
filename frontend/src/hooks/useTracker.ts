import { useState, useCallback } from 'react';
import api from '../services/api';
import { UretimKaydi, SonucKaydi } from '../types/index.types';

export const useTracker = () => {
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('/data');
      return response.data;
    } catch (error) {
      console.error("Veri çekilirken hata oluştu:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveUretim = useCallback(async (yeniKayit: Omit<UretimKaydi, 'kayitNo'>) => {
    try {
      const response = await api.post('/uretim', yeniKayit);
      return response.data;
    } catch (error) {
      console.error("Kayıt eklenirken hata oluştu:", error);
    }
  }, []);

  return { fetchData, saveUretim, loading };
};