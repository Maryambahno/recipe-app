import { useEffect, useReducer } from 'react';

const initialState = {
  data: null,
  loading: true,
  error: '',
};

function fetchReducer(state, action) {
  switch (action.type) {
    case 'loading':
      return { data: null, loading: true, error: '' };
    case 'success':
      return { data: action.payload, loading: false, error: '' };
    case 'error':
      return { data: null, loading: false, error: action.payload };
    default:
      return state;
  }
}

export default function useFetch(url) {
  const [state, dispatch] = useReducer(fetchReducer, initialState);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      dispatch({ type: 'loading' });

      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('Kunde inte hämta data. Försök igen senare.');
        }

        const data = await response.json();
        dispatch({ type: 'success', payload: data });
      } catch (err) {
        if (err.name !== 'AbortError') {
          dispatch({ type: 'error', payload: err.message });
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, [url]);

  return state;
}
