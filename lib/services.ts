export interface Service {
  id: string;
  title: string;
  price: number;
  duration: number;
  features: string[];
}

export const services: Service[] = [
  {
    id: 'motor',
    title: 'Cuci Motor',
    price: 20000,
    duration: 15,
    features: ['Exterior wash', 'Cloth rubbing', 'Tire cleaning', 'Quick dry'],
  },
  {
    id: 'mobil',
    title: 'Cuci Mobil Reguler',
    price: 50000,
    duration: 60,
    features: ['Complete exterior wash', 'Interior vacuum cleaning', 'Dashboard polishing', 'Tire shine', 'Air freshener'],
  },
  {
    id: 'dump-truck',
    title: 'Cuci Dump Truck',
    price: 80000,
    duration: 90,
    features: ['Complete exterior wash', 'Interior vacuum cleaning', 'Dashboard polishing', 'Tire shine', 'Air freshener'],
  },
];
