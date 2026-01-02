'use client';

import { useState } from 'react';

interface AccessibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TextSize = 'default' | 'big' | 'more-big';
type ColorMode = 'default' | 'black-white';

export default function AccessibilityModal({
  isOpen,
  onClose,
}: AccessibilityModalProps) {
  const [letterSpacing, setLetterSpacing] = useState(false);
  const [lineHeight, setLineHeight] = useState(false);
  const [textSize, setTextSize] = useState<TextSize>('default');
  const [colorMode, setColorMode] = useState<ColorMode>('default');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const handleReset = () => {
    setLetterSpacing(false);
    setLineHeight(false);
    setTextSize('default');
    setColorMode('default');
    setIsPlaying(false);
    setIsPaused(false);
  };

  const handlePlay = () => {
    setIsPlaying(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(true);
  };

  const handleResume = () => {
    setIsPaused(false);
  };

  const handleStop = () => {
    setIsPlaying(false);
    setIsPaused(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative bg-white rounded-[24px] w-full max-w-[900px] mx-4 p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          aria-label="Close"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 text-gray-600"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Header */}
        <div className="flex items-center justify-between mb-8 pr-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Accessibility Controls
          </h2>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-[#680c61] hover:underline text-sm font-medium hidden md:block"
            >
              Read about our accessibility statement
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-2 bg-[#680c61] text-white rounded-full text-sm font-semibold hover:bg-[#5a0a54] transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Text Style Section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Text Style
          </h3>

          {/* Letter Spacing & Line Height */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <button
              type="button"
              onClick={() => setLetterSpacing(!letterSpacing)}
              className={`relative p-6 flex flex-col items-center justify-center gap-2 rounded-xl border-2 bg-white hover:bg-gray-50 ${
                letterSpacing
                  ? 'border-transparent bg-gradient-to-r from-[#680C61] via-[#D10057] via-[#DF0041] to-[#FF5B51]'
                  : 'border-gray-200'
              }`}
              style={
                letterSpacing
                  ? {
                      backgroundClip: 'padding-box, border-box',
                      backgroundOrigin: 'padding-box, border-box',
                      background:
                        'linear-gradient(white, white) padding-box, linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%) border-box',
                    }
                  : {}
              }
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6 text-gray-700"
              >
                <path d="M8 12h8" />
                <path d="M5 12l3-3m-3 3l3 3" />
                <path d="M19 12l-3-3m3 3l-3 3" />
              </svg>
              <span className="text-sm font-medium text-gray-700">
                Letter Spacing
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLineHeight(!lineHeight)}
              className={`relative p-6 flex flex-col items-center justify-center gap-2 rounded-xl border-2 bg-white hover:bg-gray-50 ${
                lineHeight ? 'border-transparent' : 'border-gray-200'
              }`}
              style={
                lineHeight
                  ? {
                      background:
                        'linear-gradient(white, white) padding-box, linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%) border-box',
                    }
                  : {}
              }
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6 text-gray-700"
              >
                <path d="M12 5v14" />
                <path d="M12 5l-3 3m3-3l3 3" />
                <path d="M12 19l-3-3m3 3l3-3" />
              </svg>
              <span className="text-sm font-medium text-gray-700">
                Line Height
              </span>
            </button>
          </div>

          {/* Text Size Options */}
          <div className="flex rounded-xl overflow-hidden border-2 border-gray-200">
            <button
              type="button"
              onClick={() => setTextSize('default')}
              className={`flex-1 p-6 flex flex-col items-center justify-center gap-2 bg-white hover:bg-gray-50 border-r-2 border-gray-200 ${
                textSize === 'default'
                  ? 'relative z-10 !border-transparent rounded-xl'
                  : ''
              }`}
              style={
                textSize === 'default'
                  ? {
                      background:
                        'linear-gradient(white, white) padding-box, linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%) border-box',
                      border: '2px solid transparent',
                    }
                  : {}
              }
            >
              <div className="flex flex-col items-center">
                <span className="text-lg font-medium text-gray-700">A</span>
                <span className="w-4 h-0.5 bg-gray-700 mt-0.5" />
              </div>
              <span className="text-sm font-medium text-gray-700">Default</span>
            </button>

            <button
              type="button"
              onClick={() => setTextSize('big')}
              className={`flex-1 p-6 flex flex-col items-center justify-center gap-2 bg-white hover:bg-gray-50 border-r-2 border-gray-200 ${
                textSize === 'big'
                  ? 'relative z-10 !border-transparent rounded-xl'
                  : ''
              }`}
              style={
                textSize === 'big'
                  ? {
                      background:
                        'linear-gradient(white, white) padding-box, linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%) border-box',
                      border: '2px solid transparent',
                    }
                  : {}
              }
            >
              <span className="text-2xl font-medium text-gray-700">A</span>
              <span className="text-sm font-medium text-gray-700">Big</span>
            </button>

            <button
              type="button"
              onClick={() => setTextSize('more-big')}
              className={`flex-1 p-6 flex flex-col items-center justify-center gap-2 bg-white hover:bg-gray-50 ${
                textSize === 'more-big'
                  ? 'relative z-10 !border-transparent rounded-xl'
                  : ''
              }`}
              style={
                textSize === 'more-big'
                  ? {
                      background:
                        'linear-gradient(white, white) padding-box, linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%) border-box',
                      border: '2px solid transparent',
                    }
                  : {}
              }
            >
              <span className="text-3xl font-medium text-gray-700">A</span>
              <span className="text-sm font-medium text-gray-700">
                More Big
              </span>
            </button>
          </div>
        </div>

        {/* Colors Section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Colors</h3>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setColorMode('default')}
              className={`p-6 flex flex-col items-center justify-center gap-2 rounded-xl border-2 bg-white hover:bg-gray-50 ${
                colorMode === 'default'
                  ? 'border-transparent'
                  : 'border-gray-200'
              }`}
              style={
                colorMode === 'default'
                  ? {
                      background:
                        'linear-gradient(white, white) padding-box, linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%) border-box',
                    }
                  : {}
              }
            >
              <div className="flex flex-col items-center gap-0.5">
                <span className="w-3 h-3 rounded-full bg-[#680c61]" />
                <div className="flex gap-0.5">
                  <span className="w-3 h-3 rounded-full bg-[#D10057]" />
                  <span className="w-3 h-3 rounded-full bg-gray-400" />
                </div>
              </div>
              <span className="text-sm font-medium text-gray-700">Default</span>
            </button>

            <button
              type="button"
              onClick={() => setColorMode('black-white')}
              className={`p-6 flex flex-col items-center justify-center gap-2 rounded-xl border-2 bg-white hover:bg-gray-50 ${
                colorMode === 'black-white'
                  ? 'border-transparent'
                  : 'border-gray-200'
              }`}
              style={
                colorMode === 'black-white'
                  ? {
                      background:
                        'linear-gradient(white, white) padding-box, linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%) border-box',
                    }
                  : {}
              }
            >
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-gray-900" />
                <span className="w-3 h-3 rounded-full bg-gray-400" />
              </div>
              <span className="text-sm font-medium text-gray-700">
                Black & White
              </span>
            </button>
          </div>
        </div>

        {/* Text to Voice Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Text to voice
          </h3>
          <div className="p-6 rounded-xl border-2 border-gray-200">
            <p className="text-sm text-gray-600 mb-4">
              Listen to the content of the page by clicking on listen below...
            </p>

            {!isPlaying ? (
              /* Not Playing State */
              <div className="inline-flex items-center border border-gray-200 rounded-full overflow-hidden">
                {/* Menu */}
                <button
                  type="button"
                  className="p-3 hover:bg-gray-100 transition-colors border-r border-gray-200"
                  aria-label="Menu"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-4 h-4 text-gray-600"
                  >
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                </button>
                {/* Listen to page */}
                <button
                  type="button"
                  onClick={handlePlay}
                  className="px-4 py-2 flex items-center gap-2 hover:bg-gray-100 transition-colors border-r border-gray-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-4 h-4 text-gray-600"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                  <span className="text-sm text-gray-700">Listen to page</span>
                </button>
                {/* Play */}
                <button
                  type="button"
                  onClick={handlePlay}
                  className="p-3 hover:bg-gray-100 transition-colors"
                  aria-label="Play"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 text-[#680c61]"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </button>
              </div>
            ) : (
              /* Playing State */
              <div className="inline-flex items-center border border-gray-200 rounded-full overflow-hidden">
                {/* Menu */}
                <button
                  type="button"
                  className="p-3 hover:bg-gray-100 transition-colors border-r border-gray-200"
                  aria-label="Menu"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-4 h-4 text-gray-600"
                  >
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                </button>
                {/* Listen to page - Active */}
                <button
                  type="button"
                  className="px-4 py-2 flex items-center gap-2 bg-[#273239] text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-4 h-4"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                  <span className="text-sm font-medium">Listen to page</span>
                </button>
                {/* Pause/Resume */}
                <button
                  type="button"
                  onClick={isPaused ? handleResume : handlePause}
                  className="p-3 hover:bg-gray-100 transition-colors border-l border-gray-200"
                  aria-label={isPaused ? 'Resume' : 'Pause'}
                >
                  {isPaused ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 text-green-600"
                    >
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 text-green-600"
                    >
                      <rect x="6" y="4" width="4" height="16" />
                      <rect x="14" y="4" width="4" height="16" />
                    </svg>
                  )}
                </button>
                {/* Stop */}
                <button
                  type="button"
                  onClick={handleStop}
                  className="p-3 hover:bg-gray-100 transition-colors border-l border-gray-200"
                  aria-label="Stop"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 text-red-500"
                  >
                    <rect x="6" y="6" width="12" height="12" />
                  </svg>
                </button>
                {/* Rewind */}
                <button
                  type="button"
                  className="p-3 hover:bg-gray-100 transition-colors border-l border-gray-200"
                  aria-label="Rewind"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 text-gray-600"
                  >
                    <polygon points="11 19 2 12 11 5 11 19" />
                    <polygon points="22 19 13 12 22 5 22 19" />
                  </svg>
                </button>
                {/* Forward */}
                <button
                  type="button"
                  className="p-3 hover:bg-gray-100 transition-colors border-l border-gray-200"
                  aria-label="Forward"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 text-gray-600"
                  >
                    <polygon points="13 19 22 12 13 5 13 19" />
                    <polygon points="2 19 11 12 2 5 2 19" />
                  </svg>
                </button>
                {/* Volume */}
                <button
                  type="button"
                  className="p-3 hover:bg-gray-100 transition-colors border-l border-gray-200"
                  aria-label="Volume"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-4 h-4 text-gray-600"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                </button>
                {/* Headphones */}
                <button
                  type="button"
                  className="p-3 hover:bg-gray-100 transition-colors border-l border-gray-200"
                  aria-label="Headphones"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-4 h-4 text-gray-600"
                  >
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                  </svg>
                </button>
                {/* Close */}
                <button
                  type="button"
                  onClick={handleStop}
                  className="p-3 hover:bg-gray-100 transition-colors border-l border-gray-200"
                  aria-label="Close player"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-4 h-4 text-gray-600"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Player Bar - Only visible when playing */}
      {isPlaying && (
        <div className="fixed bottom-6 right-6 bg-white rounded-full shadow-lg border border-gray-200 px-4 py-2 flex items-center gap-3 z-[101]">
          {/* Volume */}
          <button
            type="button"
            className="p-2 hover:bg-gray-100 rounded-full"
            aria-label="Volume"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4 text-gray-600"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          </button>
          {/* Pause/Resume */}
          <button
            type="button"
            onClick={isPaused ? handleResume : handlePause}
            className="p-2 hover:bg-gray-100 rounded-full"
            aria-label={isPaused ? 'Resume' : 'Pause'}
          >
            {isPaused ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 text-green-600"
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 text-green-600"
              >
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            )}
          </button>
          {/* Rewind */}
          <button
            type="button"
            className="p-2 hover:bg-gray-100 rounded-full"
            aria-label="Rewind"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4 text-gray-600"
            >
              <polygon points="11 19 2 12 11 5 11 19" />
              <polygon points="22 19 13 12 22 5 22 19" />
            </svg>
          </button>
          {/* Forward */}
          <button
            type="button"
            className="p-2 hover:bg-gray-100 rounded-full"
            aria-label="Forward"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4 text-gray-600"
            >
              <polygon points="13 19 22 12 13 5 13 19" />
              <polygon points="2 19 11 12 2 5 2 19" />
            </svg>
          </button>
          {/* Automatic Scrolling */}
          <span className="text-sm text-gray-600">
            Automatic Scrolling : <span className="text-[#680c61]">On</span>
          </span>
          {/* Close */}
          <button
            type="button"
            onClick={handleStop}
            className="p-2 hover:bg-gray-100 rounded-full"
            aria-label="Close player"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4 text-gray-600"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
