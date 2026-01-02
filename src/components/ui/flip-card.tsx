
'use client';

import { cn } from "@/lib/utils";

type FlipCardProps = {
  isFlipped: boolean;
  className?: string;
  children: React.ReactNode;
};

export function FlipCard({ isFlipped, className, children }: FlipCardProps) {
  return (
    <div className={cn("perspective-1000", className)}>
      <div
        className={cn(
          "relative h-full w-full transform-style-3d transition-transform duration-700",
          isFlipped ? "rotate-y-180" : ""
        )}
      >
        {children}
      </div>
    </div>
  );
}

type FlipCardSideProps = {
    children: React.ReactNode;
    className?: string;
}

export function FlipCardFront({ children, className }: FlipCardSideProps) {
  return (
    <div className={cn("absolute h-full w-full backface-hidden overflow-hidden rounded-lg border bg-card text-card-foreground", className)}>
      {children}
    </div>
  );
}

export function FlipCardBack({ children, className }: FlipCardSideProps) {
  return (
    <div className={cn("absolute h-full w-full backface-hidden rotate-y-180 overflow-hidden rounded-lg border bg-card text-card-foreground", className)}>
      {children}
    </div>
  );
}
