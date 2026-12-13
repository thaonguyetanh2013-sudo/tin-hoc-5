import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  HelpCircle,
  LogOut,
  Send,
  Target,
  TrendingUp,
} from 'lucide-react';
import { CURRICULUM_ITEMS } from '../data/curriculum16';
import { LESSON_1_FINAL_QUIZ, LESSON_1_SELF_CHECK_SKILLS } from '../data/lesson1';
import { LESSON_2_FINAL_QUIZ, LESSON_2_SELF_CHECK_SKILLS } from '../data/lesson2';
import { LESSON_3_FINAL_QUIZ, LESSON_3_SELF_CHECK_SKILLS } from '../data/lesson3';
import { QUIZ_QUESTIONS, SELF_CHECK_SKILLS } from '../data/lesson4';
import { LESSON_5_FINAL_QUIZ, LESSON_5_SELF_CHECK_SKILLS } from '../data/lesson5';
import { LESSON_6_FINAL_QUIZ, LESSON_6_SELF_CHECK_SKILLS } from '../data/lesson6';
import { LESSON_7_FINAL_QUIZ, LESSON_7_SELF_CHECK_SKILLS } from '../data/lesson7';
import {
  LESSON_8A_FINAL_QUIZ,
  LESSON_8A_SELF_CHECK_SKILLS,
} from '../data/lesson8a';
import {
  LESSON_9A_FINAL_QUIZ,
  LESSON_9A_SELF_CHECK_SKILLS,
} from '../data/lesson9a';
import {
  LESSON_10_FINAL_QUIZ,
  LESSON_10_SELF_CHECK_SKILLS,
} from '../data/lesson10';
import {
  LESSON_11_FINAL_QUIZ,
  LESSON_11_SELF_CHECK_SKILLS,
} from '../data/lesson11';
import {
  LESSON_12_FINAL_QUIZ,
  LESSON_12_SELF_CHECK_SKILLS,
} from '../data/lesson12';
import {
  LESSON_13_FINAL_QUIZ,
  LESSON_13_SELF_CHECK_SKILLS,
} from '../data/lesson13';
import {
  LESSON_14_FINAL_QUIZ,
  LESSON_14_SELF_CHECK_SKILLS,
} from '../data/lesson14';
import {
  LESSON_15_FINAL_QUIZ,
  LESSON_15_SELF_CHECK_SKILLS,
} from '../data/lesson15';
import {
  LESSON_16_FINAL_QUIZ,
  LESSON_16_SELF_CHECK_SKILLS,
} from '../data/lesson16';
import {
  REVIEW_HK1_FINAL_QUIZ,
  REVIEW_HK1_SELF_CHECK_SKILLS,
} from '../data/reviewHk1';
import {
  REVIEW_HK2_FINAL_QUIZ,
  REVIEW_HK2_SELF_CHECK_SKILLS,
} from '../data/reviewHk2';
import { getLessonFullLabel, getLessonShortLabel } from '../data/lessonRegistry';
import {
  DataEnvironment,
  PracticeAttemptRecord,
  SelfAssessmentState,
  SimulatedStudent,
  TaskProgress,
} from '../types/curriculum';
import { buildStudentPedagogicalSummary } from '../utils/pedagogicalFeedback';
import {
  formatPercentagePointsDelta,
  getRecordCriteriaVersion,
  getRecordTurnCorrect,
  getRecordTurnErrors,
  getStudentProgressProfile,
} from '../utils/progressTracking';
import {
  computeCompletionStats,
  computeSelfQuizScore,
  formatDateTimeVN,
  formatDuration,
} from '../utils/storage';
import {
  exportStudentResultsToCsv,
  exportStudentResultsToJson,
} from '../utils/studentResultTransfer';
import { RobotMascot } from './RobotMascot';
import { SelfCorrectionTable } from './SelfCorrectionTable';
import { TaskProgressLineChart } from './TaskProgressLineChart';

const EMPTY_SELF_ASSESSMENT: SelfAssessmentState = {
  skills: {},
  quizAnswers: {},
  reflectionNote: '',
  updatedAt: null,
};

const SELF_CHECK_SKILLS_BY_LESSON: Record<string, { id: string }[]> = {
  'bai-1': LESSON_1_SELF_CHECK_SKILLS,
  'bai-2': LESSON_2_SELF_CHECK_SKILLS,
  'bai-3': LESSON_3_SELF_CHECK_SKILLS,
  'bai-4': SELF_CHECK_SKILLS,
  'bai-5': LESSON_5_SELF_CHECK_SKILLS,
  'bai-6': LESSON_6_SELF_CHECK_SKILLS,
  'bai-7': LESSON_7_SELF_CHECK_SKILLS,
  'bai-8a': LESSON_8A_SELF_CHECK_SKILLS,
  'bai-9a': LESSON_9A_SELF_CHECK_SKILLS,
  'bai-10': LESSON_10_SELF_CHECK_SKILLS,
  'bai-11': LESSON_11_SELF_CHECK_SKILLS,
  'bai-12': LESSON_12_SELF_CHECK_SKILLS,
  'bai-13': LESSON_13_SELF_CHECK_SKILLS,
  'bai-14': LESSON_14_SELF_CHECK_SKILLS,
  'bai-15': LESSON_15_SELF_CHECK_SKILLS,
  'bai-16': LESSON_16_SELF_CHECK_SKILLS,
  'on-tap-hk1': REVIEW_HK1_SELF_CHECK_SKILLS,
  'on-tap-hk2': REVIEW_HK2_SELF_CHECK_SKILLS,
};

const FINAL_QUIZ_BY_LESSON: Record<
  string,
  { id: string; correctIndex: number }[]
> = {
  'bai-1': LESSON_1_FINAL_QUIZ,
  'bai-2': LESSON_2_FINAL_QUIZ,
  'bai-3': LESSON_3_FINAL_QUIZ,
  'bai-4': QUIZ_QUESTIONS,
  'bai-5': LESSON_5_FINAL_QUIZ,
  'bai-6': LESSON_6_FINAL_QUIZ,
  'bai-7': LESSON_7_FINAL_QUIZ,
  'bai-8a': LESSON_8A_FINAL_QUIZ,
  'bai-9a': LESSON_9A_FINAL_QUIZ,
  'bai-10': LESSON_10_FINAL_QUIZ,
  'bai-11': LESSON_11_FINAL_QUIZ,
  'bai-12': LESSON_12_FINAL_QUIZ,
  'bai-13': LESSON_13_FINAL_QUIZ,
  'bai-14': LESSON_14_FINAL_QUIZ,
  'bai-15': LESSON_15_FINAL_QUIZ,
  'bai-16': LESSON_16_FINAL_QUIZ,
  'on-tap-hk1': REVIEW_HK1_FINAL_QUIZ,
  'on-tap-hk2': REVIEW_HK2_FINAL_QUIZ,
};

interface ProgressProfileViewProps {
  initialLessonId?: string;
  activeStudent: SimulatedStudent;
  activeClassName?: string;
  sessionId?: string;
  recordingEnvironment?: DataEnvironment;
  sessionRecords: PracticeAttemptRecord[];
  taskProgress: Record<string, TaskProgress>;
  selfAssessment: SelfAssessmentState;
  lesson1TaskProgress?: Record<string, TaskProgress>;
  lesson1SelfAssessment?: SelfAssessmentState;
  lesson2TaskProgress?: Record<string, TaskProgress>;
  lesson2SelfAssessment?: SelfAssessmentState;
  taskProgressByLesson?: Record<string, Record<string, TaskProgress>>;
  selfAssessmentByLesson?: Record<string, SelfAssessmentState>;
  hasExportedResults?: boolean;
  onResultsExported?: () => void;
  onBackHome?: () => void;
  onEndSession: () => void;
  onGoToTask: (taskId: string, lessonId?: string) => void;
  onGoToSelfAssessment: (lessonId?: string) => void;
}

export const ProgressProfileView: React.FC<ProgressProfileViewProps> = ({
  initialLessonId,
  activeStudent,
  activeClassName = activeStudent.classId,
  sessionId,
  recordingEnvironment = 'sample-test',
  sessionRecords,
  taskProgress,
  selfAssessment,
  lesson1TaskProgress = {},
  lesson1SelfAssessment = EMPTY_SELF_ASSESSMENT,
  lesson2TaskProgress = {},
  lesson2SelfAssessment = EMPTY_SELF_ASSESSMENT,
  taskProgressByLesson = {},
  selfAssessmentByLesson = {},
  hasExportedResults = false,
  onResultsExported,
  onBackHome,
  onEndSession,
  onGoToTask,
  onGoToSelfAssessment,
}) => {
  const [selectedLessonId, setSelectedLessonId] = useState<string>(() => {
    if (
      initialLessonId &&
      CURRICULUM_ITEMS.some((item) => item.id === initialLessonId)
    ) {
      return initialLessonId;
    }
    const latest = sessionRecords[sessionRecords.length - 1];
    if (
      latest?.lessonId &&
      CURRICULUM_ITEMS.some((item) => item.id === latest.lessonId)
    ) {
      return latest.lessonId;
    }
    return 'bai-4';
  });
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const isPilotMode = recordingEnvironment === 'classroom-pilot';

  useEffect(() => {
    if (
      initialLessonId &&
      CURRICULUM_ITEMS.some((item) => item.id === initialLessonId)
    ) {
      setSelectedLessonId(initialLessonId);
    }
  }, [initialLessonId]);

  const activeLessonShortLabel = getLessonShortLabel(selectedLessonId);
  const activeLessonTitle = getLessonFullLabel(selectedLessonId);

  const quickLessonItems = useMemo(() => {
    const lessonIdsWithRecords = new Set(sessionRecords.map((r) => r.lessonId));
    return CURRICULUM_ITEMS.filter(
      (item) =>
        item.hasSampleContent ||
        lessonIdsWithRecords.has(item.id) ||
        item.id === selectedLessonId
    );
  }, [sessionRecords, selectedLessonId]);

  const activeTaskProgress: Record<string, TaskProgress> =
    taskProgressByLesson[selectedLessonId] ||
    (selectedLessonId === 'bai-1'
      ? lesson1TaskProgress
      : selectedLessonId === 'bai-2'
      ? lesson2TaskProgress
      : selectedLessonId === 'bai-4'
      ? taskProgress
      : {});

  const activeSelfAssessment: SelfAssessmentState =
    selfAssessmentByLesson[selectedLessonId] ||
    (selectedLessonId === 'bai-1'
      ? lesson1SelfAssessment
      : selectedLessonId === 'bai-2'
      ? lesson2SelfAssessment
      : selectedLessonId === 'bai-4'
      ? selfAssessment
      : EMPTY_SELF_ASSESSMENT);

  const activeSelfSkills = SELF_CHECK_SKILLS_BY_LESSON[selectedLessonId] || [];
  const activeQuizQuestions = FINAL_QUIZ_BY_LESSON[selectedLessonId] || [];

  const stats = computeCompletionStats(activeTaskProgress);
  const profile = useMemo(
    () =>
      getStudentProgressProfile(
        activeStudent.id,
        sessionRecords,
        selectedLessonId
      ),
    [activeStudent.id, sessionRecords, selectedLessonId]
  );
  const pedagogicalSummary = useMemo(
    () => buildStudentPedagogicalSummary(profile, activeLessonTitle),
    [profile, activeLessonTitle]
  );

  const totalSkillsCount =
    profile.achievedSkills.length + profile.skillsToPractice.length;

  const correctIndices = useMemo(() => {
    const map: Record<string, number> = {};
    activeQuizQuestions.forEach((q) => {
      map[q.id] = q.correctIndex;
    });
    return map;
  }, [activeQuizQuestions]);

  const quizScore = computeSelfQuizScore(activeSelfAssessment, correctIndices);
  const skillsMasteredSelf = activeSelfSkills.filter(
    (s) => activeSelfAssessment.skills[s.id] === 'mastered'
  ).length;

  return (
    <div className="space-y-6">
      {/* Banner thông tin Kết quả của em */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 cursor-pointer min-h-[44px]"
            >
              <ArrowLeft size={17} />
              <span>Quay về trang chủ</span>
            </button>
          )}
          <span
            className={`text-xs font-bold ${
              isPilotMode ? 'text-emerald-800' : 'text-amber-800'
            }`}
          >
            Phiên thực hành hiện tại{sessionId ? ` (${sessionId})` : ''} ·{' '}
            {isPilotMode
              ? 'Dữ liệu áp dụng thực tế'
              : 'Dữ liệu kiểm thử'}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <RobotMascot
              mood={
                profile.totalTasksCount > 0 &&
                profile.completedTasksCount === profile.totalTasksCount
                  ? 'celebrate'
                  : profile.changeTone === 'positive'
                  ? 'happy'
                  : 'guide'
              }
              size="md"
            />
            <div>
              <div className="text-xs sm:text-sm font-bold text-blue-700">
                Mã học sinh ẩn danh: {activeStudent.id} · Lớp {activeClassName}
                {sessionId ? ` · Mã phiên ${sessionId}` : ''}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                Kết quả của em — {activeLessonTitle}
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Xem số nhiệm vụ hoàn thành, mức tiến bộ cùng nhiệm vụ và tiêu
                chí, khả năng tự sửa lỗi, kỹ năng đã đạt và tải tệp kết quả gửi
                cô giáo.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onEndSession}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-bold hover:bg-rose-700 cursor-pointer min-h-[44px]"
            >
              <LogOut size={16} />
              <span>Kết thúc phiên</span>
            </button>
          </div>
        </div>

        {/* Bộ chọn bài học động cho toàn bộ 16 bài + 2 ôn tập */}
        <div className="space-y-2.5 pt-3 border-t border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-600">
              Chọn bài học xem kết quả (tách riêng theo từng bài):
            </span>
            <select
              aria-label="Chọn bất kỳ bài học nào trong chương trình Tin học 5"
              value={selectedLessonId}
              onChange={(e) => setSelectedLessonId(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-800 cursor-pointer"
            >
              {CURRICULUM_ITEMS.map((item) => {
                const countForItem = sessionRecords.filter(
                  (r) => r.lessonId === item.id
                ).length;
                return (
                  <option key={item.id} value={item.id}>
                    {item.numberLabel} – {item.title} ({countForItem} lượt)
                  </option>
                );
              })}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {quickLessonItems.map((item) => {
              const countForLesson = sessionRecords.filter(
                (r) => r.lessonId === item.id
              ).length;
              const active = selectedLessonId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedLessonId(item.id)}
                  className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item.numberLabel} ({countForLesson} lượt)
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Khối đơn giản hóa xuất kết quả: Nút lớn "Nộp kết quả cho cô giáo" + nhắc trước khi kết thúc phiên */}
      <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-5 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              Lưu và gửi kết quả thực hành phiên này ({sessionRecords.length}{' '}
              lượt toàn phiên)
            </h2>
            <p className="text-xs sm:text-sm text-slate-700">
              Bấm nút <strong>"Nộp kết quả cho cô giáo"</strong> để tạo tệp JSON chứa toàn bộ kết quả phiên hiện tại (chỉ lưu mã học sinh ẩn danh, không đưa họ tên thật vào tệp). Ứng dụng dùng <code>localStorage</code> và <strong>chưa tự đồng bộ qua mạng</strong> — em hãy gửi tệp đã tải cho cô giáo theo hướng dẫn.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              disabled={sessionRecords.length === 0}
              onClick={() => {
                let downloadedName = '';
                const ok = exportStudentResultsToJson(
                  activeStudent,
                  activeClassName,
                  sessionRecords,
                  sessionId,
                  'all',
                  (name) => {
                    downloadedName = name;
                  }
                );
                if (ok) {
                  onResultsExported?.();
                  setExportNotice(
                    `Đã tạo tệp kết quả "${downloadedName}" (${sessionRecords.length} lượt trong phiên). Em hãy gửi tệp cho cô giáo theo hướng dẫn. (Lưu ý: Tệp mới được tải xuống máy tính này, chưa tự gửi lên máy cô giáo.)`
                  );
                } else {
                  setExportNotice('Chưa có lượt thực hành nào để tạo tệp kết quả.');
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 text-white text-sm sm:text-base font-extrabold hover:bg-blue-700 shadow-xs disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer min-h-[52px]"
            >
              <Send size={18} />
              <span>Nộp kết quả cho cô giáo</span>
            </button>

            <button
              type="button"
              disabled={sessionRecords.length === 0}
              onClick={() => {
                let downloadedName = '';
                const ok = exportStudentResultsToCsv(
                  activeStudent,
                  sessionRecords,
                  sessionId,
                  'all',
                  (name) => {
                    downloadedName = name;
                  }
                );
                if (ok) {
                  onResultsExported?.();
                  setExportNotice(
                    `Đã tạo tệp kết quả CSV "${downloadedName}". Em hãy gửi tệp cho cô giáo theo hướng dẫn.`
                  );
                } else {
                  setExportNotice('Chưa có lượt thực hành nào để xuất CSV.');
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer min-h-[52px]"
            >
              <FileSpreadsheet size={16} />
              <span>Tải tệp CSV kiểm tra Excel</span>
            </button>
          </div>
        </div>

        {sessionRecords.length > 0 && !hasExportedResults && !exportNotice && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-amber-950 font-semibold flex items-center gap-2">
            <Download size={16} className="text-amber-700 shrink-0" />
            <span>
              Nhắc em: Trước khi bấm <strong>"Kết thúc phiên"</strong>, hãy bấm{' '}
              <strong>"Nộp kết quả cho cô giáo"</strong> để lưu tệp kết quả về máy nhé!
            </span>
          </div>
        )}

        {exportNotice && (
          <div className="bg-white border border-blue-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-blue-950 font-semibold">
            {exportNotice}
          </div>
        )}
      </div>

      {/* Thông báo minh bạch về quyền riêng tư trên máy dùng chung */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
        <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
          <strong>Riêng tư trên máy dùng chung (Bản thử nghiệm cục bộ):</strong>{' '}
          Màn hình Học sinh chỉ hiển thị kết quả của{' '}
          <strong>phiên thực hành hiện tại</strong>, không dùng mã học sinh để
          mở xem kết quả phiên cũ hay dữ liệu của bạn khác. Toàn bộ lịch sử
          lưu trên trình duyệt chỉ phục vụ cô giáo theo dõi và chưa có xác thực
          máy chủ bảo mật.
        </p>
      </div>

      {/* KHỐI ĐÁNH GIÁ KHOA HỌC: PHÂN BIỆT TỶ LỆ HOÀN THÀNH BÀI HỌC VS MỨC ĐỘ TIẾN BỘ CÙNG NHIỆM VỤ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Số nhiệm vụ đã hoàn thành & Tỷ lệ hoàn thành nhiệm vụ */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
          <div className="text-xs font-bold text-slate-500">
            1. Hoàn thành nhiệm vụ ({activeLessonShortLabel})
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-2xl font-extrabold text-blue-700 tabular-nums">
              {profile.completedTasksCount}/{profile.totalTasksCount} nhiệm vụ
            </div>
            <span className="text-sm font-extrabold text-slate-800 tabular-nums">
              Tỷ lệ: {profile.lessonCompletionPercent}%
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Cho biết số nhiệm vụ và tỷ lệ hoàn thành nhiệm vụ trong{' '}
            <strong>{activeLessonShortLabel}</strong> (tách biệt với mức tiến bộ
            khi làm lại cùng nhiệm vụ).
          </p>
          {profile.latestRecord && (
            <div className="text-[11px] text-slate-600 pt-1 border-t border-slate-100">
              Lượt gần nhất: <strong>{profile.latestRecord.taskId}</strong> ·{' '}
              {profile.latestRecord.result} ({profile.latestRecord.completionStatus})
            </div>
          )}
        </div>

        {/* 2. Mức độ tiến bộ cùng nhiệm vụ & tiêu chí (điểm phần trăm) */}
        <div
          className={`rounded-2xl border p-5 space-y-2 ${
            profile.changeTone === 'positive'
              ? 'bg-emerald-50/70 border-emerald-200'
              : profile.changeTone === 'steady'
              ? 'bg-blue-50/70 border-blue-200'
              : profile.changeTone === 'needs-work'
              ? 'bg-amber-50/70 border-amber-200'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
            <TrendingUp size={14} className="text-emerald-700" />
            <span>2. Mức tiến bộ ({activeLessonShortLabel})</span>
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums">
            {profile.progressHeadline}
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            {profile.changeSummary}
          </p>
        </div>

        {/* 3. Số lượt thực hành, Gợi ý & Thời gian thực hành */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
          <div className="text-xs font-bold text-slate-500">
            3. Số lượt, Gợi ý & Thời gian ({activeLessonShortLabel})
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {profile.totalRuns} lượt
            </div>
            <div className="text-sm font-bold text-slate-800 font-mono tabular-nums flex items-center gap-1">
              <Clock size={14} className="text-blue-600" />
              <span>
                {formatDuration(
                  Math.max(profile.totalPracticeSeconds, stats.totalSeconds)
                )}
              </span>
            </div>
          </div>
          <div className="text-xs text-slate-700 space-y-1 tabular-nums">
            <div>
              Số lần dùng gợi ý:{' '}
              <strong className="text-violet-700">
                {profile.totalHintsUsed}
              </strong>{' '}
              · Thao tác đúng:{' '}
              <strong className="text-emerald-700">
                {profile.totalCorrectActions}
              </strong>{' '}
              · Lỗi:{' '}
              <strong className="text-rose-700">
                {profile.totalWrongActions}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Nhận xét sư phạm tích cực của Robot Bít Bốp */}
      <div className="bg-violet-50/70 border border-violet-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-start gap-4">
        <RobotMascot mood={pedagogicalSummary.mood} size="sm" />
        <div className="space-y-1.5 flex-1">
          <h2 className="text-base font-extrabold text-violet-950">
            {pedagogicalSummary.headline}
          </h2>
          {pedagogicalSummary.messages.map((msg, i) => (
            <p key={i} className="text-sm text-slate-800 leading-relaxed">
              {msg}
            </p>
          ))}
          {pedagogicalSummary.focusedSkillTip && (
            <div className="mt-2 bg-white border border-violet-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800">
              <strong className="text-violet-800">Kỹ năng nên luyện thêm:</strong>{' '}
              {pedagogicalSummary.focusedSkillTip}
            </div>
          )}
        </div>
      </div>

      {/* Biểu đồ đường tiến bộ theo từng lượt của cùng một nhiệm vụ */}
      <TaskProgressLineChart
        records={profile.recordsAsc}
        lessonId={selectedLessonId}
        title={`Biểu đồ tiến bộ của em theo từng nhiệm vụ (${activeLessonShortLabel})`}
        subtitle="Chọn Nhiệm vụ 1, 2 hoặc 3 để xem kết quả, số lần thử, số lỗi và số gợi ý qua từng lượt của riêng nhiệm vụ đó."
      />

      {/* BẢNG THEO DÕI KHẢ NĂNG TỰ SỬA LỖI */}
      <SelfCorrectionTable
        entries={profile.selfCorrections}
        summary={profile.selfCorrectionSummary}
        title={`Bảng theo dõi khả năng tự sửa lỗi của em (${activeLessonShortLabel})`}
        subtitle="Ghi nhận các nhiệm vụ Chưa hoàn thành ở lần kiểm tra trước và kết quả sau khi em thực hiện lại trên cùng tiêu chí."
      />

      {/* KỸ NĂNG ĐÃ ĐẠT & KỸ NĂNG CẦN LUYỆN THÊM */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Kỹ năng đã đạt */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-600" />
              <span>
                Những kỹ năng đã đạt ({profile.achievedSkills.length}/
                {totalSkillsCount})
              </span>
            </h2>
            <span className="text-xs text-slate-500">Từ thực hành thật</span>
          </div>

          {totalSkillsCount === 0 ? (
            <div className="border border-dashed border-slate-200 rounded-xl p-4 text-sm text-slate-500">
              {activeLessonTitle} hiện đang ở trạng thái khung chờ giáo viên bổ
              sung chi tiết tiêu chí kỹ năng.
            </div>
          ) : profile.achievedSkills.length === 0 ? (
            <div className="border border-dashed border-slate-200 rounded-xl p-4 text-sm text-slate-500">
              Chưa có kỹ năng nào được xác nhận qua thực hành. Khi em thực hiện
              đúng các bước trong {activeLessonTitle} và bấm "Kiểm tra kết quả",
              kỹ năng đạt sẽ hiện tại đây.
            </div>
          ) : (
            <ul className="space-y-2.5">
              {profile.achievedSkills.map((sk) => (
                <li
                  key={sk.key}
                  className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-bold text-emerald-950">
                      {sk.label}
                    </div>
                    <div className="text-xs text-emerald-800 mt-0.5">
                      {sk.description}
                    </div>
                  </div>
                  <div className="text-right shrink-0 text-[11px] text-emerald-800 tabular-nums">
                    <div className="font-bold">Đạt {sk.passedCount} lần</div>
                    <div>{formatDateTimeVN(sk.lastAchievedAt)}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Kỹ năng cần luyện thêm */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Target size={18} className="text-amber-600" />
              <span>
                Những kỹ năng cần luyện thêm ({profile.skillsToPractice.length}/
                {totalSkillsCount})
              </span>
            </h2>
            <span className="text-xs text-slate-500">Gợi ý trọng tâm</span>
          </div>

          {totalSkillsCount === 0 ? (
            <div className="border border-dashed border-slate-200 rounded-xl p-4 text-sm text-slate-500">
              Chưa có danh mục kỹ năng chi tiết cho {activeLessonShortLabel}.
            </div>
          ) : profile.skillsToPractice.length === 0 ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-900 font-medium">
              Tuyệt vời! Em đã đạt cả {totalSkillsCount}/{totalSkillsCount} kỹ
              năng cốt lõi của {activeLessonTitle}.
            </div>
          ) : (
            <ul className="space-y-2.5">
              {profile.skillsToPractice.map((sk) => (
                <li
                  key={sk.key}
                  className={`rounded-xl border p-3 flex items-start justify-between gap-3 ${
                    sk.status === 'needs-improvement'
                      ? 'bg-rose-50/70 border-rose-200'
                      : 'bg-amber-50/60 border-amber-200'
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {sk.label}
                    </div>
                    <div className="text-xs text-slate-700 mt-0.5">
                      {sk.reason}
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-bold shrink-0 px-2 py-0.5 rounded-md ${
                      sk.status === 'needs-improvement'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {sk.status === 'needs-improvement'
                      ? 'Cần sửa lại'
                      : 'Chưa thử'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Chi tiết tiến bộ cùng nhiệm vụ cho bài học đang chọn */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              So sánh Lần đầu – Lần gần nhất trong từng nhiệm vụ (
              {activeLessonShortLabel})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Chỉ so sánh khi cùng học sinh, cùng bài học, cùng nhiệm vụ và
              cùng phiên bản tiêu chí có từ 2 lần thực hành trở lên; biểu thị
              bằng điểm phần trăm.
            </p>
          </div>
          <span className="text-xs font-bold text-slate-700 tabular-nums">
            Hoàn thành bài học: {profile.completedTasksCount}/
            {profile.totalTasksCount} nhiệm vụ ({profile.lessonCompletionPercent}
            %)
          </span>
        </div>

        <div className="divide-y divide-slate-200">
          {profile.perTask.map((item) => {
            const p = activeTaskProgress[item.taskId];
            return (
              <div
                key={item.taskId}
                className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="text-violet-700">
                      {item.difficultyLabel}
                    </span>
                    {item.criteriaVersion && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-500">
                          Tiêu chí: {item.criteriaVersion}
                        </span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    {item.completedEver ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 size={14} />
                        <span>Đã hoàn thành</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Target size={14} />
                        <span>Chưa hoàn thành</span>
                      </span>
                    )}
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        item.statusLabel === 'Có tiến bộ'
                          ? 'text-emerald-700 font-bold'
                          : item.statusLabel === 'Cần luyện thêm'
                          ? 'text-amber-700 font-bold'
                          : 'text-slate-600'
                      }
                    >
                      {item.statusLabel}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.taskTitle}
                  </h3>
                  <div className="text-xs text-slate-600 tabular-nums">
                    {item.runCount === 0
                      ? 'Chưa thực hiện — Chưa có lượt kiểm tra nào được lưu.'
                      : item.comparableRunCount <= 1
                      ? `Kết quả lần đầu / gần nhất: ${item.firstPercent}% (${item.firstRun?.result}) — Chưa đủ dữ liệu so sánh (cần ≥ 2 lượt cùng tiêu chí).`
                      : `Số lượt so sánh cùng tiêu chí: ${item.comparableRunCount} · Kết quả lần đầu: ${item.firstPercent}% (${item.firstRun?.result}) → Lần gần nhất: ${item.latestPercent}% (${item.latestRun?.result}) · Thay đổi: ${formatPercentagePointsDelta(
                          item.deltaPercentagePoints
                        )}`}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5 shrink-0">
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Số lượt</div>
                    <div className="text-sm font-bold text-slate-900 tabular-nums">
                      {Math.max(
                        p?.attempts || 0,
                        item.runCount,
                        item.latestRun?.attempts || 0
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Lỗi (tổng lượt)</div>
                    <div className="text-sm font-bold text-rose-700 tabular-nums">
                      {item.totalErrors}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500 flex items-center gap-1 justify-end">
                      <HelpCircle size={12} />
                      <span>Gợi ý</span>
                    </div>
                    <div className="text-sm font-bold text-violet-700 tabular-nums">
                      {item.totalTurnHints}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500 flex items-center gap-1 justify-end">
                      <Clock size={12} />
                      <span>Thời gian</span>
                    </div>
                    <div className="text-sm font-bold text-slate-900 font-mono tabular-nums">
                      {formatDuration(
                        Math.max(p?.elapsedSeconds || 0, item.totalPracticeSeconds)
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onGoToTask(item.taskId, selectedLessonId)}
                    className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold hover:bg-blue-100 transition-colors cursor-pointer"
                  >
                    {item.completedEver ? 'Thực hành lại' : 'Làm nhiệm vụ'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tổng hợp Tự đánh giá */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Award size={22} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Kết quả Tự đánh giá & Trắc nghiệm nhanh — {activeLessonShortLabel}{' '}
              ({profile.completedTasksCount}/{profile.totalTasksCount} nhiệm vụ
              hoàn thành)
            </h2>
            {activeSelfSkills.length === 0 &&
            activeQuizQuestions.length === 0 ? (
              <p className="text-sm text-slate-600 mt-0.5">
                {activeLessonShortLabel} hiện đang chờ giáo viên duyệt bổ sung
                bảng tự đánh giá và bộ câu hỏi củng cố.
              </p>
            ) : (
              <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
                Tự tin làm tốt:{' '}
                <strong>
                  {skillsMasteredSelf}/{activeSelfSkills.length}
                </strong>{' '}
                kỹ năng · Trắc nghiệm nhanh:{' '}
                <strong>
                  {quizScore.correct}/{quizScore.total}
                </strong>{' '}
                câu đúng (đã trả lời {quizScore.answered}/{quizScore.total}).
              </p>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onGoToSelfAssessment(selectedLessonId)}
          className="px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition-colors shrink-0 cursor-pointer"
        >
          Cập nhật Tự đánh giá
        </button>
      </div>

      {/* Lịch sử chi tiết các lần thực hành (không ghi đè) */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            Lịch sử các lần thực hành {activeLessonShortLabel} của{' '}
            {activeStudent.id} ({profile.recordsDesc.length} bản ghi)
          </h2>
          <span className="text-xs text-slate-500">
            Mỗi lần kiểm tra là 1 bản ghi riêng, không ghi đè
          </span>
        </div>
        {profile.recordsDesc.length === 0 ? (
          <div className="p-6 text-center text-sm text-slate-500">
            Chưa có lượt kiểm tra nào được lưu cho {activeLessonShortLabel}{' '}
            trong phiên này.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                  <th className="py-2.5 px-4">Mã bản ghi / Thời điểm</th>
                  <th className="py-2.5 px-4">Mã bài / Nhiệm vụ</th>
                  <th className="py-2.5 px-4 text-right">Thời lượng</th>
                  <th className="py-2.5 px-4 text-right">Lần thử</th>
                  <th className="py-2.5 px-4 text-right">Đúng / Sai</th>
                  <th className="py-2.5 px-4 text-right">Gợi ý</th>
                  <th className="py-2.5 px-4">Kết quả</th>
                  <th className="py-2.5 px-4">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {profile.recordsDesc.map((rec) => {
                  const correctCount = getRecordTurnCorrect(rec);
                  const wrongCount = getRecordTurnErrors(rec);
                  return (
                    <tr key={rec.recordId} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 text-xs text-slate-600 font-mono tabular-nums">
                        <div className="font-bold text-slate-700">
                          {rec.recordId}
                        </div>
                        <div>
                          BĐ: {formatDateTimeVN(rec.startedAt || rec.recordedAt)}
                        </div>
                        <div>
                          KT: {formatDateTimeVN(rec.endedAt || rec.recordedAt)}
                        </div>
                      </td>
                      <td className="py-2.5 px-4 font-mono text-xs text-slate-700">
                        <div>
                          {rec.lessonId} / {rec.taskId}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {rec.studentId} · {rec.classId} · Tiêu chí:{' '}
                          {getRecordCriteriaVersion(rec)}
                          {rec.sessionId || sessionId
                            ? ` · ${rec.sessionId || sessionId}`
                            : ''}
                        </div>
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums">
                        {formatDuration(rec.durationSeconds)}
                      </td>
                      <td className="py-2.5 px-4 text-right font-semibold tabular-nums">
                        {rec.attempts}
                      </td>
                      <td className="py-2.5 px-4 text-right tabular-nums whitespace-nowrap">
                        <span className="font-bold text-emerald-700">
                          {correctCount}
                        </span>{' '}
                        /{' '}
                        <span className="font-bold text-rose-600">
                          {wrongCount}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-right font-semibold text-violet-700 tabular-nums whitespace-nowrap">
                        {rec.hintsUsed}
                        {rec.maxHintLevelUsed ? (
                          <span className="text-[11px] font-normal text-slate-500 ml-1">
                            (M{rec.maxHintLevelUsed})
                          </span>
                        ) : null}
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-slate-800">
                        {rec.result}
                      </td>
                      <td className="py-2.5 px-4 text-xs font-bold">
                        {rec.completionStatus === 'Hoàn thành' ? (
                          <span className="text-emerald-700">Hoàn thành</span>
                        ) : (
                          <span className="text-amber-700">Chưa hoàn thành</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
