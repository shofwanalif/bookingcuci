import Hero from '@/components/sections/Hero';
import ServiceList from '@/components/serviceslist/ServiceList';
import AccordionFaq from '@/components/sections/AccordionFaq';
import { services } from '@/lib/services';
import { faqList } from '@/lib/faqList';

export default function Home() {
  return (
    <div>
      <Hero />
      <div className="bg-white pt-10">
        <div className="text-center">
          <h1 className="text-2xl md:text-4xl font-bold uppercase">Daftar Layanan</h1>
          <p className="py-3">Pilih layanan sesuai kebutuhan anda</p>
        </div>
        <ServiceList services={services} />
      </div>
      <div>
        <div className="text-center">
          <h1 className="text-2xl md:text-4xl font-bold uppercase">faq</h1>
          <p className="py-3">Pilih layanan sesuai kebutuhan anda</p>
        </div>
        <AccordionFaq items={faqList} />
      </div>
    </div>
  );
}
