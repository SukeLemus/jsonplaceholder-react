import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Hook reutilizable para obtener datos de la API.
 * @param {(signal: AbortSignal) => Promise<any>} fetcher función que consulta la API
 * @param {any[]} deps valores que, al cambiar, vuelven a disparar la consulta
 * @returns {{ data: any, setData: Function, loading: boolean, error: string|null, retry: Function }}
 */
export default function useFetch(fetcher, deps = []) {
  const [state, setState] = useState({ data: null, error: null, key: null });
  const [reloadKey, setReloadKey] = useState(0);
  const fetcherRef = useRef(fetcher);

  // Mantener siempre la versión más reciente del fetcher
  useEffect(() => {
    fetcherRef.current = fetcher;
  });

  // Clave única de la petición actual: cambia con las dependencias o al reintentar
  const requestKey = JSON.stringify([...deps, reloadKey]);

  useEffect(() => {
    const controller = new AbortController();

    fetcherRef
      .current(controller.signal)
      .then((data) => setState({ data, error: null, key: requestKey }))
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setState({ data: null, error: err.message, key: requestKey });
      });

    return () => controller.abort();
  }, [requestKey]);

  // Está cargando mientras la última respuesta no corresponda a la petición actual
  const loading = state.key !== requestKey;

  const setData = useCallback((updater) => {
    setState((s) => ({
      ...s,
      data: typeof updater === 'function' ? updater(s.data) : updater,
    }));
  }, []);

  const retry = useCallback(() => setReloadKey((k) => k + 1), []);

  return {
    data: state.data,
    setData,
    loading,
    error: loading ? null : state.error,
    retry,
  };
}
