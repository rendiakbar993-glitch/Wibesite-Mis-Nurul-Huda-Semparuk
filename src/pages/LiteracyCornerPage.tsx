import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  PenLine,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { INITIAL_STUDENT_WORKS, STORY_BOOKS } from '../data/schoolData';
import {
  BookCategory,
  GradeGroup,
  ShowcaseType,
  StoryBook,
  StudentWork,
} from '../types/school';
import { SafeImage } from '../components/SafeImage';

const READ_STORAGE_KEY = 'mis_nh_read_books_v1';
const WORKS_STORAGE_KEY = 'mis_nh_student_works_v1';
const MONTHLY_TARGET = 4;

export function LiteracyCornerPage() {
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeGroup>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | BookCategory>('all');
  const [workFilter, setWorkFilter] = useState<'all' | ShowcaseType>('all');

  const [readBookIds, setReadBookIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(READ_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [studentWorks, setStudentWorks] = useState<StudentWork[]>(() => {
    try {
      const saved = localStorage.getItem(WORKS_STORAGE_KEY);
      return saved
        ? (JSON.parse(saved) as StudentWork[])
        : INITIAL_STUDENT_WORKS;
    } catch {
      return INITIAL_STUDENT_WORKS;
    }
  });

  const [activeBook, setActiveBook] = useState<StoryBook | null>(null);
  const [largeFont, setLargeFont] = useState(false);
  const [activeWork, setActiveWork] = useState<StudentWork | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Submission form state
  const [formTitle, setFormTitle] = useState('');
  const [formStudent, setFormStudent] = useState('');
  const [formClass, setFormClass] = useState('Kelas 4');
  const [formType, setFormType] = useState<ShowcaseType>('Puisi');
  const [formContent, setFormContent] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(readBookIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [readBookIds]);

  useEffect(() => {
    try {
      localStorage.setItem(WORKS_STORAGE_KEY, JSON.stringify(studentWorks));
    } catch {
      // Ignore storage quota errors
    }
  }, [studentWorks]);

  const filteredBooks = STORY_BOOKS.filter((book) => {
    const matchGrade = gradeFilter === 'all' || book.gradeGroup === gradeFilter;
    const matchCat = categoryFilter === 'all' || book.category === categoryFilter;
    return matchGrade && matchCat;
  });

  const filteredWorks = studentWorks.filter(
    (work) => workFilter === 'all' || work.type === workFilter
  );

  const completedCount = readBookIds.length;
  const progressPct = Math.min(
    100,
    Math.round((completedCount / MONTHLY_TARGET) * 100)
  );

  const milestoneLabel =
    completedCount >= MONTHLY_TARGET
      ? 'Duta Literasi Madrasah'
      : completedCount >= 2
        ? 'Sahabat Pustaka Aktif'
        : 'Pembaca Pemula Semangat';

  const markBookCompleted = (bookId: string) => {
    setReadBookIds((prev) =>
      prev.includes(bookId) ? prev : [...prev, bookId]
    );
  };

  const resetChallenge = () => {
    setReadBookIds([]);
  };

  const handleWorkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formStudent.trim() || !formContent.trim()) {
      setFormError('Mohon lengkapi judul karya, nama siswa, dan isi tulisan.');
      return;
    }
    const trimmedContent = formContent.trim();
    const newWork: StudentWork = {
      id: `work-${Date.now()}`,
      title: formTitle.trim(),
      studentName: formStudent.trim(),
      className: formClass,
      type: formType,
      dateLabel: 'Baru Dikirim',
      excerpt:
        trimmedContent.length > 105
          ? `${trimmedContent.slice(0, 105)}...`
          : trimmedContent,
      fullText: trimmedContent,
    };

    setStudentWorks((prev) => [newWork, ...prev]);
    setFormTitle('');
    setFormStudent('');
    setFormContent('');
    setFormError('');
    setShowSubmitModal(false);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Page Header */}
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-[#057A55]">
          Membaca &amp; Menulis · Kelas 1 hingga Kelas 6
        </p>
        <h1 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-extrabold tracking-tight text-[#16241D] headline-balance">
          Pojok Literasi Digital
        </h1>
        <p className="mt-3 text-base text-[#4C6156] leading-relaxed">
          Temukan cerita rakyat Kalimantan Barat, kisah teladan Islami, dan
          karya tulis siswa-siswi MIS Nurul Huda Semparuk.
        </p>
      </div>

      {/* Monthly Reading Challenge */}
      <section className="mt-8 rounded-2xl border border-[#DCE6DF] bg-white p-6 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309]">
              <Award className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
              <span>Tantangan Membaca Bulan Ini</span>
            </div>
            <h2 className="mt-1.5 font-display text-xl font-bold text-[#16241D]">
              Target {MONTHLY_TARGET} Buku Cerita · Status: {milestoneLabel}
            </h2>
            <p className="mt-1.5 text-sm text-[#4C6156]">
              Baca buku pilihanmu di Perpustakaan Mini lalu tekan tombol{' '}
              <strong className="text-[#16241D]">Selesai Membaca</strong> di
              akhir cerita untuk mencatat kemajuanmu.
            </p>
          </div>

          <div className="lg:w-80 shrink-0">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-medium text-[#16241D] tabular-nums">
                {completedCount} dari {MONTHLY_TARGET} buku selesai
              </span>
              <span className="font-mono font-semibold text-[#057A55] tabular-nums">
                {progressPct}%
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-[#F1F6F3] overflow-hidden border border-[#DCE6DF]">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full bg-[#057A55] transition-all duration-300"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <span className="text-xs text-[#4C6156]">
                {completedCount >= MONTHLY_TARGET
                  ? 'Alhamdulillah, target bulan ini tercapai!'
                  : `Kurang ${MONTHLY_TARGET - completedCount} buku lagi untuk gelar Duta Literasi.`}
              </span>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={resetChallenge}
                  className="inline-flex items-center gap-1 text-xs text-[#4C6156] hover:text-[#16241D] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  Ulangi
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mini-Library Section */}
      <section className="mt-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#DCE6DF]">
          <div>
            <p className="text-xs font-medium text-[#057A55]">
              Perpustakaan Mini
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#16241D]">
              Koleksi Cerita &amp; Bacaan Bergambar
            </h2>
          </div>

          {/* Grade Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter Tingkat Kelas"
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
                onClick={() => setGradeFilter(opt.value)}
                className={`px-3.5 py-2 min-h-[36px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  gradeFilter === opt.value
                    ? 'bg-white text-[#065F46] shadow-sm'
                    : 'text-[#4C6156] hover:text-[#16241D]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {(
            [
              { value: 'all', label: 'Semua Kategori' },
              { value: 'Cerita Rakyat Kalbar', label: 'Cerita Rakyat Kalbar' },
              { value: 'Kisah Teladan Islami', label: 'Kisah Teladan Islami' },
              {
                value: 'Bacaan Ringan Bergambar',
                label: 'Bacaan Ringan Bergambar',
              },
            ] as const
          ).map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategoryFilter(cat.value)}
              className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === cat.value
                  ? 'bg-[#057A55] text-white border-[#057A55]'
                  : 'bg-white text-[#4C6156] border-[#DCE6DF] hover:text-[#16241D] hover:bg-[#F1F6F3]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Books Grid */}
        {filteredBooks.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#DCE6DF] bg-white p-8 text-center">
            <p className="font-display font-semibold text-[#16241D]">
              Belum ada bacaan pada kombinasi filter ini.
            </p>
            <button
              type="button"
              onClick={() => {
                setGradeFilter('all');
                setCategoryFilter('all');
              }}
              className="mt-3 text-sm font-semibold text-[#057A55] hover:underline cursor-pointer"
            >
              Tampilkan semua buku
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => {
              const isRead = readBookIds.includes(book.id);
              return (
                <article
                  key={book.id}
                  className="rounded-2xl border border-[#DCE6DF] bg-white overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#F1F6F3] overflow-hidden">
                      <SafeImage
                        src={book.coverImage}
                        alt={`Ilustrasi cerita ${book.title}`}
                        fallbackLabel={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-[#4C6156]">
                        <span className="font-medium text-[#065F46]">
                          {book.category}
                        </span>{' '}
                        · Kelas {book.gradeGroup} ·{' '}
                        <span className="tabular-nums">
                          {book.readMinutes} menit
                        </span>
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#16241D] leading-snug">
                        {book.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4C6156] leading-relaxed">
                        {book.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveBook(book)}
                      className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      Baca Cerita
                    </button>

                    {isRead && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        Sudah Dibaca
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Student Showcase (Mading Digital Siswa) */}
      <section className="mt-16 pt-12 border-t border-[#DCE6DF]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#B45309]">
              Mading Digital Siswa
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#16241D]">
              Panggung Karya Siswa MIS Nurul Huda
            </h2>
            <p className="mt-1.5 text-sm text-[#4C6156]">
              Kumpulan puisi, cerita pendek, dan resensi buku tulisan siswa
              Semparuk.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowSubmitModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#16241D] bg-[#FDE68A] hover:bg-[#FCD34D] border border-[#F59E0B]/40 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#92400E]" aria-hidden="true" />
            Kirim Karya Siswa
          </button>
        </div>

        {/* Work Type Filter */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {(['all', 'Puisi', 'Cerpen', 'Resensi Buku'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setWorkFilter(type)}
              className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                workFilter === type
                  ? 'bg-[#16241D] text-white border-[#16241D]'
                  : 'bg-white text-[#4C6156] border-[#DCE6DF] hover:bg-[#F1F6F3]'
              }`}
            >
              {type === 'all' ? 'Semua Karya' : type}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              className="rounded-2xl border border-[#DCE6DF] bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#4C6156]">
                  <span className="font-semibold text-[#B45309]">
                    {work.type}
                  </span>{' '}
                  · {work.studentName} · {work.className} ·{' '}
                  <span className="tabular-nums">{work.dateLabel}</span>
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#16241D]">
                  {work.title}
                </h3>
                <p className="mt-2 text-sm text-[#4C6156] leading-relaxed">
                  {work.excerpt}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#DCE6DF]">
                <button
                  type="button"
                  onClick={() => setActiveWork(work)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55] hover:text-[#065F46] cursor-pointer"
                >
                  <PenLine className="w-4 h-4" aria-hidden="true" />
                  Baca Karya Lengkap
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Story Reader Modal */}
      {activeBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reader-title"
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
          onClick={() => setActiveBook(null)}
        >
          <div
            className="bg-white rounded-2xl border border-[#DCE6DF] max-w-2xl w-full max-h-[90vh] flex flex-col shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#DCE6DF] flex items-center justify-between gap-4 bg-[#FAFBF9]">
              <div className="min-w-0">
                <p className="text-xs text-[#4C6156] truncate">
                  {activeBook.category} · Kelas {activeBook.gradeGroup}
                </p>
                <h3
                  id="reader-title"
                  className="font-display text-lg font-bold text-[#16241D] truncate"
                >
                  {activeBook.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setLargeFont((prev) => !prev)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#DCE6DF] bg-white text-[#16241D] hover:bg-[#F1F6F3] cursor-pointer"
                >
                  {largeFont ? 'Huruf Normal' : 'Perbesar Huruf'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveBook(null)}
                  aria-label="Tutup jendela baca"
                  className="w-9 h-9 rounded-lg border border-[#DCE6DF] bg-white flex items-center justify-center text-[#4C6156] hover:bg-[#F1F6F3] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#F1F6F3]">
                <SafeImage
                  src={activeBook.coverImage}
                  alt={activeBook.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-xs text-[#4C6156]">
                Penulis/Penyusun: {activeBook.author}
              </p>

              <div className="space-y-4">
                {activeBook.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={`text-[#16241D] leading-relaxed ${
                      largeFont ? 'text-lg leading-loose' : 'text-base'
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="rounded-xl bg-[#EAF5EF] border border-[#057A55]/20 p-4 mt-6">
                <p className="text-xs font-semibold text-[#065F46]">
                  Hikmah &amp; Pesan Cerita
                </p>
                <p className="mt-1 text-sm text-[#16241D]">
                  {activeBook.moralLesson}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#DCE6DF] bg-[#FAFBF9] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setActiveBook(null)}
                className="px-4 py-2 min-h-[40px] text-sm font-medium text-[#4C6156] hover:text-[#16241D] rounded-lg border border-[#DCE6DF] bg-white cursor-pointer"
              >
                Kembali
              </button>

              {readBookIds.includes(activeBook.id) ? (
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#057A55]">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  Tercatat di Tantangan Membaca
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => markBookCompleted(activeBook.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-xl cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  Selesai Membaca
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Student Work Full Reader Modal */}
      {activeWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
          onClick={() => setActiveWork(null)}
        >
          <div
            className="bg-white rounded-2xl border border-[#DCE6DF] max-w-lg w-full p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCE6DF]">
              <div>
                <p className="text-xs text-[#4C6156]">
                  <span className="font-semibold text-[#B45309]">
                    {activeWork.type}
                  </span>{' '}
                  · {activeWork.studentName} · {activeWork.className}
                </p>
                <h3
                  id="work-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#16241D]"
                >
                  {activeWork.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveWork(null)}
                aria-label="Tutup karya siswa"
                className="w-9 h-9 rounded-lg border border-[#DCE6DF] flex items-center justify-center text-[#4C6156] hover:bg-[#F1F6F3] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 text-base text-[#16241D] leading-relaxed whitespace-pre-line">
              {activeWork.fullText}
            </div>
          </div>
        </div>
      )}

      {/* Submit New Student Work Modal */}
      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-work-title"
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
          onClick={() => setShowSubmitModal(false)}
        >
          <div
            className="bg-white rounded-2xl border border-[#DCE6DF] max-w-lg w-full p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCE6DF]">
              <div>
                <p className="text-xs font-medium text-[#057A55]">
                  Mading Digital MIS Nurul Huda
                </p>
                <h3
                  id="submit-work-title"
                  className="mt-1 font-display text-xl font-bold text-[#16241D]"
                >
                  Kirim Karya Tulis Siswa
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                aria-label="Tutup formulir karya"
                className="w-9 h-9 rounded-lg border border-[#DCE6DF] flex items-center justify-center text-[#4C6156] hover:bg-[#F1F6F3] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleWorkSubmit} className="mt-4 space-y-4">
              {formError && (
                <p className="text-xs font-medium text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}

              <div>
                <label
                  htmlFor="work-title"
                  className="block text-xs font-semibold text-[#16241D] mb-1"
                >
                  Judul Karya
                </label>
                <input
                  id="work-title"
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Contoh: Embun Pagi di Semparuk"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE6DF] focus:outline-none focus:border-[#057A55]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="work-student"
                    className="block text-xs font-semibold text-[#16241D] mb-1"
                  >
                    Nama Penulis (Siswa)
                  </label>
                  <input
                    id="work-student"
                    type="text"
                    value={formStudent}
                    onChange={(e) => setFormStudent(e.target.value)}
                    placeholder="Nama lengkap siswa"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE6DF] focus:outline-none focus:border-[#057A55]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="work-class"
                    className="block text-xs font-semibold text-[#16241D] mb-1"
                  >
                    Kelas
                  </label>
                  <select
                    id="work-class"
                    value={formClass}
                    onChange={(e) => setFormClass(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE6DF] bg-white focus:outline-none focus:border-[#057A55]"
                  >
                    <option value="Kelas 1A">Kelas 1A</option>
                    <option value="Kelas 1B">Kelas 1B</option>
                    <option value="Kelas 2A">Kelas 2A</option>
                    <option value="Kelas 2B">Kelas 2B</option>
                    <option value="Kelas 3">Kelas 3</option>
                    <option value="Kelas 4">Kelas 4</option>
                    <option value="Kelas 5">Kelas 5</option>
                    <option value="Kelas 6">Kelas 6</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="work-type"
                  className="block text-xs font-semibold text-[#16241D] mb-1"
                >
                  Jenis Karya
                </label>
                <select
                  id="work-type"
                  value={formType}
                  onChange={(e) => setFormType(e.target.value as ShowcaseType)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE6DF] bg-white focus:outline-none focus:border-[#057A55]"
                >
                  <option value="Puisi">Puisi</option>
                  <option value="Cerpen">Cerpen</option>
                  <option value="Resensi Buku">Resensi Buku</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="work-content"
                  className="block text-xs font-semibold text-[#16241D] mb-1"
                >
                  Isi Karya Tulis
                </label>
                <textarea
                  id="work-content"
                  rows={4}
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="Tuliskan puisi, cerita pendek, atau ulasan bukumu di sini..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#DCE6DF] focus:outline-none focus:border-[#057A55]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-4 py-2 min-h-[40px] text-sm font-medium text-[#4C6156] rounded-lg border border-[#DCE6DF] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 min-h-[40px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-lg cursor-pointer"
                >
                  Terbitkan ke Mading
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
