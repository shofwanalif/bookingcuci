'use client';

import { IoClose, IoMenu } from 'react-icons/io5';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import clsx from 'clsx';

export default function Navlink() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center p-2 justify-center text-sm text-gray-500 rounded-md md:hidden hover:bg-gray-100"
      >
        {!open ? <IoMenu className="size-8" /> : <IoClose className="size-8" />}
      </button>

      <div
        className={clsx('w-full md:block md:w-auto', {
          hidden: !open,
        })}
      >
        <ul className="flex flex-col font-semibold text-sm uppercase p-4 mt-4 rounded-sm bg-gray-50 md:flex-row md:items-center md:space-x-10 md:p-0 md:mt-0 md:border-0 md:bg-white">
          <li>
            <Link href="/" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
              Home
            </Link>
          </li>
          <li>
            <Link href="/layanan" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
              Layanan
            </Link>
          </li>
          <li>
            <Link href="/tentangkami" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
              tentang kami
            </Link>
          </li>
          <li>
            <Link href="/kontak" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
              kontak
            </Link>
          </li>
          <li>
            <Link href="/reservasi" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
              reservasi
            </Link>
          </li>
          <li>
            <Link href="/admin/dashboard" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
              dashboard
            </Link>
          </li>
          <li>
            <Link href="/admin/manage" className="block py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0">
              manage
            </Link>
          </li>
          <li className="pt-2 md:pt-0">
            <Button asChild className="bg-orange-primary hover:bg-orange-secondary">
              <Link href="/signin">SignIn</Link>
            </Button>
          </li>
        </ul>
      </div>
    </>
  );
}
