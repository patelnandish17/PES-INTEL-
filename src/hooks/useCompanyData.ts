import { useState, useEffect, useMemo } from 'react';
import { Company } from '../types/company';
import { generateMockCompanies } from '../services/mockData';

export function useCompanyData() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate Supabase/API fetch
    const fetchData = async () => {
      try {
        setLoading(true);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));
        const data = generateMockCompanies(25);
        setCompanies(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch placement intelligence data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getCompanyById = (id: string) => companies.find(c => c.id === id);

  return { companies, loading, error, getCompanyById };
}
