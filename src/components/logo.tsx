import { Compass } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2 font-bold text-xl text-primary font-headline', className)}>
      <Compass className="h-6 w-6" />
      <span>CareerCompass</span>
    </div>
  );
}
