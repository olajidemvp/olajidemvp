import React, { useState } from 'react';
import Header from './components/Header';
import TextInput from './components/TextInput';
import OutputDisplay from './components/OutputDisplay';
import ComparisonView from './components/ComparisonView';
import { useParaphrase } from './hooks/useParaphrase';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const { paraphrase, loading, error, result, clearError } = useParaphrase();

  const handleParaphrase = async () => {
    await paraphrase(inputText);
  };

  const handleClear = () => {
    setInputText('');
    clearError();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Error Alert */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <svg
              className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div className="flex-1">
              <h3 className="text-sm font-medium text-red-800">Error</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
            <button
              onClick={clearError}
              className="text-red-600 hover:text-red-800"
              aria-label="Dismiss error"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Input and Output Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <TextInput
            value={inputText}
            onChange={setInputText}
            disabled={loading}
          />
          <OutputDisplay text={result || ''} loading={loading} />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={handleParaphrase}
            disabled={loading || !inputText.trim()}
            className="btn-primary flex items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Processing...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Paraphrase
              </>
            )}
          </button>
          <button
            onClick={handleClear}
            disabled={loading}
            className="btn-secondary"
          >
            Clear
          </button>
        </div>

        {/* Comparison View */}
        {result && inputText && (
          <ComparisonView originalText={inputText} paraphrasedText={result} />
        )}

        {/* Info Section */}
        <div className="mt-8 card bg-blue-50 border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">About ParaphraseFlow</h3>
          <div className="text-sm text-blue-800 space-y-2">
            <p>
              ParaphraseFlow uses advanced AI to transform your text while maintaining meaning and clarity.
              The paraphrasing engine is designed to produce output with:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li><strong>High Perplexity:</strong> Diverse vocabulary and varied word choices</li>
              <li><strong>Moderate Burstiness:</strong> Natural variation in sentence structure and length</li>
              <li><strong>Professional Tone:</strong> Formal yet conversational language</li>
              <li><strong>Perfect Grammar:</strong> Impeccable spelling and grammar throughout</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-gray-200 bg-white">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>Powered by Claude Sonnet 4.5 | Built with React, TypeScript, and Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
