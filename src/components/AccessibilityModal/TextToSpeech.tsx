'use client';

import {
  MenuIcon,
  VolumeIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  RewindIcon,
  ForwardIcon,
  HeadphonesIcon,
  CloseIcon,
} from './icons';
import { PlayerButton } from './components';

interface TextToSpeechControlsProps {
  isPlaying: boolean;
  isPaused: boolean;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

export function TextToSpeechControls({
  isPlaying,
  isPaused,
  onPlay,
  onPause,
  onResume,
  onStop,
}: TextToSpeechControlsProps) {
  if (!isPlaying) {
    return (
      <div className="inline-flex items-center border border-gray-200 rounded-full overflow-hidden">
        <PlayerButton
          icon={<MenuIcon className="text-gray-600" />}
          label="Menu"
          hasBorderRight
        />
        <button
          type="button"
          onClick={onPlay}
          className="px-4 py-2 flex items-center gap-2 hover:bg-gray-100 transition-colors border-r border-gray-200"
        >
          <VolumeIcon className="text-gray-600" />
          <span className="text-sm text-gray-700">Listen to page</span>
        </button>
        <PlayerButton
          onClick={onPlay}
          icon={<PlayIcon className="text-[#680c61]" />}
          label="Play"
        />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center border border-gray-200 rounded-full overflow-hidden">
      <PlayerButton
        icon={<MenuIcon className="text-gray-600" />}
        label="Menu"
        hasBorderRight
      />
      <button
        type="button"
        className="px-4 py-2 flex items-center gap-2 bg-[#273239] text-white"
      >
        <VolumeIcon className="text-white" />
        <span className="text-sm font-medium">Listen to page</span>
      </button>
      <PlayerButton
        onClick={isPaused ? onResume : onPause}
        icon={
          isPaused ? (
            <PlayIcon className="text-green-600" />
          ) : (
            <PauseIcon className="text-green-600" />
          )
        }
        label={isPaused ? 'Resume' : 'Pause'}
        hasBorderLeft
      />
      <PlayerButton
        onClick={onStop}
        icon={<StopIcon className="text-red-500" />}
        label="Stop"
        hasBorderLeft
      />
      <PlayerButton
        icon={<RewindIcon className="text-gray-600" />}
        label="Rewind"
        hasBorderLeft
      />
      <PlayerButton
        icon={<ForwardIcon className="text-gray-600" />}
        label="Forward"
        hasBorderLeft
      />
      <PlayerButton
        icon={<VolumeIcon className="text-gray-600" />}
        label="Volume"
        hasBorderLeft
      />
      <PlayerButton
        icon={<HeadphonesIcon className="text-gray-600" />}
        label="Headphones"
        hasBorderLeft
      />
      <PlayerButton
        onClick={onStop}
        icon={<CloseIcon className="w-4 h-4 text-gray-600" />}
        label="Close player"
        hasBorderLeft
      />
    </div>
  );
}

// ============================================
// Floating Player Bar
// ============================================

interface FloatingPlayerProps {
  isPaused: boolean;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

export function FloatingPlayer({
  isPaused,
  onPause,
  onResume,
  onStop,
}: FloatingPlayerProps) {
  return (
    <div className="fixed bottom-6 right-6 bg-white rounded-full shadow-lg border border-gray-200 px-4 py-2 flex items-center gap-3 z-[101]">
      <button
        type="button"
        className="p-2 hover:bg-gray-100 rounded-full"
        aria-label="Volume"
      >
        <VolumeIcon className="text-gray-600" />
      </button>
      <button
        type="button"
        onClick={isPaused ? onResume : onPause}
        className="p-2 hover:bg-gray-100 rounded-full"
        aria-label={isPaused ? 'Resume' : 'Pause'}
      >
        {isPaused ? (
          <PlayIcon className="text-green-600" />
        ) : (
          <PauseIcon className="text-green-600" />
        )}
      </button>
      <button
        type="button"
        className="p-2 hover:bg-gray-100 rounded-full"
        aria-label="Rewind"
      >
        <RewindIcon className="text-gray-600" />
      </button>
      <button
        type="button"
        className="p-2 hover:bg-gray-100 rounded-full"
        aria-label="Forward"
      >
        <ForwardIcon className="text-gray-600" />
      </button>
      <span className="text-sm text-gray-600">
        Automatic Scrolling : <span className="text-[#680c61]">On</span>
      </span>
      <button
        type="button"
        onClick={onStop}
        className="p-2 hover:bg-gray-100 rounded-full"
        aria-label="Close player"
      >
        <CloseIcon className="w-4 h-4 text-gray-600" />
      </button>
    </div>
  );
}
