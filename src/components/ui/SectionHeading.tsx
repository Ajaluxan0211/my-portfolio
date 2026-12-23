import type { ReactNode } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  rightSlot?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  rightSlot,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn('mb-12 md:mb-14', className)}>
      <div
        className={cn(
          'flex flex-col gap-5',
          align === 'center' && 'items-center text-center',
          rightSlot && 'md:flex-row md:items-end md:justify-between'
        )}
      >
        <div className={cn(align === 'center' ? 'max-w-2xl' : 'max-w-2xl')}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium tracking-wider text-indigo-600 uppercase dark:border-indigo-400/25 dark:bg-indigo-400/10 dark:text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
            {eyebrow}
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              {subtitle}
            </p>
          )}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </Reveal>
  );
}
