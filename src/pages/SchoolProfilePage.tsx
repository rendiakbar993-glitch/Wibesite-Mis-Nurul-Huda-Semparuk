import { Building2, GraduationCap, MapPin, Users } from 'lucide-react';
import { FACILITIES, SCHOOL_IDENTITY, TEACHERS } from '../data/schoolData';
import { SafeImage } from '../components/SafeImage';

export function SchoolProfilePage() {
  const malePercent = Math.round(
    (SCHOOL_IDENTITY.maleStudents / SCHOOL_IDENTITY.totalStudents) * 100
  );
  const femalePercent = 100 - malePercent;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Header & Institutional Identity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-[#057A55]">
              Profil Lembaga · {SCHOOL_IDENTITY.level}
            </p>
            <h1 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-extrabold tracking-tight text-[#16241D] headline-balance">
              {SCHOOL_IDENTITY.name}
            </h1>
            <p className="mt-3 flex items-start gap-2 text-sm text-[#4C6156]">
              <MapPin
                className="w-4 h-4 text-[#057A55] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{SCHOOL_IDENTITY.address}</span>
            </p>

            <p className="mt-5 text-base text-[#4C6156] leading-relaxed">
              {SCHOOL_IDENTITY.history}
            </p>
          </div>

          {/* Identity Codes */}
          <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#DCE6DF]">
            <div>
              <p className="text-xs text-[#4C6156]">Tahun Berdiri</p>
              <p className="mt-1 font-display text-lg font-bold text-[#16241D] tabular-nums">
                {SCHOOL_IDENTITY.establishedYear}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#4C6156]">NSM</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#16241D] tabular-nums">
                {SCHOOL_IDENTITY.nsm}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#4C6156]">NPSN</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#16241D] tabular-nums">
                {SCHOOL_IDENTITY.npsn}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#4C6156]">Jumlah Guru</p>
              <p className="mt-1 font-display text-lg font-bold text-[#065F46] tabular-nums">
                {SCHOOL_IDENTITY.teacherCount} Orang
              </p>
            </div>
          </div>
        </div>

        {/* Right Photo & Student Breakdown */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="rounded-2xl overflow-hidden border border-[#DCE6DF] bg-[#F1F6F3] h-56 sm:h-64">
            <SafeImage
              src="/src/assets/images/hero_students_learning_1797128333462.jpg"
              alt="Suasana belajar siswa MIS Nurul Huda Semparuk di ruang kelas"
              fallbackLabel="MIS Nurul Huda Semparuk"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="rounded-2xl border border-[#DCE6DF] bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#057A55]" aria-hidden="true" />
                <p className="font-display text-sm font-bold text-[#16241D]">
                  Data Siswa Aktif
                </p>
              </div>
              <p className="font-display text-lg font-bold text-[#065F46] tabular-nums">
                {SCHOOL_IDENTITY.totalStudents} Siswa
              </p>
            </div>

            <div className="mt-4 h-3 w-full rounded-full overflow-hidden bg-[#F1F6F3] flex">
              <div
                style={{ width: `${malePercent}%` }}
                className="bg-[#057A55] h-full"
                title={`Siswa Putra: ${SCHOOL_IDENTITY.maleStudents}`}
              />
              <div
                style={{ width: `${femalePercent}%` }}
                className="bg-[#F59E0B] h-full"
                title={`Siswa Putri: ${SCHOOL_IDENTITY.femaleStudents}`}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[#4C6156] tabular-nums">
              <span>
                Putra: <strong className="text-[#16241D]">{SCHOOL_IDENTITY.maleStudents} siswa</strong> ({malePercent}%)
              </span>
              <span>
                Putri: <strong className="text-[#16241D]">{SCHOOL_IDENTITY.femaleStudents} siswa</strong> ({femalePercent}%)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Vision & Mission */}
      <section className="mt-14 pt-12 border-t border-[#DCE6DF]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#057A55]">
              Arah Pendidikan Madrasah
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#16241D]">
              Visi &amp; Misi Sekolah
            </h2>
            <div className="mt-5 rounded-2xl border border-[#DCE6DF] bg-[#EAF5EF]/60 p-6">
              <p className="text-xs font-semibold text-[#065F46]">
                Visi MIS Nurul Huda Semparuk
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-[#16241D] leading-snug">
                &ldquo;{SCHOOL_IDENTITY.vision}&rdquo;
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#4C6156] mb-4">
              Misi Pembelajaran &amp; Pembinaan Karakter
            </p>
            <ol className="divide-y divide-[#DCE6DF] border-y border-[#DCE6DF]">
              {SCHOOL_IDENTITY.missions.map((mission, idx) => (
                <li key={mission} className="py-4 flex items-start gap-4">
                  <span className="font-mono text-sm font-semibold text-[#057A55] tabular-nums shrink-0 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <p className="text-sm sm:text-[15px] text-[#16241D] leading-relaxed">
                    {mission}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Principal & Teachers Directory */}
      <section className="mt-14 pt-12 border-t border-[#DCE6DF]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#057A55]">
              Pendidik &amp; Pimpinan Madrasah
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#16241D]">
              Kepala Madrasah &amp; Profil 8 Guru Kelas
            </h2>
          </div>
          <p className="text-sm text-[#4C6156]">
            Mendampingi siswa kelas 1A hingga kelas 6 dengan penuh kesabaran
          </p>
        </div>

        {/* Principal Highlight */}
        <div className="mt-7 rounded-2xl border border-[#DCE6DF] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#057A55] text-white flex items-center justify-center font-display font-bold text-lg shrink-0">
              S
            </div>
            <div>
              <p className="text-xs font-medium text-[#057A55]">
                Kepala Madrasah · {SCHOOL_IDENTITY.name}
              </p>
              <h3 className="mt-0.5 font-display text-xl font-bold text-[#16241D]">
                {SCHOOL_IDENTITY.headmaster}
              </h3>
              <p className="mt-1 text-sm text-[#4C6156]">
                Bertanggung jawab atas mutu pembelajaran literasi, numerasi,
                pembinaan akhlak Islami, serta kemitraan bersama orang tua siswa
                di Seburing.
              </p>
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-2 text-xs text-[#4C6156]">
            <GraduationCap className="w-4 h-4 text-[#057A55]" aria-hidden="true" />
            <span>Pimpinan Madrasah</span>
          </div>
        </div>

        {/* 8 Teachers Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEACHERS.map((teacher) => (
            <div
              key={teacher.id}
              className="rounded-2xl border border-[#DCE6DF] bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#057A55]">
                  {teacher.role}
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-[#16241D]">
                  {teacher.name}
                </h3>
                <p className="mt-2 text-xs text-[#4C6156] leading-relaxed">
                  Fokus: {teacher.focus}
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-[#DCE6DF] text-xs italic text-[#4C6156] leading-relaxed">
                &ldquo;{teacher.greeting}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* School Facilities */}
      <section className="mt-14 pt-12 border-t border-[#DCE6DF]">
        <div className="flex items-center gap-2.5">
          <Building2 className="w-5 h-5 text-[#057A55]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#16241D]">
            Fasilitas Penunjang Belajar
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FACILITIES.map((fac) => (
            <div
              key={fac.id}
              className="rounded-2xl border border-[#DCE6DF] bg-[#F1F6F3]/60 p-5"
            >
              <p className="text-xs font-medium text-[#B45309]">
                {fac.capacityOrNote}
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-[#16241D]">
                {fac.name}
              </h3>
              <p className="mt-2 text-sm text-[#4C6156] leading-relaxed">
                {fac.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
