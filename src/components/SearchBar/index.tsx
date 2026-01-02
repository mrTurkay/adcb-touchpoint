'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';

interface SearchBarProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  onFocusChange?: (isFocused: boolean) => void;
  onSubmit?: (value: string) => void;
}

const SearchBar = ({
  value = '',
  onChange,
  placeholder = 'What are you looking for?',
  onFocusChange,
  onSubmit,
}: SearchBarProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isActive = isFocused || value.length > 0;

  const handleFocus = () => {
    setIsFocused(true);
    onFocusChange?.(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    onFocusChange?.(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      inputRef.current?.blur();
      onSubmit?.(value);
    }
  };

  return (
    <div
      className={`w-full max-w-[867px] h-[60px] md:h-[85px] px-6 md:px-8 flex items-center justify-between rounded-[200px] border shadow-[0_24px_100px_rgba(0,0,0,0.25)] transition-all duration-300 ${
        isActive
          ? 'bg-white border-gray-200'
          : 'bg-white/20 backdrop-blur-[25px] border-white/15'
      }`}
    >
      <div className="flex items-center gap-4 flex-1">
        <span
          className={isActive ? 'text-gray-400' : 'text-white/60'}
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-4 h-4"
          >
            <circle cx="11" cy="11" r="6" />
            <path d="m20 20-4.35-4.35" />
          </svg>
        </span>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={e => onChange?.(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`flex-1 bg-transparent text-base focus:outline-none ${
            isActive
              ? 'text-gray-900 placeholder:text-gray-400'
              : 'text-white/80 placeholder:text-white/40'
          }`}
          aria-label="Search"
        />
      </div>
      {value && (
        <button
          type="button"
          onClick={() => onChange?.('')}
          className="hover:opacity-80 transition-opacity ml-[50px]"
          aria-label="Clear search"
        >
          <Image
            src="/offers/cancel.png"
            alt=""
            width={20}
            height={20}
            className={`w-5 h-5 transition-all ${isActive ? 'invert-[0.5]' : ''}`}
          />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
