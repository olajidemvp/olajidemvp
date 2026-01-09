import React, { useState } from 'react';

interface ComparisonViewProps {
  originalText: string;
  paraphrasedText: string;
}

const ComparisonView: React.FC<ComparisonViewProps> = ({
  originalText,
  paraphrasedText,
}) => {
  const [copiedOriginal, setCopiedOriginal] = useState(false);
  const [copiedParaphrased, setCopiedParaphrased] = useState(false);

  const handleCopyOriginal = async () => {
    try {
      await navigator.clipboard.writeText(originalText);
      setCopiedOriginal(true);
      setTimeout(() => setCopiedOriginal(false), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  const handleCopyParaphrased = async () => {
    try {
      await navigator.clipboard.writeText(paraphrasedText);
      setCopiedParaphrased(true);
      setTimeout(() => setCopiedParaphrased(false), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  if (!originalText || !paraphrasedText) {
    return null;
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Side-by-Side Comparison</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Original Text */}
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-medium text-gray-700">Original</h3>
            <button
              onClick={handleCopyOriginal}
              className="text-xs text-primary-600 hover:text-primary-700 flex items-center gap-1"
            >
              {copiedOriginal ? (
                <>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied
                </>
              ) : (
                <>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </>
              )}
            </button>
          </div>
          <div className="flex-1 p-4 bg-gray-50 rounded-lg border border-gray-200 overflow-auto max-h-96">
            <p className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
              {originalText}
            </p>
          </div>
        </div>

        {/* Paraphrased Text */}
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-medium text-gray-700">Paraphrased</h3>
            <button
              onClick={handleCopyParaphrased}
              className="text-xs text-primary-600 hover:text-primary-700 flex items-center gap-1"
            >
              {copiedParaphrased ? (
                <>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied
                </>
              ) : (
                <>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </>
              )}
            </button>
          </div>
          <div className="flex-1 p-4 bg-primary-50 rounded-lg border border-primary-200 overflow-auto max-h-96">
            <p className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
              {paraphrasedText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonView;
