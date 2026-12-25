import { type ReactNode } from 'react';
import { cn } from '@/utils/cn';

type Level = 1 | 2 | 3 | 4;

interface HeadingProps {
  level?: Level;
  children: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p';
}

const sizeMap: Record<Level, string> = {
  1: 'text-5xl leading-[1.05] md:text-7xl',
  2: 'text-4xl leading-[1.08] md:text-5xl',
  3: 'text-h3',
  4: 'text-h4',
};

export function Heading({
  level = 2,
  children,
  className,
  as,
}: HeadingProps) {
  const Tag = as ?? (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4');
  return (
    <Tag
      className={cn(
        'font-heading font-normal text-espresso tracking-tight',
        sizeMap[level],
        className
      )}
    >
      {children}
    </Tag>
  );
}
