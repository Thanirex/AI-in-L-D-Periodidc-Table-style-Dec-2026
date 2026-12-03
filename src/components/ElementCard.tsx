import React from 'react';
import { DeploymentCase } from '../types';
import { AI_TYPE_SHAPES, CATEGORY_STYLES } from '../theme';

interface ElementCardProps {
  item: DeploymentCase;
  dimmed?: boolean;
  onSelect: (item: DeploymentCase) => void;
}

export const ElementCard: React.FC<ElementCardProps> = ({
  item,
  dimmed = false,
  onSelect,
}) => {
  const catStyle = CATEGORY_STYLES[item.category];
  const shape = AI_TYPE_SHAPES[item.ai_type];

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      title={`${item.number}. ${item.company} — ${item.title} (${item.ai_type})`}
      className={[
        'group relative flex flex-col justify-between rounded-md border p-2 text-left transition-all duration-150',
        'min-h-[96px] w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:ring-offset-1',
        catStyle.tileBg,
        catStyle.tileBorder,
        catStyle.tileHover,
        'hover:-translate-y-0.5 hover:shadow-md hover:z-10',
        dimmed ? 'opacity-20 grayscale hover:opacity-80 hover:grayscale-0' : 'opacity-100',
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-1">
        <span className="font-mono-code text-[10px] font-semibold leading-none text-neutral-900/75">
          {item.number}
        </span>
        <span
          className="text-[9px] leading-none text-neutral-900/75"
          title={item.ai_type}
          aria-hidden="true"
        >
          {shape}
        </span>
      </div>

      <div className="my-1">
        <span className="font-mono-code text-[22px] font-bold leading-none tracking-tight text-neutral-950">
          {item.symbol}
        </span>
      </div>

      <div className="space-y-0.5 overflow-hidden">
        <p className="truncate text-[11px] font-bold leading-tight text-neutral-950">
          {item.company}
        </p>
        <p className="line-clamp-2 text-[9.5px] leading-[1.2] text-neutral-900/80">
          {item.title}
        </p>
      </div>
    </button>
  );
};
