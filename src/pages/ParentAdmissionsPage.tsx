import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  PARENT_TIPS,
  PPDB_INFO,
  SCHOOL_IDENTITY,
} from '../data/schoolData';
import { GradeGroup } from '../types/school';
import { SafeImage } from '../components/SafeImage';

const CHECKLIST_KEY = 'mis_nh_parent_checklist_v1';

const HOME_HABITS = [
  {
    id: 'hab-1',
    label: 'Membaca nyaring atau membaca cerita bersama selama 10 menit',
  },
  {
    id: 'hab-2',
    label: 'Berlatih berhitung benda di rumah (uang belanja, buah, atau waktu)',
  },
  {
    id: 'hab-3',
    label: 'Menanyakan satu hal menyenangkan yang dipelajari anak di madrasah',
  },
  {
    id: 'hab-4',
    label: 'Mengingatkan adab berdoa, shalat, dan merapikan buku untuk esok hari',
  },
];

export function ParentAdmissionsPage() {
  const [tipGrade, setTipGrade] = useState<'all' | GradeGroup>('all');
  const [checkedHabits, setCheckedHabits] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['hab-1'];
    } catch {
      return ['hab-1'];
    }
  });

  // Contact / PPDB inquiry form
  const [parentName, setParentName] = useState('');
  const [childName, setChildName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Pendaftaran PPDB');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    parentName: string;
    childName: string;
    phone: string;
    topic: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checkedHabits));
    } catch {
      // Ignore storage error
    }
  }, [checkedHabits]);

  const toggleHabit = (id: string) => {
    setCheckedHabits((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredTips = PARENT_TIPS.filter(
    (tip) => tipGrade === 'all' || tip.gradeGroup === tipGrade
  );

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[^0-9+]/g, '');
    if (!parentName.trim() || !cleanPhone || !message.trim()) {
      setFormError(
        'Mohon isi nama orang tua, nomor WhatsApp/telepon yang aktif, dan pesan Anda.'
      );
      return;
    }
    if (cleanPhone.length < 9) {
      setFormError('Nomor telepon/WhatsApp minimal terdiri dari 9 angka.');
      return;
    }

    setFormError('');
    setSubmittedPayload({
      parentName: parentName.trim(),
      childName: childName.trim(),
      phone: phone.trim(),
      topic,
      message: message.trim(),
    });
    setParentName('');
    setChildName('');
    setPhone('');
    setMessage('');
  };

  const buildWhatsappHref = () => {
    if (!submittedPayload) return SCHOOL_IDENTITY.whatsappUrl;
    const text = `Assalamu'alaikum Admin ${SCHOOL_IDENTITY.name}. Saya ${submittedPayload.parentName} (Orang tua dari ${submittedPayload.childName || '-'}, No. HP: ${submittedPayload.phone}). Topik: ${submittedPayload.topic}. Pesan: ${submittedPayload.message}`;
    return `${SCHOOL_IDENTITY.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Intro Section: Parent Partnership */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-[#057A55]">
              Kemitraan Orang Tua &amp; Informasi PPDB
            </p>
            <h1 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-extrabold tracking-tight text-[#16241D] headline-balance">
              Portal Orang Tua &amp; Penerimaan Siswa Baru
            </h1>
            <p className="mt-4 text-base text-[#4C6156] leading-relaxed">
              Keberhasilan anak dalam membaca dan berhitung tumbuh paling subur
              ketika madrasah dan keluarga berjalan beriringan. Di halaman ini
              Bapak/Ibu dapat menemukan panduan mendampingi anak belajar di rumah
              serta informasi lengkap Penerimaan Peserta Didik Baru (PPDB).
            </p>
          </div>

          {/* Interactive 15-Minute Home Habit Checklist */}
          <div className="mt-7 rounded-2xl border border-[#DCE6DF] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCE6DF]">
              <h2 className="font-display text-base font-bold text-[#16241D]">
                Daftar Kebiasaan Belajar 15 Menit di Rumah
              </h2>
              <span className="font-mono text-xs font-semibold text-[#057A55] tabular-nums">
                {checkedHabits.length}/{HOME_HABITS.length}
              </span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {HOME_HABITS.map((hab) => {
                const isChecked = checkedHabits.includes(hab.id);
                return (
                  <li key={hab.id}>
                    <label className="flex items-start gap-3 cursor-pointer py-1">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleHabit(hab.id)}
                        className="mt-1 w-4 h-4 accent-[#057A55] rounded cursor-pointer"
                      />
                      <span
                        className={`text-sm leading-snug ${
                          isChecked
                            ? 'text-[#065F46] font-medium'
                            : 'text-[#4C6156]'
                        }`}
                      >
                        {hab.label}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-[#DCE6DF] bg-[#F1F6F3]">
            <SafeImage
              src="/src/assets/images/parent_home_learning_1797128335366.jpg"
              alt="Ibu mendampingi anak membaca buku cerita dan berlatih berhitung di rumah dengan suasana hangat"
              fallbackLabel="Pendampingan Belajar di Rumah"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Home Learning Guide for Parents */}
      <section className="mt-14 pt-12 border-t border-[#DCE6DF]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#057A55]">
              Panduan Praktis Keluarga
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#16241D]">
              Tips Mendampingi Literasi &amp; Numerasi Anak
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter Jenjang Anak"
            className="inline-flex items-center gap-1 p-1 bg-[#F1F6F3] border border-[#DCE6DF] rounded-xl self-start"
          >
            {(
              [
                { value: 'all', label: 'Semua Kelas' },
                { value: '1-3', label: 'Kelas 1–3' },
                { value: '4-6', label: 'Kelas 4–6' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setTipGrade(opt.value)}
                className={`px-3.5 py-2 min-h-[36px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tipGrade === opt.value
                    ? 'bg-white text-[#065F46] shadow-sm'
                    : 'text-[#4C6156] hover:text-[#16241D]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredTips.map((tip) => (
            <article
              key={tip.id}
              className="rounded-2xl border border-[#DCE6DF] bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#4C6156]">
                  <span
                    className={`font-semibold ${
                      tip.pillar === 'Literasi'
                        ? 'text-[#057A55]'
                        : 'text-[#B45309]'
                    }`}
                  >
                    {tip.pillar}
                  </span>{' '}
                  · Untuk Kelas {tip.gradeGroup}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#16241D]">
                  {tip.title}
                </h3>
                <p className="mt-2 text-sm text-[#4C6156] leading-relaxed">
                  {tip.description}
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-[#DCE6DF] text-xs font-medium text-[#16241D]">
                Langkah Harian: {tip.dailyAction}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* PPDB Information Section */}
      <section
        id="ppdb-section"
        className="mt-14 pt-12 border-t border-[#DCE6DF] scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#B45309]">
              Penerimaan Peserta Didik Baru (PPDB)
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#16241D]">
              Tahun Ajaran {PPDB_INFO.academicYear}
            </h2>
            <p className="mt-2 text-sm text-[#4C6156] leading-relaxed">
              {PPDB_INFO.waveName} berlangsung pada{' '}
              <strong className="text-[#16241D]">{PPDB_INFO.period}</strong>.
              Kami menyambut putra-putri terbaik di Kecamatan Semparuk untuk
              tumbuh bersama di MIS Nurul Huda.
            </p>

            <div className="mt-6 rounded-2xl border border-[#DCE6DF] bg-[#F1F6F3]/70 p-5">
              <h3 className="font-display text-sm font-bold text-[#16241D]">
                Alur Pendaftaran Mudah
              </h3>
              <ol className="mt-3 space-y-3">
                {PPDB_INFO.steps.map((st) => (
                  <li key={st.step}>
                    <p className="text-xs font-semibold text-[#065F46]">
                      {st.step}
                    </p>
                    <p className="mt-0.5 text-xs text-[#4C6156] leading-relaxed">
                      {st.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#DCE6DF] bg-white p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-[#16241D]">
                Persyaratan Dokumen Calon Siswa Baru
              </h3>
              <ul className="mt-4 divide-y divide-[#DCE6DF]">
                {PPDB_INFO.requirements.map((req) => (
                  <li
                    key={req}
                    className="py-3 flex items-start gap-3 text-sm text-[#16241D]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#057A55] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-[#DCE6DF] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#4C6156]">
                    Layanan Konsultasi Langsung Panitia PPDB
                  </p>
                  <p className="font-display text-sm font-bold text-[#16241D] tabular-nums">
                    WhatsApp Resmi: {SCHOOL_IDENTITY.phoneDisplay}
                  </p>
                </div>

                <a
                  href={SCHOOL_IDENTITY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Chat Panitia via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Inquiry Form Section */}
      <section className="mt-14 pt-12 border-t border-[#DCE6DF]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#057A55]">
              Hubungi Madrasah
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#16241D]">
              Formulir Tanya Jawab &amp; Minat PPDB
            </h2>
            <p className="mt-2.5 text-sm text-[#4C6156] leading-relaxed">
              Silakan kirimkan pertanyaan mengenai jadwal pendaftaran,
              perpindahan siswa, atau konsultasi belajar anak. Tim kami siap
              merespons dengan ramah.
            </p>

            <div className="mt-6 space-y-4 text-sm text-[#16241D]">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-[#057A55] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Alamat Madrasah</p>
                  <p className="text-[#4C6156]">{SCHOOL_IDENTITY.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="w-5 h-5 text-[#057A55] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Telepon / WhatsApp</p>
                  <a
                    href={SCHOOL_IDENTITY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#057A55] font-medium hover:underline tabular-nums"
                  >
                    {SCHOOL_IDENTITY.phoneRaw} ({SCHOOL_IDENTITY.phoneDisplay})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="w-5 h-5 text-[#057A55] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Surat Elektronik (Email)</p>
                  <a
                    href={`mailto:${SCHOOL_IDENTITY.email}`}
                    className="text-[#057A55] font-medium hover:underline break-all"
                  >
                    {SCHOOL_IDENTITY.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#DCE6DF] bg-white p-6 sm:p-7">
              {submittedPayload ? (
                <div className="py-4">
                  <div className="flex items-center gap-2.5 text-[#065F46]">
                    <CheckCircle2 className="w-6 h-6 text-[#057A55]" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold">
                      Pesan Anda Berhasil Dicatat!
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-[#4C6156] leading-relaxed">
                    Terima kasih, Bapak/Ibu{' '}
                    <strong className="text-[#16241D]">
                      {submittedPayload.parentName}
                    </strong>
                    . Untuk respons lebih cepat, Anda dapat langsung melanjutkan
                    pesan ini ke WhatsApp resmi MIS Nurul Huda Semparuk.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-xl"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Lanjutkan ke WhatsApp ({SCHOOL_IDENTITY.phoneDisplay})
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedPayload(null)}
                      className="px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#4C6156] border border-[#DCE6DF] rounded-xl hover:bg-[#F1F6F3] cursor-pointer"
                    >
                      Kirim Pesan Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  {formError && (
                    <p className="text-xs font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-4 py-2.5">
                      {formError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="parent-name"
                        className="block text-xs font-semibold text-[#16241D] mb-1.5"
                      >
                        Nama Orang Tua / Wali *
                      </label>
                      <input
                        id="parent-name"
                        type="text"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="Contoh: Ibu Rahmawati"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE6DF] focus:outline-none focus:border-[#057A55]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="child-name"
                        className="block text-xs font-semibold text-[#16241D] mb-1.5"
                      >
                        Nama Putra/Putri (Opsional)
                      </label>
                      <input
                        id="child-name"
                        type="text"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        placeholder="Nama calon siswa / siswa"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE6DF] focus:outline-none focus:border-[#057A55]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="parent-phone"
                        className="block text-xs font-semibold text-[#16241D] mb-1.5"
                      >
                        Nomor WhatsApp / Telepon *
                      </label>
                      <input
                        id="parent-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Contoh: 0853xxxxxxxx"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE6DF] focus:outline-none focus:border-[#057A55]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-topic"
                        className="block text-xs font-semibold text-[#16241D] mb-1.5"
                      >
                        Keperluan
                      </label>
                      <select
                        id="inquiry-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE6DF] bg-white focus:outline-none focus:border-[#057A55]"
                      >
                        <option value="Pendaftaran PPDB">
                          Pendaftaran PPDB
                        </option>
                        <option value="Pendampingan Belajar">
                          Konsultasi Belajar Anak
                        </option>
                        <option value="Informasi Umum">
                          Informasi Umum Madrasah
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="parent-message"
                      className="block text-xs font-semibold text-[#16241D] mb-1.5"
                    >
                      Pesan atau Pertanyaan *
                    </label>
                    <textarea
                      id="parent-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tuliskan pertanyaan atau jadwal kunjungan Anda ke madrasah..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE6DF] focus:outline-none focus:border-[#057A55]"
                    />
                  </div>

                  <div className="pt-1 flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-xl transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      Kirim Pesan
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
