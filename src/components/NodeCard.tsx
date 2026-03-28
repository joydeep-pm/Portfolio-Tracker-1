import { ArrowRight } from '@/components/icons';
import { NodeCard as NodeCardType } from '@/types';

interface NodeCardProps extends NodeCardType {
  href?: string;
}

export default function NodeCard({
  nodeLabel,
  title,
  count,
  themeColor,
  href,
}: NodeCardProps) {
  // Map theme colors to Tailwind classes
  const colorClasses = {
    blue: {
      border: 'hover:border-blue-500/60',
      text: 'text-blue-400',
      divider: 'bg-blue-500',
    },
    orange: {
      border: 'hover:border-orange-500/60',
      text: 'text-orange-400',
      divider: 'bg-orange-500',
    },
    green: {
      border: 'hover:border-green-500/60',
      text: 'text-green-400',
      divider: 'bg-green-500',
    },
    purple: {
      border: 'hover:border-purple-500/60',
      text: 'text-purple-400',
      divider: 'bg-purple-500',
    },
    red: {
      border: 'hover:border-red-500/60',
      text: 'text-red-400',
      divider: 'bg-red-500',
    },
    cyan: {
      border: 'hover:border-cyan-500/60',
      text: 'text-cyan-400',
      divider: 'bg-cyan-500',
    },
  };

  const colors = colorClasses[themeColor as keyof typeof colorClasses] || colorClasses.blue;

  const content = (
    <div
      className={`
        glass-card gpu-accel
        group
        relative flex flex-col gap-4
        p-3 md:p-5
        border border-white/[0.08]
        rounded-xl
        cursor-pointer
        overflow-hidden
        transition-all duration-300 ease-in-out
        hover:bg-[rgba(0,0,0,0.6)]
        ${colors.border}
      `.trim().replace(/\s+/g, ' ')}
    >
      {/* Header row */}
      <div className="flex items-center justify-between">
        {/* Node label */}
        <span className="text-[10px] font-semibold tracking-wider uppercase text-white/40">
          {nodeLabel}
        </span>

        {/* Count badge */}
        <div className="inline-flex items-center justify-center px-2 py-0.5 bg-white/5 rounded-full">
          <span className="text-xs font-semibold text-white/40">{count}</span>
        </div>
      </div>

      {/* Divider line - animated on hover */}
      <div
        className={`
          h-px w-full
          opacity-20
          transition-opacity duration-700
          group-hover:opacity-60
          ${colors.divider}
        `.trim().replace(/\s+/g, ' ')}
      />

      {/* Footer row */}
      <div className="flex items-center justify-between">
        {/* Category title */}
        <div className="flex-1">
          <h3
            className={`
              text-sm font-bold uppercase tracking-wide
              ${colors.text}
            `.trim().replace(/\s+/g, ' ')}
          >
            {title}
          </h3>
        </div>

        {/* Arrow icon */}
        <ArrowRight className={`w-4 h-4 ${colors.text}`} strokeWidth={2} />
      </div>
    </div>
  );

  // Return as anchor if href provided, otherwise div
  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    );
  }

  return <div role="button" tabIndex={0}>{content}</div>;
}
