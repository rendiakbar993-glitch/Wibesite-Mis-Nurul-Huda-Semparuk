import { Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_IDENTITY } from '../data/schoolData';
import { PageId } from '../types/school';

interface FooterProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#DCE6DF] bg-[#F1F6F3] text-[#16241D] mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#DCE6DF]">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold text-[#065F46]">
              {SCHOOL_IDENTITY.name}
            </p>
            <p className="mt-2 text-sm text-[#4C6156] leading-relaxed max-w-md">
              Lembaga pendidikan dasar berciri khas Islam yang menumbuhkan kecakapan
              literasi, numerasi, dan akhlak karimah sejak tahun{' '}
              <span className="tabular-nums font-medium">
                {SCHOOL_IDENTITY.establishedYear}
              </span>
              .
            </p>
            <p className="mt-4 text-xs font-mono tabular-nums text-[#4C6156]">
              NSM {SCHOOL_IDENTITY.nsm} · NPSN {SCHOOL_IDENTITY.npsn}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-sm font-semibold text-[#16241D] mb-3">
              Menu Utama
            </p>
            <ul className="space-y-2 text-sm text-[#4C6156]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('beranda')}
                  className="hover:text-[#057A55] transition-colors cursor-pointer"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('literasi')}
                  className="hover:text-[#057A55] transition-colors cursor-pointer"
                >
                  Pojok Literasi Digital
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('numerasi')}
                  className="hover:text-[#057A55] transition-colors cursor-pointer"
                >
                  Arena Numerasi Interaktif
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('profil')}
                  className="hover:text-[#057A55] transition-colors cursor-pointer"
                >
                  Profil Sekolah &amp; Guru
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('orang-tua')}
                  className="hover:text-[#057A55] transition-colors cursor-pointer"
                >
                  Portal Orang Tua &amp; PPDB
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-display text-sm font-semibold text-[#16241D] mb-3">
              Kontak &amp; Alamat
            </p>
            <ul className="space-y-2.5 text-sm text-[#4C6156]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#057A55] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SCHOOL_IDENTITY.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#057A55] shrink-0" aria-hidden="true" />
                <a
                  href={SCHOOL_IDENTITY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#057A55] tabular-nums transition-colors"
                >
                  {SCHOOL_IDENTITY.phoneDisplay} (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#057A55] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SCHOOL_IDENTITY.email}`}
                  className="hover:text-[#057A55] break-all transition-colors"
                >
                  {SCHOOL_IDENTITY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4C6156]">
          <p>
            &copy; {new Date().getFullYear()} {SCHOOL_IDENTITY.name}. Desa Seburing,
            Kecamatan Semparuk, Kabupaten Sambas.
          </p>
          <p>Kepala Madrasah: {SCHOOL_IDENTITY.headmaster}</p>
        </div>
      </div>
    </footer>
  );
}
