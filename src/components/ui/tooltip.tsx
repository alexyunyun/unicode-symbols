'use client';

import * as React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from '@/lib/utils';

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, side = 'top', align = 'center', ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      ref={ref}
      side={side}
      align={align}
      className={cn(
        'z-50 rounded-md bg-popover px-3 py-2 text-sm text-popover-foreground shadow-md border',
        'data-[state=delayed-open]:data-[side=top]:animate-slide-up-fade',
        'data-[state=delayed-open]:data-[side=bottom]:animate-slide-down-fade',
        'data-[state=delayed-open]:data-[side=left]:animate-slide-left-fade',
        'data-[state=delayed-open]:data-[side=right]:animate-slide-right-fade',
        'max-w-[280px] break-words',
        className,
      )}
      {...props}
    />
  </TooltipPrimitive.Portal>
));
TooltipContent.displayName = 'TooltipContent';