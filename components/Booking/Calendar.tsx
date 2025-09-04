'use client';

import * as React from 'react';
import { ChevronDownIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface Calendar22Props {
  label: string;
  id: string;
  value?: Date;
  onChange?: (date: Date | undefined) => void;
}

const today = new Date();
today.setHours(0, 0, 0, 0);

export function Calendar22({ label, id, value, onChange }: Calendar22Props) {
  const [open, setOpen] = React.useState(false);

  const handleSelect = (date: Date | undefined) => {
    onChange?.(date);
    setOpen(false);
  };

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} className="px-1 text-sm">
        {label}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" id={id} className={cn('justify-between font-normal', !value && 'text-muted-foreground')}>
            {value ? value.toLocaleDateString('id-ID') : 'Pilih Tanggal'}
            <ChevronDownIcon />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar mode="single" selected={value} captionLayout="dropdown" onSelect={handleSelect} disabled={(date) => date < today} />
        </PopoverContent>
      </Popover>
    </div>
  );
}
