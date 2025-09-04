import ServiceList from '@/components/serviceslist/ServiceList';
import { services } from '@/lib/services';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Layanan',
  description: 'Daftar Layanan',
};

export default function page() {
  return (
    <div className="realtive pt-30">
      <div className="text-center">
        <h1 className="text-2xl md:text-4xl font-bold uppercase">Daftar Layanan</h1>
      </div>
      <ServiceList services={services} />
    </div>
  );
}
