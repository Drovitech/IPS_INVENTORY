import { useEffect, useState } from 'react';
import api from '../api/apiClient';

export default function useFetch(path) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    api.get(path).then((res) => {
      if (!mounted) return;
      setData(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
    return () => { mounted = false; };
  }, [path]);

  return { data, loading };
}
