import React from 'react';

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

const TextInput: React.FC<TextInputProps> = ({
  value,
  onChange,
  placeholder = 'Enter text to paraphrase...',
  disabled = false,
}) => {
  const characterCount = value.length;
  const wordCount = value.trim().length === 0
    ? 0
    : value.trim().split(/\s+/).length;

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-gray-800">Input Text</h2>
        <div className="flex gap-4 text-sm text-gray-600">
          <span>
            <span className="font-medium">{wordCount}</span> words
          </span>
          <span>
            <span className="font-medium">{characterCount}</span> characters
          </span>
        </div>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="input-field resize-none h-64 font-mono text-sm"
        spellCheck="true"
      />
    </div>
  );
};

export default TextInput;
