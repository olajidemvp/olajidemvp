import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">ParaphraseFlow</h1>
              <p className="text-sm text-gray-600">AI-Powered Text Transformation</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
            <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full font-medium">
              Powered by Claude
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
