import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Music2,
  RotateCcw,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  GroupFilter,
  LYRIC_GAME_UI,
  LYRIC_ROUNDS,
} from '../data/lyricGameData';
import { LanguageCode } from '../data/translations';

interface LyricGameSectionProps {
  lang: LanguageCode;
}

type GameMode = 'choice' | 'type';

const BEST_SCORE_STORAGE_KEY = 'paslon4_kdh_best_score_v1';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function playGameTone(type: 'correct' | 'wrong', enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (type === 'correct') {
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.08, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.2);
      });
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(165, now + 0.18);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    }
  } catch {
    // Ignore audio context errors on restricted browsers
  }
}

export default function LyricGameSection({ lang }: LyricGameSectionProps) {
  const ui = LYRIC_GAME_UI[lang] ?? LYRIC_GAME_UI.id;

  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const [mode, setMode] = useState<GameMode>('choice');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [roundIndex, setRoundIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [correctTotal, setCorrectTotal] = useState(0);

  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [typedInput, setTypedInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [roundStatus, setRoundStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [gameFinished, setGameFinished] = useState(false);

  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(BEST_SCORE_STORAGE_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const rounds = useMemo(() => {
    if (groupFilter === 'all') return LYRIC_ROUNDS;
    return LYRIC_ROUNDS.filter((r) => r.groupKey === groupFilter);
  }, [groupFilter]);

  const currentRound = rounds[roundIndex] ?? rounds[0];

  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
      try {
        localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(score));
      } catch {
        // Ignore storage errors
      }
    }
  }, [score, bestScore]);

  const resetCurrentRoundState = () => {
    setSelectedChoice(null);
    setTypedInput('');
    setShowHint(false);
    setRoundStatus('idle');
  };

  const resetGame = (nextFilter?: GroupFilter, nextMode?: GameMode) => {
    if (nextFilter) setGroupFilter(nextFilter);
    if (nextMode) setMode(nextMode);
    setRoundIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setCorrectTotal(0);
    setGameFinished(false);
    resetCurrentRoundState();
  };

  const recordOutcome = (isCorrect: boolean) => {
    if (isCorrect) {
      const nextStreak = streak + 1;
      const earned = 100 + streak * 25;
      setScore((prev) => prev + earned);
      setStreak(nextStreak);
      setMaxStreak((prev) => Math.max(prev, nextStreak));
      setCorrectTotal((prev) => prev + 1);
      setRoundStatus('correct');
      playGameTone('correct', soundEnabled);
    } else {
      setStreak(0);
      setRoundStatus('wrong');
      playGameTone('wrong', soundEnabled);
    }
  };

  const handleChoiceSelect = (optionIdx: number) => {
    if (roundStatus !== 'idle' || !currentRound) return;
    setSelectedChoice(optionIdx);
    recordOutcome(optionIdx === currentRound.correctOptionIndex);
  };

  const handleTypedSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (roundStatus !== 'idle' || !currentRound) return;
    const normalized = typedInput.trim().toLowerCase().replace(/[^a-z0-9\s]/g, '');
    if (!normalized) return;

    const isMatch = currentRound.acceptedKeywords.some((kw) => {
      const cleanKw = kw.toLowerCase().replace(/[^a-z0-9\s]/g, '');
      return normalized === cleanKw || normalized.includes(cleanKw);
    });

    recordOutcome(isMatch);
  };

  const handleNext = () => {
    if (roundIndex + 1 >= rounds.length) {
      setGameFinished(true);
    } else {
      setRoundIndex((prev) => prev + 1);
      resetCurrentRoundState();
    }
  };

  const accuracyPercent = rounds.length
    ? Math.round((correctTotal / rounds.length) * 100)
    : 0;

  const getResultHeadline = () => {
    if (accuracyPercent >= 80) return ui.resultGreat;
    if (accuracyPercent >= 50) return ui.resultGood;
    return ui.resultRetry;
  };

  return (
    <section id="games" className="py-14 sm:py-20 border-t border-[#10232A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#164447]">
              {ui.kicker}
            </p>
            <h2
              className="mt-2 font-display font-extrabold tracking-tight text-[#102D3A]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              {ui.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4A616A] leading-relaxed">
              {ui.subheading}
            </p>
          </div>

          {/* Live Scoreboard Strip */}
          <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-semibold text-[#102D3A] tabular-nums">
            <div>
              <span className="text-[#4A616A] mr-1.5">{ui.scoreLabel}:</span>
              <span className="font-mono font-bold">{score}</span>
            </div>
            <span aria-hidden="true" className="text-[#4A616A]">
              ·
            </span>
            <div>
              <span className="text-[#4A616A] mr-1.5">{ui.streakLabel}:</span>
              <span className="font-mono font-bold text-[#164447]">{streak}x</span>
            </div>
            <span aria-hidden="true" className="text-[#4A616A]">
              ·
            </span>
            <div>
              <span className="text-[#4A616A] mr-1.5">{ui.bestLabel}:</span>
              <span className="font-mono font-bold">{bestScore}</span>
            </div>
          </div>
        </div>

        {/* Game Controls Toolbar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          {/* Group Filter */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#E7ECEA] rounded-lg"
            role="tablist"
            aria-label={ui.heading}
          >
            {(
              [
                { id: 'all', label: ui.filterAll },
                { id: 'huntrx', label: 'HUNTR/X' },
                { id: 'sajaboys', label: 'Saja Boys' },
              ] as { id: GroupFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={groupFilter === tab.id}
                onClick={() => resetGame(tab.id, undefined)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  groupFilter === tab.id
                    ? 'bg-[#102D3A] text-white'
                    : 'text-[#2F4852] hover:text-[#102D3A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Mode Toggle + Sound */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-[#E7ECEA] rounded-lg">
              <button
                type="button"
                onClick={() => resetGame(undefined, 'choice')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'choice'
                    ? 'bg-[#102D3A] text-[#CBEB5B]'
                    : 'text-[#2F4852] hover:text-[#102D3A]'
                }`}
              >
                {ui.modeChoice}
              </button>
              <button
                type="button"
                onClick={() => resetGame(undefined, 'type')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'type'
                    ? 'bg-[#102D3A] text-[#CBEB5B]'
                    : 'text-[#2F4852] hover:text-[#102D3A]'
                }`}
              >
                {ui.modeType}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#10232A]/15 bg-white text-xs font-semibold text-[#102D3A] hover:bg-[#EDF2F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#164447]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#4A616A]" />
              )}
              <span>{soundEnabled ? ui.soundOn : ui.soundOff}</span>
            </button>
          </div>
        </div>

        {/* Main Game Stage */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Lyric Stage Card */}
          <div className="lg:col-span-8 bg-[#102D3A] text-white rounded-2xl p-6 sm:p-8 border border-[#102D3A] flex flex-col justify-between">
            {!currentRound ? (
              <p className="text-sm text-[#D5E3E6]">{ui.emptyFilterMsg}</p>
            ) : gameFinished ? (
              <div className="py-4">
                <p className="text-xs font-semibold tracking-wider text-[#CBEB5B]">
                  {ui.resultKicker}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {getResultHeadline()}
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-xl bg-[#CBEB5B] text-[#0E292E] p-5">
                    <p className="text-xs font-semibold">{ui.finalPointsLabel}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                      {score}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#0C232D] border border-white/15 p-5">
                    <p className="text-xs text-[#D5E3E6] font-medium">{ui.accuracyLabel}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-white tabular-nums">
                      {accuracyPercent}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#0C232D] border border-white/15 p-5">
                    <p className="text-xs text-[#D5E3E6] font-medium">{ui.maxStreakLabel}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-[#CBEB5B] tabular-nums">
                      {maxStreak}x
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => resetGame()}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#CBEB5B] text-[#0E292E] font-bold text-sm hover:bg-[#d8f377] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{ui.playAgainBtn}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {/* Round Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/15">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#CBEB5B]">
                    <Music2 className="w-4 h-4" aria-hidden="true" />
                    <span>{currentRound.songTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-white">{currentRound.artistGroup}</span>
                  </div>
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#D5E3E6]">
                    {ui.roundLabel} {String(roundIndex + 1).padStart(2, '0')} /{' '}
                    {String(rounds.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Progress Bar */}
                <div
                  className="mt-4 h-1.5 w-full rounded-full bg-white/10 overflow-hidden"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-[#CBEB5B] transition-all duration-200"
                    style={{ width: `${((roundIndex + 1) / rounds.length) * 100}%` }}
                  />
                </div>

                {/* Lyric Snippet */}
                <div className="mt-6">
                  <p className="text-xs font-medium text-[#D5E3E6]">{ui.promptIntro}</p>
                  <div className="mt-3 rounded-xl bg-[#0C232D] border border-white/12 p-5 space-y-2">
                    {currentRound.promptLines.map((line) => (
                      <p
                        key={line}
                        className="font-display text-lg sm:text-xl font-bold text-white leading-snug"
                      >
                        “{line}”
                      </p>
                    ))}
                    <p className="pt-2 font-display text-lg sm:text-xl font-extrabold text-[#CBEB5B]">
                      {roundStatus === 'idle'
                        ? currentRound.blankTemplate
                        : currentRound.options[currentRound.correctOptionIndex]}
                    </p>
                  </div>
                </div>

                {/* Gameplay Interaction */}
                {mode === 'choice' ? (
                  <div className="mt-6 grid grid-cols-1 gap-3">
                    {currentRound.options.map((opt, idx) => {
                      const isCorrectOpt = idx === currentRound.correctOptionIndex;
                      const isPicked = selectedChoice === idx;

                      let style =
                        'bg-[#174252] border-white/15 text-white hover:border-[#CBEB5B]';
                      if (roundStatus !== 'idle') {
                        if (isCorrectOpt) {
                          style = 'bg-[#73BC7B] border-[#73BC7B] text-[#0E292E]';
                        } else if (isPicked && !isCorrectOpt) {
                          style = 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D]';
                        } else {
                          style = 'bg-[#0C232D] border-white/10 text-white/50';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={roundStatus !== 'idle'}
                          onClick={() => handleChoiceSelect(idx)}
                          className={`w-full text-left rounded-xl p-4 border transition-colors duration-150 flex items-center gap-3.5 ${
                            roundStatus === 'idle' ? 'cursor-pointer' : 'cursor-default'
                          } ${style}`}
                        >
                          <span className="font-mono text-xs font-bold w-7 h-7 rounded-md bg-black/20 flex items-center justify-center shrink-0">
                            {OPTION_LETTERS[idx]}
                          </span>
                          <span className="flex-1 text-sm sm:text-base font-semibold">
                            {opt}
                          </span>
                          {roundStatus !== 'idle' && isCorrectOpt && (
                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                          )}
                          {roundStatus !== 'idle' && isPicked && !isCorrectOpt && (
                            <XCircle className="w-5 h-5 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <form onSubmit={handleTypedSubmit} className="mt-6 space-y-3">
                    <label
                      htmlFor="sambung-lirik-input"
                      className="block text-xs font-semibold text-[#CBEB5B]"
                    >
                      {ui.typeLabel}
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="sambung-lirik-input"
                        type="text"
                        value={typedInput}
                        disabled={roundStatus !== 'idle'}
                        onChange={(e) => setTypedInput(e.target.value)}
                        placeholder={ui.typePlaceholder}
                        className="flex-1 px-4 py-3 rounded-lg bg-[#0C232D] border border-white/25 text-white placeholder:text-white/45 text-sm sm:text-base focus:outline-none focus:border-[#CBEB5B]"
                      />
                      <button
                        type="submit"
                        disabled={roundStatus !== 'idle' || !typedInput.trim()}
                        className="px-5 py-3 rounded-lg bg-[#CBEB5B] text-[#0E292E] font-bold text-sm hover:bg-[#d8f377] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {ui.checkBtn}
                      </button>
                    </div>

                    {roundStatus === 'idle' && (
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setShowHint((prev) => !prev)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D5E3E6] hover:text-[#CBEB5B] cursor-pointer"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>{ui.hintBtn}</span>
                        </button>
                        {showHint && (
                          <span className="text-xs text-[#CBEB5B]">
                            {currentRound.hintText}
                          </span>
                        )}
                      </div>
                    )}
                  </form>
                )}

                {/* Round Result Feedback & Next Button */}
                {roundStatus !== 'idle' && (
                  <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div role="status">
                      <p
                        className={`text-sm font-bold ${
                          roundStatus === 'correct' ? 'text-[#CBEB5B]' : 'text-[#FCA5A5]'
                        }`}
                      >
                        {roundStatus === 'correct' ? ui.correctTitle : ui.wrongTitle}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#D5E3E6]">
                        <span className="font-semibold">{ui.correctLineLabel} </span>
                        {currentRound.options[currentRound.correctOptionIndex]}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#CBEB5B] text-[#0E292E] font-bold text-sm hover:bg-[#d8f377] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>
                        {roundIndex + 1 >= rounds.length ? ui.finishBtn : ui.nextBtn}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Soundtrack Tracklist Overview */}
          <aside className="lg:col-span-4 bg-white rounded-2xl p-6 border border-[#10232A]/12 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#102D3A]">
                KPop Demon Hunters Setlist
              </h3>
              <p className="mt-1 text-xs text-[#4A616A]">
                HUNTR/X · Saja Boys
              </p>

              <div className="mt-4 space-y-2.5">
                {rounds.map((r, idx) => {
                  const isActive = !gameFinished && idx === roundIndex;
                  const isDone = gameFinished || idx < roundIndex;
                  return (
                    <div
                      key={r.id}
                      className={`rounded-xl px-3.5 py-2.5 border flex items-center justify-between gap-3 ${
                        isActive
                          ? 'bg-[#102D3A] text-white border-[#102D3A]'
                          : isDone
                          ? 'bg-[#E7F4E8] text-[#0E2E26] border-[#73BC7B]/40'
                          : 'bg-[#F9FBFA] text-[#2F4852] border-[#10232A]/10'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate">
                          <span className="font-mono tabular-nums mr-2">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          {r.songTitle}
                        </p>
                      </div>
                      <span
                        className={`text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                          isActive ? 'text-[#CBEB5B]' : 'opacity-75'
                        }`}
                      >
                        {r.artistGroup}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => resetGame()}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#10232A]/15 text-xs font-semibold text-[#102D3A] hover:bg-[#EDF2F0] transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{ui.playAgainBtn}</span>
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
