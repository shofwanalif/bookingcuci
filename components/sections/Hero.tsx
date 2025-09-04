import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { FaLocationCrosshairs, FaClock } from 'react-icons/fa6';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <div className="relative h-auto lg:h-screen text-white overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-4 w-full py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mt-20 lg:mt-28">
          <div className="relative order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-xl shadow-xl">
              <Image src="/hero.jpg" alt="Professional car wash service" width={800} height={600} className="w-full h-auto object-cover" priority />
            </div>
          </div>

          <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                Bersih Profesional <span className="text-orange-primary">Praktis Kekinian! </span>
              </h1>
              <p className="text-sm lg:text-xl text-muted-foreground max-w-lg">
                Experience professional car wash services that bring out your natural beauty. From exterior detailing to interior deep cleaning, we
                make your car look brand new.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-orange-primary hover:bg-orange-secondary" asChild>
                <Link href="/layanan">
                  Booking Sekarang
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border border-orange-primary hover:bg-orange-primary hover:text-white bg-transparent text-gray-800"
                asChild
              >
                <Link href="/kontak">Hubungi Kami</Link>
              </Button>
            </div>
            <div className="flex items-center gap-6 py-3">
              <div className="flex items-center gap-2">
                <FaLocationCrosshairs className="h-5 w-5 text-gray-400" />
                <span className="text-gray-800 font-semibold">Jl. Tjilik Riwut Km.5</span>
              </div>
              <div className="flex items-center gap-2">
                <FaClock className="h-5 w-5 text-gray-400" />
                <span className="text-gray-800 font-semibold">07.00 - 16.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
