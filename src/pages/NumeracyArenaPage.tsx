import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Trophy,
} from 'lucide-react';
import {
  LOGIC_PUZZLES,
  MATH_EXPLAINERS,
  MATH_QUESTIONS,
} from '../data/schoolData';
import { ExplainerStep, GradeGroup } from '../types/school';

type ArenaTab = 'quiz' | 'puzzle' | 'video';

interface SavedMathStats {
  bestQuiz13: number;
  bestQuiz46: number;
  solvedPuzzleIds: string[];
}

const MATH_STATS_KEY = 'mis_nh_math_stats_v1';

export function NumeracyArenaPage() {
  const [gradeGroup, setGradeGroup] = useState<GradeGroup>('1-3');
  const [activeTab, setActiveTab] = useState<ArenaTab>('quiz');

  const [stats, setStats] = useState<SavedMathStats>(() => {
    try {
      const saved = localStorage.getItem(MATH_STATS_KEY);
      return saved
        ? (JSON.parse(saved) as SavedMathStats)
        : { bestQuiz13: 0, bestQuiz46: 0, solvedPuzzleIds: [] };
    } catch {
      return { bestQuiz13: 0, bestQuiz46: 0, solvedPuzzleIds: [] };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(MATH_STATS_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage error
    }
  }, [stats]);

  // Quiz state
  const gradeQuestions = MATH_QUESTIONS.filter(
    (q) => q.gradeGroup === gradeGroup
  );
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Puzzle state
  const gradePuzzles = LOGIC_PUZZLES.filter((p) => p.gradeGroup === gradeGroup);
  const [puzzleChoices, setPuzzleChoices] = useState<Record<string, number>>(
    {}
  );
  const [showHintIds, setShowHintIds] = useState<Record<string, boolean>>({});

  // Explainer state
  const gradeExplainers = MATH_EXPLAINERS.filter(
    (ex) => ex.gradeGroup === gradeGroup
  );
  const [selectedExplainerId, setSelectedExplainerId] = useState<string>(
    gradeExplainers[0]?.id || MATH_EXPLAINERS[0].id
  );
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeExplainer =
    gradeExplainers.find((ex) => ex.id === selectedExplainerId) ||
    gradeExplainers[0];

  const handleGradeChange = (nextGrade: GradeGroup) => {
    setGradeGroup(nextGrade);
    setQIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
    const firstExp = MATH_EXPLAINERS.find((e) => e.gradeGroup === nextGrade);
    if (firstExp) {
      setSelectedExplainerId(firstExp.id);
    }
    setStepIdx(0);
    setIsPlaying(false);
  };

  useEffect(() => {
    if (!isPlaying || !activeExplainer) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev + 1 >= activeExplainer.steps.length) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeExplainer]);

  const currentQuestion = gradeQuestions[qIndex];

  const handleOptionSelect = (idx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 >= gradeQuestions.length) {
      setQuizFinished(true);
      setStats((prev) => ({
        ...prev,
        bestQuiz13:
          gradeGroup === '1-3'
            ? Math.max(prev.bestQuiz13, quizScore)
            : prev.bestQuiz13,
        bestQuiz46:
          gradeGroup === '4-6'
            ? Math.max(prev.bestQuiz46, quizScore)
            : prev.bestQuiz46,
      }));
    } else {
      setQIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const restartQuiz = () => {
    setQIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const handlePuzzleChoice = (puzzleId: string, val: number, answer: number) => {
    setPuzzleChoices((prev) => ({ ...prev, [puzzleId]: val }));
    if (val === answer) {
      setStats((prev) => ({
        ...prev,
        solvedPuzzleIds: prev.solvedPuzzleIds.includes(puzzleId)
          ? prev.solvedPuzzleIds
          : [...prev.solvedPuzzleIds, puzzleId],
      }));
    }
  };

  const currentBest =
    gradeGroup === '1-3' ? stats.bestQuiz13 : stats.bestQuiz46;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Header + Grade Selector */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#DCE6DF]">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#B45309]">
            Berhitung &amp; Logika · Kontekstual Semparuk
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-extrabold tracking-tight text-[#16241D] headline-balance">
            Arena Numerasi Interaktif
          </h1>
          <p className="mt-3 text-base text-[#4C6156] leading-relaxed">
            Asah kemampuan berhitung lewat soal cerita kehidupan sehari-hari,
            teka-teki pola angka, dan panduan visual langkah demi langkah.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
          <div
            role="group"
            aria-label="Pilih Jenjang Kelas"
            className="inline-flex items-center gap-1 p-1 bg-[#F1F6F3] border border-[#DCE6DF] rounded-xl"
          >
            <button
              type="button"
              onClick={() => handleGradeChange('1-3')}
              className={`px-4 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gradeGroup === '1-3'
                  ? 'bg-white text-[#065F46] shadow-sm'
                  : 'text-[#4C6156] hover:text-[#16241D]'
              }`}
            >
              Kelas 1–3 (Dasar)
            </button>
            <button
              type="button"
              onClick={() => handleGradeChange('4-6')}
              className={`px-4 py-2 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gradeGroup === '4-6'
                  ? 'bg-white text-[#065F46] shadow-sm'
                  : 'text-[#4C6156] hover:text-[#16241D]'
              }`}
            >
              Kelas 4–6 (Lanjutan)
            </button>
          </div>
        </div>
      </div>

      {/* Mode Tabs + Personal Progress Summary */}
      <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Pilih Aktivitas Numerasi"
          className="flex flex-wrap items-center gap-2"
        >
          {(
            [
              { id: 'quiz', label: 'Kuis Soal Cerita' },
              { id: 'puzzle', label: 'Teka-Teki Logika' },
              { id: 'video', label: 'Video Konsep Visual' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 min-h-[42px] text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#057A55] text-white border-[#057A55]'
                  : 'bg-white text-[#4C6156] border-[#DCE6DF] hover:text-[#16241D] hover:bg-[#F1F6F3]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-[#4C6156] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
            Skor Terbaik Kelas {gradeGroup}:{' '}
            <strong className="text-[#16241D]">
              {currentBest}/{gradeQuestions.length}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Teka-teki terpecahkan:{' '}
            <strong className="text-[#16241D]">
              {stats.solvedPuzzleIds.length}/{LOGIC_PUZZLES.length}
            </strong>
          </span>
        </div>
      </div>

      {/* TAB 1: Interactive Quiz */}
      {activeTab === 'quiz' && (
        <section className="mt-8">
          {quizFinished ? (
            <div className="rounded-2xl border border-[#DCE6DF] bg-white p-8 text-center max-w-xl mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-[#EAF5EF] text-[#057A55] flex items-center justify-center mx-auto">
                <Trophy className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-medium text-[#057A55]">
                Hasil Kuis · Kelas {gradeGroup}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#16241D] tabular-nums">
                Skor Kamu: {quizScore} dari {gradeQuestions.length} Benar
              </h2>
              <p className="mt-2 text-sm text-[#4C6156]">
                {quizScore === gradeQuestions.length
                  ? 'Luar biasa! Semua soal cerita berhasil kamu selesaikan dengan tepat.'
                  : 'Bagus sekali sudah berlatih! Coba ulangi lagi atau pelajari Video Konsep Visual untuk hasil lebih mantap.'}
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={restartQuiz}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-xl cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Ulangi Kuis
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('video')}
                  className="px-5 py-2.5 min-h-[44px] text-sm font-semibold text-[#16241D] bg-[#FDE68A] hover:bg-[#FCD34D] rounded-xl cursor-pointer"
                >
                  Buka Video Konsep Visual
                </button>
              </div>
            </div>
          ) : (
            currentQuestion && (
              <div className="rounded-2xl border border-[#DCE6DF] bg-white p-6 sm:p-8 max-w-3xl">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#DCE6DF]">
                  <p className="text-xs text-[#4C6156]">
                    <span className="font-semibold text-[#057A55]">
                      {currentQuestion.topic}
                    </span>{' '}
                    · Konteks: {currentQuestion.contextTag}
                  </p>
                  <p className="font-mono text-xs font-semibold text-[#16241D] tabular-nums">
                    Soal {qIndex + 1} / {gradeQuestions.length}
                  </p>
                </div>

                <h2 className="mt-5 font-display text-lg sm:text-xl font-bold text-[#16241D] leading-snug">
                  {currentQuestion.question}
                </h2>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQuestion.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;
                    const showResult = selectedOption !== null;

                    let btnClass =
                      'border-[#DCE6DF] bg-white hover:bg-[#F1F6F3] text-[#16241D]';
                    if (showResult) {
                      if (isCorrect) {
                        btnClass =
                          'border-[#057A55] bg-[#EAF5EF] text-[#065F46] font-semibold';
                      } else if (isPicked && !isCorrect) {
                        btnClass =
                          'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]';
                      } else {
                        btnClass = 'border-[#DCE6DF] bg-white text-[#4C6156]';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={showResult}
                        onClick={() => handleOptionSelect(idx)}
                        className={`text-left px-4 py-3.5 min-h-[48px] rounded-xl border text-sm sm:text-base transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${btnClass}`}
                      >
                        <span className="tabular-nums">
                          <span className="font-mono text-xs mr-2 opacity-75">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          {opt}
                        </span>
                        {showResult && isCorrect && (
                          <CheckCircle2
                            className="w-5 h-5 text-[#057A55] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        {showResult && isPicked && !isCorrect && (
                          <AlertCircle
                            className="w-5 h-5 text-[#DC2626] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-6 rounded-xl border border-[#DCE6DF] bg-[#FAFBF9] p-4 sm:p-5">
                    <div className="flex items-center gap-2">
                      {selectedOption === currentQuestion.correctIndex ? (
                        <>
                          <CheckCircle2
                            className="w-5 h-5 text-[#057A55]"
                            aria-hidden="true"
                          />
                          <p className="font-display text-sm font-bold text-[#065F46]">
                            Benar! Jawabanmu Tepat
                          </p>
                        </>
                      ) : (
                        <>
                          <AlertCircle
                            className="w-5 h-5 text-[#DC2626]"
                            aria-hidden="true"
                          />
                          <p className="font-display text-sm font-bold text-[#991B1B]">
                            Belum Tepat — Yuk Lihat Cara Menghitungnya
                          </p>
                        </>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-[#16241D] leading-relaxed tabular-nums">
                      {currentQuestion.explanation}
                    </p>
                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-xl cursor-pointer"
                      >
                        {qIndex + 1 >= gradeQuestions.length
                          ? 'Lihat Skor Akhir'
                          : 'Soal Berikutnya'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </section>
      )}

      {/* TAB 2: Number Logic Puzzles */}
      {activeTab === 'puzzle' && (
        <section className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {gradePuzzles.map((puzzle) => {
            const chosen = puzzleChoices[puzzle.id];
            const isSolved = chosen === puzzle.answer;
            const isWrong = chosen !== undefined && chosen !== puzzle.answer;
            const hintVisible = !!showHintIds[puzzle.id];

            return (
              <div
                key={puzzle.id}
                className="rounded-2xl border border-[#DCE6DF] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#057A55]">
                      Teka-Teki Pola · Kelas {puzzle.gradeGroup}
                    </p>
                    {stats.solvedPuzzleIds.includes(puzzle.id) && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#057A55]">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Terpecahkan
                      </span>
                    )}
                  </div>

                  <h2 className="mt-1.5 font-display text-lg font-bold text-[#16241D]">
                    {puzzle.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#4C6156]">
                    {puzzle.instruction}
                  </p>

                  {/* Sequence Tiles */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    {puzzle.sequence.map((num, idx) => (
                      <div
                        key={idx}
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center font-mono text-lg font-bold tabular-nums border ${
                          num === null
                            ? isSolved
                              ? 'bg-[#EAF5EF] border-[#057A55] text-[#065F46]'
                              : 'bg-[#FEF6E0] border-dashed border-[#D97706] text-[#B45309]'
                            : 'bg-[#F1F6F3] border-[#DCE6DF] text-[#16241D]'
                        }`}
                      >
                        {num === null ? (isSolved ? puzzle.answer : '?') : num}
                      </div>
                    ))}
                  </div>

                  {/* Choice Buttons */}
                  <div className="mt-5">
                    <p className="text-xs font-medium text-[#4C6156] mb-2">
                      Pilih angka pengisi kotak:
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {puzzle.choices.map((val) => {
                        const selected = chosen === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() =>
                              handlePuzzleChoice(puzzle.id, val, puzzle.answer)
                            }
                            className={`px-5 py-2.5 min-h-[44px] rounded-xl border font-mono text-base font-bold tabular-nums transition-colors cursor-pointer ${
                              selected && val === puzzle.answer
                                ? 'bg-[#057A55] text-white border-[#057A55]'
                                : selected && val !== puzzle.answer
                                  ? 'bg-[#FEF2F2] text-[#991B1B] border-[#DC2626]'
                                  : 'bg-white text-[#16241D] border-[#DCE6DF] hover:bg-[#F1F6F3]'
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Hint & Feedback */}
                <div className="mt-5 pt-4 border-t border-[#DCE6DF]">
                  <button
                    type="button"
                    onClick={() =>
                      setShowHintIds((prev) => ({
                        ...prev,
                        [puzzle.id]: !prev[puzzle.id],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] hover:text-[#92400E] cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                    {hintVisible ? 'Sembunyikan Petunjuk' : 'Lihat Petunjuk'}
                  </button>

                  {hintVisible && (
                    <p className="mt-2 text-xs text-[#4C6156]">
                      Petunjuk: {puzzle.hint}
                    </p>
                  )}

                  {isSolved && (
                    <div className="mt-3 flex items-start gap-2 text-xs text-[#065F46] bg-[#EAF5EF] rounded-lg p-3">
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">
                        <strong>Tepat!</strong> {puzzle.explanation}
                      </span>
                    </div>
                  )}

                  {isWrong && (
                    <div className="mt-3 flex items-start gap-2 text-xs text-[#991B1B] bg-[#FEF2F2] rounded-lg p-3">
                      <AlertCircle
                        className="w-4 h-4 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        Coba perhatikan lagi selisih antar angkanya, lalu pilih
                        pilihan lain.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* TAB 3: Interactive Concept Video-Style Explainers (Two-Zone Sandbox) */}
      {activeTab === 'video' && activeExplainer && (
        <section className="mt-8">
          <div className="flex flex-wrap gap-2 mb-5">
            {gradeExplainers.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => {
                  setSelectedExplainerId(exp.id);
                  setStepIdx(0);
                  setIsPlaying(false);
                }}
                className={`px-4 py-2 min-h-[40px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  activeExplainer.id === exp.id
                    ? 'bg-[#16241D] text-white border-[#16241D]'
                    : 'bg-white text-[#4C6156] border-[#DCE6DF] hover:bg-[#F1F6F3]'
                }`}
              >
                {exp.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Zone (60%): Visual Stage */}
            <div className="lg:col-span-7 rounded-2xl border border-[#DCE6DF] bg-white p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#DCE6DF]">
                <div>
                  <p className="text-xs font-medium text-[#057A55]">
                    Penjelasan Visual · {activeExplainer.durationLabel}
                  </p>
                  <h2 className="font-display text-lg font-bold text-[#16241D]">
                    {activeExplainer.title}
                  </h2>
                </div>
                <span className="font-mono text-xs font-semibold text-[#4C6156] tabular-nums">
                  Langkah {stepIdx + 1} / {activeExplainer.steps.length}
                </span>
              </div>

              <div className="my-6 min-h-[240px] rounded-xl bg-[#FAFBF9] border border-[#DCE6DF] p-5 flex flex-col items-center justify-center">
                <ExplainerVisualStage
                  step={activeExplainer.steps[stepIdx]}
                />
              </div>

              <p className="text-xs text-[#4C6156] text-center">
                {activeExplainer.steps[stepIdx].visualData.stepNote}
              </p>
            </div>

            {/* Right Zone (40%): Control & Concept Deck */}
            <div className="lg:col-span-5 rounded-2xl border border-[#DCE6DF] bg-[#F1F6F3]/70 p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#B45309]">
                  {activeExplainer.steps[stepIdx].label}
                </p>

                <div className="mt-3 rounded-xl bg-white border border-[#DCE6DF] px-4 py-3 text-center">
                  <p className="font-mono text-lg sm:text-xl font-bold text-[#065F46] tabular-nums">
                    {activeExplainer.steps[stepIdx].equation}
                  </p>
                </div>

                <p className="mt-4 text-sm sm:text-[15px] text-[#16241D] leading-relaxed">
                  {activeExplainer.steps[stepIdx].narration}
                </p>

                {/* Step Indicators */}
                <div className="mt-5 flex items-center gap-2">
                  {activeExplainer.steps.map((st, idx) => (
                    <button
                      key={st.label}
                      type="button"
                      onClick={() => {
                        setStepIdx(idx);
                        setIsPlaying(false);
                      }}
                      className={`flex-1 h-2.5 rounded-full transition-colors cursor-pointer ${
                        idx === stepIdx
                          ? 'bg-[#057A55]'
                          : idx < stepIdx
                            ? 'bg-[#057A55]/40'
                            : 'bg-[#DCE6DF]'
                      }`}
                      aria-label={`Pilih ${st.label}`}
                    />
                  ))}
                </div>
              </div>

              {/* Playback Controls */}
              <div className="mt-6 pt-5 border-t border-[#DCE6DF] flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx + 1 >= activeExplainer.steps.length) {
                      setStepIdx(0);
                    }
                    setIsPlaying((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#057A55] hover:bg-[#065F46] rounded-xl cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" aria-hidden="true" />
                      Jeda
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" aria-hidden="true" />
                      Putar Penjelasan
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx((prev) =>
                      prev + 1 < activeExplainer.steps.length ? prev + 1 : 0
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-sm font-semibold text-[#16241D] bg-white border border-[#DCE6DF] hover:bg-[#FAFBF9] rounded-xl cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" aria-hidden="true" />
                  Langkah Berikutnya
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx(0);
                  }}
                  aria-label="Ulangi dari langkah pertama"
                  className="inline-flex items-center justify-center w-11 h-11 text-[#4C6156] bg-white border border-[#DCE6DF] hover:text-[#16241D] rounded-xl cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function ExplainerVisualStage({ step }: { step: ExplainerStep }) {
  const { visualType, visualData } = step;

  if (visualType === 'groups') {
    const groups = visualData.groupCount || 3;
    const perGroup = visualData.itemsPerGroup || 4;
    return (
      <div className="flex flex-wrap items-center justify-center gap-4">
        {Array.from({ length: groups }).map((_, gIdx) => (
          <div
            key={gIdx}
            className="rounded-xl border-2 border-[#057A55]/40 bg-white p-3.5 min-w-[110px] text-center"
          >
            <p className="text-[11px] font-medium text-[#4C6156] mb-2">
              Keranjang {gIdx + 1}
            </p>
            <div className="grid grid-cols-2 gap-1.5 justify-items-center">
              {Array.from({ length: perGroup }).map((_, iIdx) => (
                <span
                  key={iIdx}
                  className="w-6 h-6 rounded-full bg-[#F59E0B] border border-[#B45309]/40 inline-block"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (visualType === 'fraction') {
    const total = visualData.totalParts || 4;
    const shaded = visualData.shadedParts || 1;
    return (
      <div className="w-full max-w-xs">
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: total }).map((_, idx) => {
            const isShaded = idx < shaded;
            return (
              <div
                key={idx}
                className={`h-24 rounded-lg border-2 flex items-center justify-center font-mono text-sm font-bold tabular-nums ${
                  isShaded
                    ? 'bg-[#FDE68A] border-[#D97706] text-[#92400E]'
                    : 'bg-white border-[#DCE6DF] text-[#4C6156]'
                }`}
              >
                1/{total}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (visualType === 'division') {
    return (
      <div className="w-full max-w-md space-y-3">
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="rounded-xl bg-[#EAF5EF] border border-[#057A55]/40 p-3">
            <p className="text-xs text-[#065F46]">Puluhan Mudah Dibagi</p>
            <p className="mt-1 font-mono text-lg font-bold text-[#065F46] tabular-nums">
              80 ÷ 4 = 20
            </p>
          </div>
          <div className="rounded-xl bg-[#FEF6E0] border border-[#D97706]/40 p-3">
            <p className="text-xs text-[#92400E]">Sisa Satuan</p>
            <p className="mt-1 font-mono text-lg font-bold text-[#92400E] tabular-nums">
              16 ÷ 4 = 4
            </p>
          </div>
        </div>
        <div className="rounded-xl bg-white border border-[#DCE6DF] p-3 text-center font-mono text-sm font-bold text-[#16241D] tabular-nums">
          Total Bagian = 20 + 4 = 24
        </div>
      </div>
    );
  }

  // perimeter
  const len = visualData.length || 12;
  const wid = visualData.width || 8;
  return (
    <div className="relative flex flex-col items-center justify-center py-4 px-8">
      <span className="text-xs font-mono font-bold text-[#057A55] mb-1 tabular-nums">
        Panjang = {len} m
      </span>
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono font-bold text-[#B45309] tabular-nums">
          {wid} m
        </span>
        <div className="w-48 h-28 rounded-lg border-4 border-[#057A55] bg-[#EAF5EF]/60 flex items-center justify-center text-xs font-medium text-[#065F46]">
          Halaman Baca
        </div>
        <span className="text-xs font-mono font-bold text-[#B45309] tabular-nums">
          {wid} m
        </span>
      </div>
      <span className="text-xs font-mono font-bold text-[#057A55] mt-1 tabular-nums">
        Panjang = {len} m
      </span>
    </div>
  );
}
