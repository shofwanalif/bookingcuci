import { services, type Service } from '@/lib/services';
import { notFound } from 'next/navigation';
import { Clock } from 'lucide-react';
import BookingForm from '@/components/Booking/BookingForm';
import { Input } from '@/components/ui/input';
import { Label } from '@radix-ui/react-label';
import { Calendar22 } from '@/components/Booking/Calendar';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    id: service.id,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const service = services.find((s: Service) => s.id === id);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.title} - Booking Service`,
    description: service.features.join(', '),
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { id } = await params;
  const service = services.find((s: Service) => s.id === id);

  if (!service) {
    notFound();
  }

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="max-w-screen-xl mx-auto px-4 w-full py-10 md:py-20 mt-10">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Service Details */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{service.title}</h1>
          <div className="text-2xl font-bold text-primary mb-4">{formatPrice(service.price)}</div>
          <div className="flex items-center gap-2 text-muted-foreground mb-6">
            <Clock className="h-5 w-5" />
            <span>{service.duration} menit</span>
          </div>
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Fitur Layanan</h2>
            <ul className="space-y-2">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Booking Form */}
        <div>
          <BookingForm />
        </div>
      </div>
    </div>
  );
}
