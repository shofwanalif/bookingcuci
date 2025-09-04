'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Calendar22 } from '@/components/Booking/Calendar';
import { bookingSchema, type BookingFormValues } from '@/lib/validationBooking';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

export default function BookingForm() {
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      namaLengkap: '',
      nomorPolisi: '',
      nomorTelepon: '',
      tanggalBooking: undefined,
    },
  });

  const { handleSubmit, control } = form;

  const onSubmit = handleSubmit((values) => {
    alert(
      `Nama Lengkap: ${values.namaLengkap} Nomor Polisi: ${values.nomorPolisi} Nomor Telepon: ${
        values.nomorTelepon
      } Tanggal Booking: ${values.tanggalBooking?.toLocaleDateString('id-ID')}`
    );
  });

  return (
    <div>
      <Form {...form}>
        <form onSubmit={onSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Booking Layanan</CardTitle>
              <p className="text-sm text-muted-foreground">Silakan isi form berikut untuk memesan layanan</p>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              {/* Baris pertama: Nama & Nomor Polisi */}
              <div className="flex flex-col gap-6 md:flex-row">
                <FormField
                  control={control}
                  name="namaLengkap"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Nama Lengkap</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={control}
                  name="nomorPolisi"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Nomor Polisi</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Baris kedua: Nomor Telepon & Tanggal Booking */}
              <div className="flex flex-col gap-6 md:flex-row">
                <FormField
                  control={control}
                  name="nomorTelepon"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Nomor Telepon</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={control}
                  name="tanggalBooking"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormControl>
                        <Calendar22 label="Tanggal Booking" id="tanggal-booking" value={field.value} onChange={field.onChange} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-orange-primary hover:bg-orange-secondary">Kirim</Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
