// components/services/ServiceList.tsx
'use client';

import CardService from '@/components/serviceslist/CardService';
import { type Service } from '@/lib/services';

interface Props {
  services: Service[];
}

export default function ServiceList({ services }: Props) {
  return (
    <div className="max-w-screen-xl py-6 px-4 mx-auto">
      <div className="grid gap-7 md:grid-cols-3">
        {services.map((service) => (
          <CardService
            key={service.id}
            id={service.id}
            title={service.title}
            price={service.price}
            duration={service.duration}
            features={service.features}
          />
        ))}
      </div>
    </div>
  );
}
