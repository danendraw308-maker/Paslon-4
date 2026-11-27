import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { LanguageCode, SiteTranslation } from '../data/translations';
import { QUIZ_QUESTIONS_BY_LANG } from '../data/quizTranslations';

interface QuizSectionProps {
  t: SiteTranslation;
  lang: LanguageCode;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizSection({ t, lang }: QuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  const questions = QUIZ_QUESTIONS_BY_LANG[lang] ?? QUIZ_QUESTIONS_BY_LANG.id;
  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  const selectedAnswer = answers[currentQuestion.id];
  const isAnswered = selectedAnswer !== undefined;

  const answeredCount = Object.keys(answers).length;
  const correctCount = useMemo(() => {
    return questions.reduce((acc, q) => {
      return answers[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);
  }, [answers, questions]);

  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const getFeedbackTitle = (percent: number) => {
    if (percent >= 85) return t.quiz.feedbackGreat;
    if (percent >= 65) return t.quiz.feedbackGood;
    return t.quiz.feedbackReview;
  };

  return (
    <section id="quiz" className="py-14 sm:py-20 border-t border-[#10232A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#164447]">
              {t.quiz.kicker}
            </p>
            <h2
              className="mt-2 font-display font-extrabold tracking-tight text-[#102D3A]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              {t.quiz.heading}
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs sm:text-sm font-semibold text-[#2F4852] tabular-nums">
            <span>
              {t.quiz.answeredLabel}: {answeredCount}/{totalQuestions}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t.quiz.correctLabel}: {correctCount}/{totalQuestions}
            </span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Quiz Card */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-8 border border-[#10232A]/12">
            {showSummary ? (
              <div>
                <div className="pb-6 border-b border-[#10232A]/10">
                  <p className="text-xs font-semibold tracking-wider text-[#164447]">
                    {t.quiz.summaryKicker}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#102D3A]">
                    {getFeedbackTitle(scorePercent)}
                  </h3>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-xl bg-[#102D3A] text-white p-5">
                      <p className="text-xs text-[#CBEB5B] font-medium">
                        {t.quiz.finalScoreLabel}
                      </p>
                      <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                        {scorePercent}%
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#EDF2F0] text-[#102D3A] p-5">
                      <p className="text-xs text-[#4A616A] font-medium">
                        {t.quiz.correctAnswersLabel}
                      </p>
                      <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                        {correctCount} / {totalQuestions}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#EDF2F0] text-[#102D3A] p-5">
                      <p className="text-xs text-[#4A616A] font-medium">
                        {t.quiz.answeredCountLabel}
                      </p>
                      <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                        {answeredCount} / {totalQuestions}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Review List */}
                <div className="mt-6">
                  <h4 className="text-xs font-semibold tracking-wider text-[#164447]">
                    {t.quiz.reviewHeading}
                  </h4>
                  <div className="mt-3 space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {questions.map((q, idx) => {
                      const userChoice = answers[q.id];
                      const isCorrect = userChoice === q.correctIndex;
                      const unanswered = userChoice === undefined;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => {
                            setCurrentIndex(idx);
                            setShowSummary(false);
                          }}
                          className="w-full text-left rounded-xl p-4 border border-[#10232A]/12 hover:border-[#102D3A]/40 transition-colors cursor-pointer"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm font-semibold text-[#102D3A]">
                              <span className="font-mono tabular-nums mr-2 text-[#4A616A]">
                                {String(q.id).padStart(2, '0')}.
                              </span>
                              {q.question}
                            </p>
                            <span
                              className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                                unanswered
                                  ? 'text-[#4A616A]'
                                  : isCorrect
                                  ? 'text-[#166534]'
                                  : 'text-[#B42318]'
                              }`}
                            >
                              {unanswered
                                ? t.quiz.unansweredTag
                                : isCorrect
                                ? t.quiz.correctTag
                                : t.quiz.wrongTag}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-[#4A616A]">
                            {t.quiz.correctAnswerPrefix} {OPTION_LETTERS[q.correctIndex]}.{' '}
                            {q.options[q.correctIndex]}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-[#10232A]/10 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#102D3A] text-[#CBEB5B] font-semibold text-sm hover:bg-[#164447] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.quiz.retryBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSummary(false)}
                    className="inline-flex items-center px-4 py-2.5 rounded-lg border border-[#10232A]/20 text-sm font-semibold text-[#102D3A] hover:bg-[#EDF2F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.quiz.backToQuestionsBtn}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {/* Question Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#10232A]/10">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#164447]">
                    <span className="font-mono tabular-nums">
                      {t.quiz.questionLabel} {String(currentIndex + 1).padStart(2, '0')} /{' '}
                      {totalQuestions}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentQuestion.prokerTag}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A616A] hover:text-[#102D3A] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.quiz.resetBtn}</span>
                  </button>
                </div>

                {/* Progress Bar */}
                <div
                  className="mt-4 h-1.5 w-full rounded-full bg-[#E7ECEA] overflow-hidden"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-[#102D3A] transition-all duration-200"
                    style={{
                      width: `${((currentIndex + 1) / totalQuestions) * 100}%`,
                    }}
                  />
                </div>

                {/* Question Prompt */}
                <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold text-[#102D3A] leading-snug">
                  {currentQuestion.question}
                </h3>

                {/* Options */}
                <div
                  className="mt-6 space-y-3"
                  role="radiogroup"
                  aria-label={currentQuestion.question}
                >
                  {currentQuestion.options.map((optionText, idx) => {
                    const isSelected = selectedAnswer === idx;
                    const isCorrectOption = currentQuestion.correctIndex === idx;

                    let cardStyle =
                      'bg-[#F9FBFA] border-[#10232A]/15 text-[#10232A] hover:border-[#102D3A] hover:bg-[#EDF2F0]';
                    let badgeStyle = 'bg-white border border-[#10232A]/15 text-[#102D3A]';

                    if (isAnswered) {
                      if (isCorrectOption) {
                        cardStyle = 'bg-[#E7F4E8] border-[#166534] text-[#0E2E26]';
                        badgeStyle = 'bg-[#166534] text-white border-[#166534]';
                      } else if (isSelected && !isCorrectOption) {
                        cardStyle = 'bg-[#FEF2F2] border-[#B42318] text-[#7A271A]';
                        badgeStyle = 'bg-[#B42318] text-white border-[#B42318]';
                      } else {
                        cardStyle = 'bg-[#F9FBFA] border-[#10232A]/10 text-[#60747C] opacity-75';
                      }
                    }

                    return (
                      <button
                        key={optionText}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left rounded-xl p-4 border transition-colors duration-150 flex items-start gap-3.5 ${
                          isAnswered ? 'cursor-default' : 'cursor-pointer'
                        } ${cardStyle}`}
                      >
                        <span
                          className={`font-mono text-xs font-bold w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${badgeStyle}`}
                        >
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="flex-1 text-sm sm:text-base font-medium leading-relaxed">
                          {optionText}
                        </span>
                        {isAnswered && isCorrectOption && (
                          <CheckCircle2
                            className="w-5 h-5 text-[#166534] shrink-0 mt-0.5"
                            aria-label={t.quiz.correctTag}
                          />
                        )}
                        {isAnswered && isSelected && !isCorrectOption && (
                          <XCircle
                            className="w-5 h-5 text-[#B42318] shrink-0 mt-0.5"
                            aria-label={t.quiz.wrongTag}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Feedback */}
                {isAnswered && (
                  <div
                    role="status"
                    className={`mt-5 rounded-xl p-4 border text-sm leading-relaxed ${
                      selectedAnswer === currentQuestion.correctIndex
                        ? 'bg-[#E7F4E8] border-[#166534]/25 text-[#0E2E26]'
                        : 'bg-[#FEF2F2] border-[#B42318]/25 text-[#7A271A]'
                    }`}
                  >
                    <p className="font-bold">
                      {selectedAnswer === currentQuestion.correctIndex
                        ? t.quiz.correctFeedbackTitle
                        : t.quiz.wrongFeedbackTitle}
                    </p>
                    <p className="mt-1">{currentQuestion.explanation}</p>
                  </div>
                )}

                {/* Navigation Controls */}
                <div className="mt-6 pt-5 border-t border-[#10232A]/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#10232A]/15 text-sm font-semibold text-[#102D3A] hover:bg-[#EDF2F0] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{t.quiz.prevBtn}</span>
                  </button>

                  <div className="flex items-center gap-3">
                    {currentIndex < totalQuestions - 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))
                        }
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#102D3A] text-[#CBEB5B] text-sm font-semibold hover:bg-[#164447] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{t.quiz.nextBtn}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowSummary(true)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#CBEB5B] text-[#0E292E] text-sm font-bold hover:bg-[#d8f377] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{t.quiz.finishBtn}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: 15-Question Navigator */}
          <aside className="lg:col-span-4 bg-[#102D3A] text-white rounded-2xl p-6 border border-[#102D3A]">
            <h3 className="font-display text-lg font-bold text-white">
              {t.quiz.sidebarTitle}
            </h3>
            <p className="mt-1 text-xs text-[#D5E3E6]">{t.quiz.sidebarDesc}</p>

            <div className="mt-5 grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const userAns = answers[q.id];
                const isCurrent = !showSummary && currentIndex === idx;
                const answered = userAns !== undefined;
                const correct = answered && userAns === q.correctIndex;

                let btnStyle =
                  'bg-[#0C232D] text-[#D5E3E6] border-white/15 hover:border-white/40';
                if (answered) {
                  btnStyle = correct
                    ? 'bg-[#73BC7B] text-[#0E292E] border-[#73BC7B]'
                    : 'bg-[#F87171] text-[#2B0909] border-[#F87171]';
                }
                if (isCurrent) {
                  btnStyle = 'bg-[#CBEB5B] text-[#0E292E] border-white ring-2 ring-white/80';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowSummary(false);
                    }}
                    aria-label={`${t.quiz.questionLabel} ${q.id}`}
                    className={`h-11 rounded-lg border font-mono tabular-nums text-xs font-bold transition-colors cursor-pointer ${btnStyle}`}
                  >
                    {String(q.id).padStart(2, '0')}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 space-y-2 text-xs text-[#D5E3E6]">
              <div className="flex items-center justify-between">
                <span>{t.quiz.totalQuestionsLabel}</span>
                <span className="font-mono tabular-nums font-semibold text-white">
                  {totalQuestions} {t.quiz.unitQuestion}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>{t.quiz.alreadyAnsweredLabel}</span>
                <span className="font-mono tabular-nums font-semibold text-white">
                  {answeredCount} {t.quiz.unitQuestion}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>{t.quiz.rightCountLabel}</span>
                <span className="font-mono tabular-nums font-semibold text-[#CBEB5B]">
                  {correctCount} {t.quiz.unitQuestion}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowSummary(true)}
              className="mt-5 w-full py-2.5 px-4 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.quiz.showSummaryBtn}
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
