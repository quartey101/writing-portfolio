import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { PortfolioEntry } from '../lib/types';

export function useEntries() {
  const [entries, setEntries] = useState<PortfolioEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    supabase
      .from('entries')
      .select('*')
      .order('position', { ascending: true })
      .then(({ data, error }) => {
        if (!alive) return;
        if (error) {
          setError(error.message);
          setLoading(false);
          return;
        }
        setEntries((data ?? []) as PortfolioEntry[]);
        setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  return { entries, loading, error };
}
