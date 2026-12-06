import { useCallback, useEffect, useRef, useState } from 'react';

export function useFetch(url, { enabled = true, validate, onSuccess } = {}) {
  const [status, setStatus] = useState(() => (enabled ? 'loading' : 'success'));
  const [errorMessage, setErrorMessage] = useState('');
  const [requestKey, setRequestKey] = useState(0);

  const validateRef = useRef(validate);
  const onSuccessRef = useRef(onSuccess);

  useEffect(() => {
    validateRef.current = validate;
    onSuccessRef.current = onSuccess;
  }, [validate, onSuccess]);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Could not load savings groups (HTTP ${response.status}).`);
        }

        const data = await response.json();
        if (validateRef.current && !validateRef.current(data)) {
          throw new Error('The loaded groups file is not in the expected format.');
        }

        setStatus('success');
        setErrorMessage('');
        if (onSuccessRef.current) {
          onSuccessRef.current(data);
        }
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }
        setStatus('error');
        setErrorMessage(
          error.message || 'Something went wrong while loading the savings groups.'
        );
      }
    }

    load();

    return () => {
      controller.abort();
    };
  }, [url, enabled, requestKey]);

  const retry = useCallback(() => {
    setStatus('loading');
    setErrorMessage('');
    setRequestKey((prev) => prev + 1);
  }, []);

  return { status, errorMessage, retry };
}
