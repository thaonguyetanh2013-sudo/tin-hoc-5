import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lightbulb,
  ListOrdered,
  MessageSquareText,
  MousePointerClick,
  RotateCcw,
  Target,
} from 'lucide-react';
import { HintLevelsContent, ValidationResult } from '../types/curriculum';
import { CheckPedagogicalFeedback } from '../utils/pedagogicalFeedback';
import { formatDateTimeVN, formatDuration } from '../utils/storage';
import { RobotMascot, RobotMood } from './RobotMascot';

export interface PracticeTaskTemplateProps {
  taskTitle: string;
  difficultyLabel?: string;
  isCompleted?: boolean;
  goalSummary: string;
  objectives: string[];
  guideText: string;
  startedAtLabel?: string;
  elapsedSeconds?: number;
  attemptsCount?: number;
  hintsUsedCount?: number;
  correctActionsCount?: number;
  wrongActionsCount?: number;
  children: React.ReactNode;
  onReset: () => void;
  onCheckResult: () => void;
  checkDisabled?: boolean;
  resetDisabled?: boolean;
  validationResult?: ValidationResult | null;
  nextActionSlot?: React.ReactNode;
  hintLevels?: HintLevelsContent;
  activeHintLevel?: 0 | 1 | 2 | 3;
  openedHintLevels?: (1 | 2 | 3)[];
  onSelectHintLevel?: (level: 1 | 2 | 3) => void;
  level3Steps?: string[];
  level3TotalSteps?: number;
  onRevealMoreLevel3Steps?: () => void;
  robotMood?: RobotMood;
  statusTagText?: string;
  onViewResults?: () => void;
  sessionRunsCount?: number;
  pedagogicalFeedback?: CheckPedagogicalFeedback | null;
  lastRecordedMeta?: {
    attemptNumber: number;
    durationSeconds: number;
    hintsUsed: number;
    turnCorrectActions?: number;
    turnErrors?: number;
    completionStatus: 'Hoàn thành' | 'Chưa hoàn thành';
    resultText: string;
  } | null;
}

export const PracticeTaskTemplate: React.FC<PracticeTaskTemplateProps> = ({
  taskTitle,
  difficultyLabel,
  isCompleted = false,
  goalSummary,
  objectives,
  guideText,
  startedAtLabel,
  elapsedSeconds = 0,
  attemptsCount = 0,
  hintsUsedCount = 0,
  correctActionsCount = 0,
  wrongActionsCount = 0,
  children,
  onReset,
  onCheckResult,
  checkDisabled = false,
  resetDisabled = false,
  validationResult = null,
  nextActionSlot,
  hintLevels,
  activeHintLevel = 0,
  openedHintLevels = [],
  onSelectHintLevel,
  level3Steps = [],
  level3TotalSteps = 0,
  onRevealMoreLevel3Steps,
  robotMood = 'happy',
  statusTagText,
  onViewResults,
  sessionRunsCount,
  pedagogicalFeedback = null,
  lastRecordedMeta = null,
}) => {
  const [pendingLevel3SelfThink, setPendingLevel3SelfThink] = useState(false);

  useEffect(() => {
    if (activeHintLevel !== 0 || openedHintLevels.includes(3)) {
      setPendingLevel3SelfThink(false);
    }
  }, [activeHintLevel, openedHintLevels]);

  function handleLevel3Click() {
    if (!onSelectHintLevel) return;
    if (openedHintLevels.includes(3) || activeHintLevel === 3) {
      setPendingLevel3SelfThink(false);
      onSelectHintLevel(3);
      return;
    }
    setPendingLevel3SelfThink(true);
  }
  return (
    <div className="space-y-5">
      {/* Dải thông tin lượt thực hành */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs sm:text-sm font-semibold text-slate-700">
          {startedAtLabel ? (
            <>
              Bắt đầu lượt:{' '}
              <span className="font-mono">
                {formatDateTimeVN(startedAtLabel)}
              </span>{' '}
              · Bấm "Kiểm tra kết quả" để lưu lượt thực hành
            </>
          ) : (
            <span>{guideText}</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3.5 text-xs sm:text-sm">
          <div className="font-bold text-slate-900 font-mono tabular-nums flex items-center gap-1.5">
            <Clock size={15} className="text-blue-600" />
            <span>{formatDuration(elapsedSeconds)}</span>
          </div>
          <div className="w-px h-4 bg-slate-300" />
          <div className="font-bold text-slate-900 tabular-nums">
            Số lần thử: {attemptsCount}
          </div>
          <div className="w-px h-4 bg-slate-300" />
          <div className="font-bold tabular-nums">
            Đúng:{' '}
            <span className="text-emerald-700">{correctActionsCount}</span> ·
            Sai: <span className="text-rose-600">{wrongActionsCount}</span>
          </div>
          <div className="w-px h-4 bg-slate-300" />
          <div className="font-bold text-violet-700 tabular-nums">
            Gợi ý: {hintsUsedCount}
          </div>
        </div>
      </div>

      {/* Không gian 2 vùng: Khu vực thao tác (trái) + Mục tiêu, Hướng dẫn, Nút & Robot Bít Bốp (phải) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Vùng 4: Khu vực thao tác */}
        <section
          aria-label="Khu vực thao tác thực hành"
          className="xl:col-span-8 space-y-2.5"
        >
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-600">
              Khu vực thao tác thực hành
            </span>
            {statusTagText && (
              <span className="text-xs font-bold text-amber-700">
                {statusTagText}
              </span>
            )}
          </div>
          {children}
        </section>

        {/* Cột phải: Tên nhiệm vụ, Mục tiêu, Hướng dẫn, Làm lại / Kiểm tra kết quả, Gợi ý Robot Bít Bốp */}
        <aside className="xl:col-span-4 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            {/* 1. Tên nhiệm vụ */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  {difficultyLabel && (
                    <span className="text-violet-700">{difficultyLabel}</span>
                  )}
                  {isCompleted && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-700 font-bold">
                        Đã hoàn thành
                      </span>
                    </>
                  )}
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 mt-0.5 leading-snug">
                  {taskTitle}
                </h2>
              </div>
              <Target size={20} className="text-amber-500 shrink-0 mt-1" />
            </div>

            {/* 2. Mục tiêu */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-700">Mục tiêu:</div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {goalSummary}
              </p>
              <ul className="space-y-2 pt-1">
                {objectives.map((obj, idx) => {
                  const checkedStep = validationResult?.steps[idx];
                  return (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-800"
                    >
                      <span
                        className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          checkedStep?.done
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{obj}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* 3. Hướng dẫn ngắn */}
            <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3 text-xs sm:text-sm text-blue-950 leading-relaxed">
              <strong>Hướng dẫn nhanh:</strong> {guideText}
            </div>

            {/* 5 & 7. Nút Làm lại + Nút Kiểm tra kết quả (nút lớn cho HS lớp 5) */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={resetDisabled}
                onClick={onReset}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed min-h-[44px]"
              >
                <RotateCcw size={16} />
                <span>Làm lại</span>
              </button>

              <button
                type="button"
                disabled={checkDisabled}
                onClick={onCheckResult}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 text-slate-900 text-sm sm:text-base font-extrabold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs disabled:opacity-45 disabled:cursor-not-allowed min-h-[44px]"
              >
                <CheckCircle2 size={18} />
                <span>Kiểm tra kết quả</span>
              </button>
            </div>
          </div>

          {/* Phản hồi kiểm tra kết quả */}
          {validationResult && (
            <div
              className={`rounded-2xl border p-4 space-y-3 ${
                validationResult.passed
                  ? 'bg-emerald-50 border-emerald-200'
                  : 'bg-rose-50 border-rose-200'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {validationResult.passed ? (
                  <CheckCircle2
                    size={20}
                    className="text-emerald-700 shrink-0 mt-0.5"
                  />
                ) : (
                  <AlertCircle
                    size={20}
                    className="text-rose-700 shrink-0 mt-0.5"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <h3
                    className={`text-sm sm:text-base font-bold ${
                      validationResult.passed
                        ? 'text-emerald-900'
                        : 'text-rose-900'
                    }`}
                  >
                    {pedagogicalFeedback
                      ? pedagogicalFeedback.headline
                      : validationResult.passed
                      ? 'Hoàn thành xuất sắc!'
                      : 'Cần điều chỉnh thêm'}
                  </h3>
                  <p
                    className={`text-sm font-semibold mt-0.5 ${
                      validationResult.passed
                        ? 'text-emerald-800'
                        : 'text-rose-900'
                    }`}
                  >
                    {pedagogicalFeedback
                      ? pedagogicalFeedback.mainMessage
                      : validationResult.summaryMessage}
                  </p>
                  {pedagogicalFeedback && (
                    <p className="text-xs text-slate-700 mt-0.5">
                      {validationResult.summaryMessage}
                    </p>
                  )}
                  {pedagogicalFeedback?.progressMessage && (
                    <div className="mt-2 bg-emerald-100/90 border border-emerald-300 rounded-xl px-3 py-1.5 text-xs font-bold text-emerald-900">
                      {pedagogicalFeedback.progressMessage}
                    </div>
                  )}
                  {pedagogicalFeedback?.skillSuggestion && (
                    <div className="mt-2 bg-white border border-amber-300 rounded-xl px-3 py-2 text-xs text-slate-800 leading-relaxed">
                      <strong className="text-amber-800">
                        Robot Bít Bốp gợi ý:
                      </strong>{' '}
                      {pedagogicalFeedback.skillSuggestion}
                    </div>
                  )}
                  <p className="text-xs text-slate-700 mt-1.5 tabular-nums">
                    Đã lưu lượt kiểm tra
                    {lastRecordedMeta ? (
                      <>
                        {' '}
                        (Lần thử <strong>{lastRecordedMeta.attemptNumber}</strong> ·{' '}
                        {formatDuration(lastRecordedMeta.durationSeconds)} · Gợi ý:{' '}
                        <strong>{lastRecordedMeta.hintsUsed}</strong> ·{' '}
                        <strong>{lastRecordedMeta.completionStatus}</strong>)
                      </>
                    ) : null}{' '}
                    · Lượt này: đúng{' '}
                    <strong>
                      {lastRecordedMeta?.turnCorrectActions ?? correctActionsCount}
                    </strong>{' '}
                    · lỗi{' '}
                    <strong>
                      {lastRecordedMeta?.turnErrors ?? wrongActionsCount}
                    </strong>
                  </p>
                </div>
              </div>

              {!validationResult.passed && (
                <div className="space-y-2 pt-1">
                  <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-xs text-amber-950 leading-relaxed">
                    <strong>Nhắc nhẹ từ Robot Bít Bốp:</strong> Em hãy đọc các dòng chưa đạt bên dưới và thử tự sửa một lần (hoặc mở <em>Mức 1 – Nhắc lại yêu cầu</em>) trước khi xem hướng dẫn từng bước nhé.
                  </div>
                  <ul className="space-y-2">
                    {validationResult.steps.map((step, i) => (
                      <li
                        key={i}
                        className={`text-xs sm:text-sm rounded-xl p-3 border ${
                          step.done
                            ? 'bg-white/85 border-emerald-200 text-emerald-900'
                            : 'bg-white border-rose-200 text-rose-900'
                        }`}
                      >
                        <div className="font-semibold flex items-center gap-1.5">
                          {step.done ? (
                            <CheckCircle2
                              size={15}
                              className="text-emerald-600 shrink-0"
                            />
                          ) : (
                            <AlertCircle
                              size={15}
                              className="text-rose-600 shrink-0"
                            />
                          )}
                          <span>{step.label}</span>
                        </div>
                        {!step.done && step.errorFeedback && (
                          <p className="mt-1 text-xs text-slate-700 pl-5 leading-relaxed">
                            {step.errorFeedback}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {validationResult.passed && nextActionSlot && (
                <div className="pt-1">{nextActionSlot}</div>
              )}

              {onViewResults && (
                <button
                  type="button"
                  onClick={onViewResults}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-blue-300 bg-white text-blue-800 text-xs sm:text-sm font-bold hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  <span>
                    Xem Kết quả của em
                    {typeof sessionRunsCount === 'number'
                      ? ` (${sessionRunsCount} lượt)`
                      : ''}
                  </span>
                </button>
              )}
            </div>
          )}

          {/* 6. Gợi ý của Robot Bít Bốp (3 mức) */}
          <div className="bg-violet-50 border border-violet-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-3">
              <RobotMascot mood={robotMood} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-extrabold text-violet-950">
                  Gợi ý của Robot Bít Bốp
                </div>
                <p className="text-xs text-violet-800 mt-0.5">
                  Chọn mức hỗ trợ phù hợp nếu em cần Bít Bốp giúp nhé.
                </p>
              </div>
            </div>

            {onSelectHintLevel ? (
              <>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectHintLevel(1)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-between transition-colors cursor-pointer min-h-[42px] ${
                      activeHintLevel === 1
                        ? 'bg-violet-600 border-violet-600 text-white'
                        : 'bg-white border-violet-200 text-violet-900 hover:bg-violet-100/70'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageSquareText size={15} />
                      <span>Mức 1: Nhắc lại yêu cầu</span>
                    </span>
                    {openedHintLevels.includes(1) && (
                      <span className="text-[11px] opacity-85">Đã mở</span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectHintLevel(2)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-between transition-colors cursor-pointer min-h-[42px] ${
                      activeHintLevel === 2
                        ? 'bg-violet-600 border-violet-600 text-white'
                        : 'bg-white border-violet-200 text-violet-900 hover:bg-violet-100/70'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <MousePointerClick size={15} />
                      <span>Mức 2: Gợi ý thao tác</span>
                    </span>
                    {openedHintLevels.includes(2) && (
                      <span className="text-[11px] opacity-85">Đã mở</span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleLevel3Click}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-between transition-colors cursor-pointer min-h-[42px] ${
                      activeHintLevel === 3
                        ? 'bg-violet-600 border-violet-600 text-white'
                        : 'bg-white border-violet-200 text-violet-900 hover:bg-violet-100/70'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <ListOrdered size={15} />
                      <span>Mức 3: Hướng dẫn từng bước</span>
                    </span>
                    {openedHintLevels.includes(3) && (
                      <span className="text-[11px] opacity-85">Đã mở</span>
                    )}
                  </button>
                </div>

                {pendingLevel3SelfThink && !openedHintLevels.includes(3) && (
                  <div className="bg-amber-50 border border-amber-300 rounded-xl p-3.5 space-y-2.5 text-xs text-slate-800">
                    <div className="font-bold text-amber-900">
                      Bít Bốp khuyến khích em tự kiểm tra trước nhé!
                    </div>
                    <p className="leading-relaxed">
                      Em đã thử đọc lại yêu cầu (Mức 1) hoặc xem gợi ý thao tác (Mức 2) để tự sửa lỗi chưa? Tự nghĩ ra cách làm giúp em nhớ bài lâu hơn đấy.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPendingLevel3SelfThink(false);
                          onSelectHintLevel(1);
                        }}
                        className="px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-slate-800 font-bold hover:bg-amber-100 cursor-pointer"
                      >
                        Thử xem Mức 1 trước
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPendingLevel3SelfThink(false);
                          onSelectHintLevel(3);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-violet-600 text-white font-bold hover:bg-violet-700 cursor-pointer"
                      >
                        Em đã tự thử, mở hướng dẫn từng bước
                      </button>
                    </div>
                  </div>
                )}

                {activeHintLevel === 1 && hintLevels && (
                  <div className="bg-white border border-violet-200 rounded-xl p-3 text-xs sm:text-sm text-slate-800 space-y-1">
                    <div className="font-bold text-violet-800">
                      Mức 1 — Nhắc lại yêu cầu:
                    </div>
                    <p className="leading-relaxed">{hintLevels.level1}</p>
                  </div>
                )}

                {activeHintLevel === 2 && hintLevels && (
                  <div className="bg-white border border-violet-200 rounded-xl p-3 text-xs sm:text-sm text-slate-800 space-y-1">
                    <div className="font-bold text-violet-800">
                      Mức 2 — Gợi ý thao tác:
                    </div>
                    <p className="leading-relaxed">{hintLevels.level2}</p>
                  </div>
                )}

                {activeHintLevel === 3 && (
                  <div className="space-y-2">
                    {hintLevels && (
                      <div className="text-xs font-bold text-violet-900 px-1">
                        {hintLevels.level3}
                      </div>
                    )}
                    {level3Steps.map((stepText, idx) => (
                      <div
                        key={idx}
                        className="bg-white border border-violet-200 rounded-xl p-3 text-xs sm:text-sm text-slate-800 flex items-start gap-2"
                      >
                        <Lightbulb
                          size={16}
                          className="text-amber-500 shrink-0 mt-0.5"
                        />
                        <span className="leading-relaxed">{stepText}</span>
                      </div>
                    ))}
                    {onRevealMoreLevel3Steps &&
                      level3Steps.length < level3TotalSteps && (
                        <button
                          type="button"
                          onClick={onRevealMoreLevel3Steps}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-violet-600 text-white text-xs sm:text-sm font-bold hover:bg-violet-700 cursor-pointer"
                        >
                          <HelpCircle size={15} />
                          <span>
                            Xem thêm bước tiếp theo ({level3Steps.length}/
                            {level3TotalSteps})
                          </span>
                        </button>
                      )}
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white border border-violet-200 rounded-xl p-3 text-xs text-slate-700 leading-relaxed">
                Khi bài học được giáo viên bổ sung nội dung, Robot Bít Bốp sẽ bật 3 mức gợi ý (Nhắc lại yêu cầu · Gợi ý thao tác · Hướng dẫn từng bước) tại đây.
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
