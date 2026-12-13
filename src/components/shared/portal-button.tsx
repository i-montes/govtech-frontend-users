import type { ComponentProps } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { actionClass } from '@/lib/portal/styles';
export function PortalButton({ className, ...props }: ComponentProps<typeof Button>) {
 return <Button className={cn(actionClass, className)} {...props} />;
}

