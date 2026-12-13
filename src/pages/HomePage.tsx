import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  ChevronRight,
  MapPin,
  Megaphone,
  X,
} from 'lucide-react';
import {
  ANNOUNCEMENTS,
  CALENDAR_EVENTS,
  SCHOOL_IDENTITY,
} from '../data/schoolData';
import { AnnouncementItem, CalendarEvent, PageId } from '../types/school';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState<AnnouncementItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent>(
    CALENDAR_EVENTS[0]
  );

  return (
    <div>
      {/* Hero Split Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Welcome & Quick Access */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#057A55]">
                Madrasah Ibtidaiyah · Desa Seburing, Kec. Semparuk, Kab. Sambas
              </p>

              <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold tracking-tight leading-[1.14] text-[#16241D] headline-balance">
                Belajar Membaca, Berhitung, dan Tumbuh Berakhlak Mulia
              </h1>

              <p className="mt-5 text-base text-[#4C6156] leading-relaxed max-w-xl">
                Selamat datang di portal belajar{' '}
                <strong className="font-semibold text-[#16241D]">
                  {SCHOOL_IDENTITY.name}
                </strong>
                . Ruang digital yang hangat bagi siswa kelas 1 hingga kelas 6
                untuk menikmati cerita, berlatih logika angka, serta bagi orang
                tua mengikuti perkembangan madrasah.
              </p>

              {/* Principal Welcome Block */}
              <div className="mt-7 pt-6 border-t border-[#DCE6DF]">
                <p className="text-xs font-medium text-[#4C6156]">
                  Sambutan Kepala Madrasah · {SCHOOL_IDENTITY.headmaster}
                </p>
                <p className="mt-2 text-sm sm:text-[15px] text-[#16241D] leading-relaxed italic">
                  &ldquo;Assalamu&rsquo;alaikum warahmatullahi wabarakatuh. Kami
                  berkomitmen menghadirkan lingkungan belajar yang cerah, ramah
                  anak, dan kaya literasi-numerasi agar setiap putra-putri di
                  Semparuk gemar membaca sejak dini dan percaya diri memecahkan
                  persoalan sehari-hari.&rdquo;
                </p>
              </div>
            </div>

            {/* Quick-Access Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('literasi')}
                className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#057A55]"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Pojok Literasi
              </button>

              <button
                type="button"
                onClick={() => onNavigate('numerasi')}
                className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#16241D] bg-[#FDE68A] hover:bg-[#FCD34D] border border-[#F59E0B]/40 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                <Calculator className="w-4 h-4 text-[#92400E]" aria-hidden="true" />
                Arena Numerasi
              </button>
            </div>
          </div>

          {/* Right Column: Illustrative Photo */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#DCE6DF] bg-[#F1F6F3]">
              <SafeImage
                src="/src/assets/images/hero_students_learning_1797128333462.jpg"
                alt="Siswa-siswi MIS Nurul Huda Semparuk membaca buku cerita bersama di ruang kelas yang cerah"
                fallbackLabel="Siswa MIS Nurul Huda Semparuk Belajar Bersama"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-[#FDE68A]">
                  Pembelajaran Aktif di Madrasah
                </p>
                <p className="mt-1 text-sm sm:text-base font-display font-semibold text-white">
                  Siswa kelas 1 hingga kelas 6 berdiskusi dan membaca buku
                  cerita bergambar bersama di Seburing.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column School Snapshot Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 border border-[#DCE6DF] bg-white rounded-2xl p-5 sm:p-6">
          <div className="pr-3">
            <p className="text-xs text-[#4C6156]">Berdiri Sejak</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#065F46] tabular-nums">
              {SCHOOL_IDENTITY.establishedYear}
            </p>
            <p className="mt-0.5 text-xs text-[#4C6156]">
              Mengabdi untuk pendidikan Sambas
            </p>
          </div>

          <div className="pr-3">
            <p className="text-xs text-[#4C6156]">Total Peserta Didik</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#16241D] tabular-nums">
              {SCHOOL_IDENTITY.totalStudents} Siswa
            </p>
            <p className="mt-0.5 text-xs text-[#4C6156] tabular-nums">
              {SCHOOL_IDENTITY.maleStudents} Putra ·{' '}
              {SCHOOL_IDENTITY.femaleStudents} Putri
            </p>
          </div>

          <div className="pr-3">
            <p className="text-xs text-[#4C6156]">Dewan Guru</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#16241D] tabular-nums">
              {SCHOOL_IDENTITY.teacherCount} Guru
            </p>
            <p className="mt-0.5 text-xs text-[#4C6156]">
              Pendamping kelas 1A hingga 6
            </p>
          </div>

          <div>
            <p className="text-xs text-[#4C6156]">Nomor Pokok Madrasah</p>
            <p className="mt-1 font-mono text-base sm:text-lg font-semibold text-[#16241D] tabular-nums">
              {SCHOOL_IDENTITY.npsn}
            </p>
            <p className="mt-0.5 text-xs font-mono text-[#4C6156] tabular-nums">
              NSM {SCHOOL_IDENTITY.nsm}
            </p>
          </div>
        </div>
      </section>

      {/* Announcements & Activity Calendar */}
      <section className="border-t border-[#DCE6DF] bg-[#F1F6F3]/60 py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Latest Announcements */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#DCE6DF]">
                <div>
                  <p className="text-xs font-medium text-[#057A55]">
                    Informasi Terkini
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#16241D]">
                    Pengumuman Terbaru Madrasah
                  </h2>
                </div>
                <Megaphone
                  className="w-5 h-5 text-[#057A55] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="divide-y divide-[#DCE6DF]">
                {ANNOUNCEMENTS.map((item) => (
                  <article key={item.id} className="py-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4C6156]">
                      <span className="font-medium text-[#065F46]">
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time className="tabular-nums">{item.date}</time>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[#16241D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4C6156] leading-relaxed">
                      {item.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedAnnouncement(item)}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55] hover:text-[#065F46] transition-colors cursor-pointer"
                    >
                      Baca selengkapnya
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </article>
                ))}
              </div>
            </div>

            {/* Interactive Student Activity Calendar */}
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#DCE6DF]">
                <div>
                  <p className="text-xs font-medium text-[#B45309]">
                    Agenda Bulan Desember
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#16241D]">
                    Kalender Kegiatan Siswa
                  </h2>
                </div>
                <Calendar
                  className="w-5 h-5 text-[#D97706] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 space-y-2.5">
                {CALENDAR_EVENTS.map((ev) => {
                  const isSelected = selectedEvent.id === ev.id;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => setSelectedEvent(ev)}
                      className={`w-full text-left flex items-center gap-4 p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-white border-[#057A55] shadow-sm'
                          : 'bg-white/70 border-[#DCE6DF] hover:bg-white'
                      }`}
                    >
                      <div
                        className={`w-14 h-14 rounded-lg flex flex-col items-center justify-center shrink-0 tabular-nums ${
                          isSelected
                            ? 'bg-[#057A55] text-white'
                            : 'bg-[#EAF5EF] text-[#065F46]'
                        }`}
                      >
                        <span className="text-lg font-display font-bold leading-none">
                          {ev.day}
                        </span>
                        <span className="text-[11px] font-medium mt-1">
                          {ev.month}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#4C6156]">
                          {ev.weekday} · <span className="tabular-nums">{ev.time}</span>
                        </p>
                        <p className="mt-0.5 font-display text-sm font-semibold text-[#16241D] truncate">
                          {ev.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Event Detail Panel */}
              <div className="mt-4 p-5 rounded-xl bg-white border border-[#DCE6DF]">
                <p className="text-xs font-medium text-[#057A55]">
                  Rincian Agenda Terpilih · {selectedEvent.weekday},{' '}
                  <span className="tabular-nums">
                    {selectedEvent.day} {selectedEvent.month}
                  </span>
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-[#16241D]">
                  {selectedEvent.title}
                </h3>
                <p className="mt-2 text-sm text-[#4C6156] leading-relaxed">
                  {selectedEvent.description}
                </p>
                <div className="mt-3 pt-3 border-t border-[#DCE6DF] flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#4C6156]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#057A55]" aria-hidden="true" />
                    {selectedEvent.location}
                  </span>
                  <span>Peserta: {selectedEvent.participants}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Learning Gateways */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-14 pb-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#057A55]">
            Zona Belajar Mandiri Siswa
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#16241D] headline-balance">
            Pilih Ruang Belajar Favoritmu Hari Ini
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#DCE6DF] bg-white p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#057A55]">
                Membaca &amp; Menulis · Kelas 1–6
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#16241D]">
                Pojok Literasi Digital
              </h3>
              <p className="mt-2.5 text-sm text-[#4C6156] leading-relaxed">
                Jelajahi Perpustakaan Mini berisi cerita rakyat Kalimantan Barat,
                kisah teladan Islami, mading karya siswa, serta ikuti Tantangan
                Membaca Bulanan.
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('literasi')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#057A55] hover:text-[#065F46] cursor-pointer"
              >
                Masuk ke Pojok Literasi
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE6DF] bg-white p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#B45309]">
                Berhitung &amp; Logika · Kelas 1–6
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#16241D]">
                Arena Numerasi Interaktif
              </h3>
              <p className="mt-2.5 text-sm text-[#4C6156] leading-relaxed">
                Uji ketangkasan berhitung melalui soal cerita sehari-hari di
                Semparuk, teka-teki pola bilangan, dan panduan visual langkah demi
                langkah.
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('numerasi')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#B45309] hover:text-[#92400E] cursor-pointer"
              >
                Masuk ke Arena Numerasi
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Announcement Detail Modal */}
      {selectedAnnouncement && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ann-modal-title"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedAnnouncement(null)}
        >
          <div
            className="bg-white rounded-2xl border border-[#DCE6DF] max-w-lg w-full p-6 sm:p-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#4C6156]">
                  <span className="font-medium text-[#057A55]">
                    {selectedAnnouncement.category}
                  </span>{' '}
                  ·{' '}
                  <span className="tabular-nums">
                    {selectedAnnouncement.date}
                  </span>
                </p>
                <h3
                  id="ann-modal-title"
                  className="mt-1.5 font-display text-xl font-bold text-[#16241D]"
                >
                  {selectedAnnouncement.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAnnouncement(null)}
                aria-label="Tutup pengumuman"
                className="w-10 h-10 rounded-lg border border-[#DCE6DF] flex items-center justify-center text-[#4C6156] hover:bg-[#F1F6F3] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm text-[#16241D] leading-relaxed">
              {selectedAnnouncement.detail}
            </p>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedAnnouncement(null)}
                className="px-4 py-2 min-h-[40px] text-sm font-medium text-[#4C6156] hover:text-[#16241D] rounded-lg border border-[#DCE6DF] cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  const cat = selectedAnnouncement.category;
                  setSelectedAnnouncement(null);
                  if (cat.includes('PPDB')) {
                    onNavigate('orang-tua', 'ppdb-section');
                  } else if (cat.includes('Literasi')) {
                    onNavigate('literasi');
                  } else {
                    onNavigate('numerasi');
                  }
                }}
                className="px-4 py-2 min-h-[40px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-lg cursor-pointer"
              >
                Kunjungi Halaman Terkait
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
