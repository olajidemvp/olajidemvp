import React, { useState } from 'react';

interface OutputDisplayProps {
  text: string;
  loading?: boolean;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ text, loading = false }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  const characterCount = text.length;
  const wordCount = text.trim().length === 0
    ? 0
    : text.trim().split(/\s+/).length;

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-gray-800">Paraphrased Output</h2>
        <div className="flex items-center gap-4">
          {text && (
            <div className="flex gap-4 text-sm text-gray-600">
              <span>
                <span className="font-medium">{wordCount}</span> words
              </span>
              <span>
                <span className="font-medium">{characterCount}</span> characters
              </span>
            </div>
          )}
          {text && (
            <button
              onClick={handleCopy}
              className="btn-secondary flex items-center gap-2"
              title="Copy to clipboard"
            >
              {copied ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </>
              )}
            </button>
          )}
        </div>
      </div>
      <div className="relative min-h-[16rem]">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center gap-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="text-gray-600">Paraphrasing your text...</p>
            </div>
          </div>
        ) : text ? (
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 min-h-[16rem]">
            <p className="whitespace-pre-wrap font-mono text-sm text-gray-800 leading-relaxed">
              {text}
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-center h-64 text-gray-400">
            <p>Your paraphrased text will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputDisplay;
