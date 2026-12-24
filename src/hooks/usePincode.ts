import { useCallback, useEffect, useRef, useState } from 'react';
import { Place, searchPlaces } from '../api';

const usePincode = () => {
  const [results, setResults] = useState<Place[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const currentRequest = useRef<AbortController | null>(null);

  // Cancel an unfinished request if the component goes away.
  useEffect(() => () => currentRequest.current?.abort(), []);

  const search = useCallback(async (text: string) => {
    // A new search cancels the previous one, so old results never overwrite new ones.
    currentRequest.current?.abort();
    const request = new AbortController();
    currentRequest.current = request;

    setQuery(text);
    setResults([]);
    setError(null);
    setLoading(true);

    const places = await searchPlaces(text, request.signal).catch(() => null);
    if (request.signal.aborted) return;

    setLoading(false);
    if (places === null) {
      setError("Couldn't load results. Please check your internet connection and try again.");
    } else if (places.length === 0) {
      setError(`No results found for "${text}". Check the spelling or add a city or country.`);
    } else {
      setResults(places);
    }
  }, []);

  return { results, query, loading, error, search };
};

export default usePincode;
