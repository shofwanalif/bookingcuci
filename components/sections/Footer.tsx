import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900">
      <div className="max-w-screen-xl mx-auto px-4 w-full py-10 md:py-16">
        <div className="grid md:grid-cols-3 gap-7">
          <div className="w-80">
            <Link href="/" className="mb-10 block">
              <Image src="/logowhite.png" alt="logo" width={128} height={69} />
            </Link>
            <p className="text-gray-400">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Minima, totam laboriosam nihil inventore voluptas exercitationem.
            </p>
          </div>
          <div className="flex gap-20">
            <div className="flex-1 md:flex-none">
              <h4 className="mb-8 text-xl font-semibold text-white">SHORTCUTS</h4>
              <ul className="list-item space-y-5 text-gray-400">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/tentangkami">Tentang Kami</Link>
                </li>
                <li>
                  <Link href="/kontak">Kontak</Link>
                </li>
              </ul>
            </div>
            <div className="flex-1 md:flex-none">
              <h4 className="mb-8 text-xl font-semibold text-white">IKUTI KAMI</h4>
              <ul className="list-item space-y-5 text-gray-400">
                <li>
                  <Link href="#">Instagram</Link>
                </li>
                <li>
                  <Link href="#">TikTok</Link>
                </li>
                <li>
                  <Link href="#">Facebook</Link>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <h4 className="mb-8 text-xl font-semibold text-white">KONTAK KAMI</h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-400">Jl. Tjilik Riwut Km.5 Kalimantan Tengah 74313, Indonesia</p>
              </div>
              <div>
                <p className="text-gray-400">+62 81348580189</p>
              </div>
              <div className="space-y-1">
                <Link href="mailto:contactmja101@gmail.com" className="text-gray-400">
                  contactmja101@gmail.com
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-screen-xl mx-auto px-4 border-t border-gray-500 py-8 text-center text-base text-gray-500">
        &copy; Copyright 2025 | Megah Jaya Abadi | All Rights Reserved
      </div>
    </footer>
  );
}
