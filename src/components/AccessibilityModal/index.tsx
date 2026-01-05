'use client';

import { useState } from 'react';
import { CloseIcon, LetterSpacingIcon, LineHeightIcon } from './icons';
import {
  OptionButton,
  TextSizeButton,
  ColorModeButton,
} from './components';
import { TextToSpeechControls, FloatingPlayer } from './TextToSpeech';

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
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative bg-white rounded-[24px] w-full max-w-[900px] mx-4 p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          aria-label="Close"
        >
          <CloseIcon className="text-gray-600" />
        </button>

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

        <section className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Text Style
          </h3>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <OptionButton
              isSelected={letterSpacing}
              onClick={() => setLetterSpacing(!letterSpacing)}
              icon={<LetterSpacingIcon className="text-gray-700" />}
              label="Letter Spacing"
            />
            <OptionButton
              isSelected={lineHeight}
              onClick={() => setLineHeight(!lineHeight)}
              icon={<LineHeightIcon className="text-gray-700" />}
              label="Line Height"
            />
          </div>

          <div className="flex rounded-xl overflow-hidden border-2 border-gray-200">
            <TextSizeButton
              size="default"
              isSelected={textSize === 'default'}
              onClick={() => setTextSize('default')}
              hasBorderRight
            />
            <TextSizeButton
              size="big"
              isSelected={textSize === 'big'}
              onClick={() => setTextSize('big')}
              hasBorderRight
            />
            <TextSizeButton
              size="more-big"
              isSelected={textSize === 'more-big'}
              onClick={() => setTextSize('more-big')}
            />
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Colors</h3>
          <div className="grid grid-cols-2 gap-4">
            <ColorModeButton
              mode="default"
              isSelected={colorMode === 'default'}
              onClick={() => setColorMode('default')}
            />
            <ColorModeButton
              mode="black-white"
              isSelected={colorMode === 'black-white'}
              onClick={() => setColorMode('black-white')}
            />
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Text to voice
          </h3>
          <div className="p-6 rounded-xl border-2 border-gray-200">
            <p className="text-sm text-gray-600 mb-4">
              Listen to the content of the page by clicking on listen below...
            </p>
            <TextToSpeechControls
              isPlaying={isPlaying}
              isPaused={isPaused}
              onPlay={handlePlay}
              onPause={handlePause}
              onResume={handleResume}
              onStop={handleStop}
            />
          </div>
        </section>
      </div>

      {isPlaying && (
        <FloatingPlayer
          isPaused={isPaused}
          onPause={handlePause}
          onResume={handleResume}
          onStop={handleStop}
        />
      )}
    </div>
  );
}
