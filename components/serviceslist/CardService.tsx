'use client';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface ServiceCardProps {
  id: string;
  title: string;
  price: number;
  duration: number;
  features: string[];
  className?: string;
}

export default function CardService({ id, title, price, duration, features, className }: ServiceCardProps) {
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
  };
  return (
    <Card className={cn('w-full max-w-sm h-full flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-200 pt-0', className)}>
      <div className="flex flex-col h-full p-6">
        <CardHeader className="p-0 pb-4">
          <CardTitle className="text-xl font-semibold text-foreground line-clamp-2">{title}</CardTitle>
          <div className="text-3xl font-bold text-primary mt-2">{formatPrice(price)}</div>
        </CardHeader>
        <CardContent className="p-0 flex-1 overflow-hidden">
          <div className="flex items-center gap-2 text-muted-foreground mt-2 mb-4">
            <Clock className="h-4 w-4" /> <span className="text-sm font-medium">{duration} min</span>
          </div>
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                <span className="text-primary mt-1.5 text-xs flex-shrink-0">•</span> <span className="line-clamp-2">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="p-0 mt-6">
          <Button className="w-full font-medium bg-orange-500 hover:bg-orange-600" size="lg" asChild>
            <Link href={`/layanan/${id}`}>Booking Sekarang</Link>
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
}
