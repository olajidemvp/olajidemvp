import { useState } from 'react';

interface ParaphraseResponse {
  success: boolean;
  original: string;
  paraphrased: string;
  timestamp: string;
}

interface ParaphraseError {
  error: string;
}

interface UseParaphraseReturn {
  paraphrase: (text: string) => Promise<void>;
  loading: boolean;
  error: string | null;
  result: string | null;
  clearError: () => void;
  clearResult: () => void;
}

export const useParaphrase = (): UseParaphraseReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  const paraphrase = async (text: string): Promise<void> => {
    if (!text || text.trim().length === 0) {
      setError('Please enter some text to paraphrase');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/paraphrase', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      const data: ParaphraseResponse | ParaphraseError = await response.json();

      if (!response.ok) {
        throw new Error(
          'error' in data ? data.error : 'Failed to paraphrase text'
        );
      }

      if ('paraphrased' in data) {
        setResult(data.paraphrased);
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      console.error('Paraphrase error:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => setError(null);
  const clearResult = () => setResult(null);

  return {
    paraphrase,
    loading,
    error,
    result,
    clearError,
    clearResult,
  };
};
