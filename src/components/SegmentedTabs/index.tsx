'use client';

import { cn } from '@/lib/utils';

export interface Tab {
  id: string;
  label: string;
}

interface SegmentedTabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
  variant?: 'light' | 'dark';
}

export default function SegmentedTabs({
  tabs,
  activeTab,
  onTabChange,
  className,
  variant = 'light',
}: SegmentedTabsProps) {
  const isDark = variant === 'dark';

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full overflow-x-auto scrollbar-hide max-w-full',
        isDark ? 'bg-white/20 p-1' : 'bg-[#EBEBEB] p-1',
        className
      )}
      role="tablist"
    >
      {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              'flex-shrink-0 px-4 md:px-5 py-2 md:py-2.5 text-[13px] md:text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap',
              'focus:outline-none focus-visible:bg-white/30',
              isDark
                ? isActive
                  ? 'bg-white text-[#333333]'
                  : 'text-white hover:text-white/80'
                : isActive
                  ? 'bg-white text-[#333333] shadow-sm'
                  : 'text-[#666666] hover:text-[#333333]'
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
