import { z } from 'zod';

const today = new Date();
today.setHours(0, 0, 0, 0);

export const bookingSchema = z.object({
  namaLengkap: z.string().min(1, 'Nama lengkap harus diisi'),
  nomorPolisi: z.string().regex(/^[A-Z0-9\s]+$/, 'Nomor Polisi hanya boleh mengandung huruf kapital, angka dan spasi'),
  nomorTelepon: z
    .string()
    .min(10, 'Nomor telepon minimal 10 karakter')
    .regex(/^[0-9]+$/, 'Nomor HP hanya boleh mengandung angka'),
  tanggalBooking: z.date().min(today, 'Tanggal booking tidak boleh di masa lalu'),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
