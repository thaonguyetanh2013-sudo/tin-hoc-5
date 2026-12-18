import { useCallback, useEffect, useMemo, useState } from 'react';
import { Download, LogOut, Menu, ShieldAlert, User, X } from 'lucide-react';
import { SCHOOL_CONTEXT, createDefaultPpctMap } from './data/curriculum16';
import {
  Lesson1WorkspaceState,
  createInitialLesson1TaskProgressMap,
  createInitialLesson1WorkspaceState,
} from './data/lesson1';
import {
  Lesson2WorkspaceState,
  createInitialLesson2TaskProgressMap,
  createInitialLesson2WorkspaceState,
} from './data/lesson2';
import {
  Lesson3WorkspaceState,
  createInitialLesson3TaskProgressMap,
  createInitialLesson3WorkspaceState,
} from './data/lesson3';
import {
  SANDBOX_INITIAL_NODES,
  createInitialTaskProgressMap,
  createInitialTaskTrees,
} from './data/lesson4';
import {
  Lesson5WorkspaceState,
  createInitialLesson5TaskProgressMap,
  createInitialLesson5WorkspaceState,
} from './data/lesson5';
import {
  Lesson6WorkspaceState,
  createInitialLesson6TaskProgressMap,
  createInitialLesson6WorkspaceState,
} from './data/lesson6';
import {
  Lesson7WorkspaceState,
  createInitialLesson7TaskProgressMap,
  createInitialLesson7WorkspaceState,
} from './data/lesson7';
import {
  Lesson8AWorkspaceState,
  createInitialLesson8ATaskProgressMap,
  createInitialLesson8AWorkspaceState,
} from './data/lesson8a';
import {
  Lesson9AWorkspaceState,
  createInitialLesson9ATaskProgressMap,
  createInitialLesson9AWorkspaceState,
} from './data/lesson9a';
import {
  Lesson10WorkspaceState,
  createInitialLesson10TaskProgressMap,
  createInitialLesson10WorkspaceState,
} from './data/lesson10';
import {
  Lesson11WorkspaceState,
  createInitialLesson11TaskProgressMap,
  createInitialLesson11WorkspaceState,
} from './data/lesson11';
import {
  Lesson12WorkspaceState,
  createInitialLesson12TaskProgressMap,
  createInitialLesson12WorkspaceState,
} from './data/lesson12';
import {
  Lesson13WorkspaceState,
  createInitialLesson13TaskProgressMap,
  createInitialLesson13WorkspaceState,
} from './data/lesson13';
import {
  Lesson14WorkspaceState,
  createInitialLesson14TaskProgressMap,
  createInitialLesson14WorkspaceState,
} from './data/lesson14';
import {
  Lesson15WorkspaceState,
  createInitialLesson15TaskProgressMap,
  createInitialLesson15WorkspaceState,
} from './data/lesson15';
import {
  Lesson16WorkspaceState,
  createInitialLesson16TaskProgressMap,
  createInitialLesson16WorkspaceState,
} from './data/lesson16';
import {
  ReviewHk1WorkspaceState,
  createInitialReviewHk1TaskProgressMap,
  createInitialReviewHk1WorkspaceState,
} from './data/reviewHk1';
import {
  ReviewHk2WorkspaceState,
  createInitialReviewHk2TaskProgressMap,
  createInitialReviewHk2WorkspaceState,
} from './data/reviewHk2';
import {
  ActiveStudentSession,
  AppRoute,
  DataEnvironment,
  FSNode,
  LessonPpctMeta,
  LessonTab,
  LocalAppState,
  PracticeAttemptRecord,
  SelfAssessmentState,
  SimulatedClass,
  SimulatedStudent,
  TaskProgress,
} from './types/curriculum';
import { mergeBackupIntoState } from './utils/backupRestore';
import {
  CURRENT_SCHOOL_YEAR,
  applyThuanGiaoClassRename,
  formatClassDisplayName,
  formatStudentDisplayName,
} from './utils/displayLabels';
import {
  STORAGE_KEY_V2,
  clearLocalAppState,
  getDefaultLocalState,
  loadActiveSessionRecords,
  loadActiveStudentSession,
  loadLocalAppState,
  saveActiveSessionRecords,
  saveActiveStudentSession,
  saveLocalAppState,
} from './utils/storage';
import {
  buildAttemptFingerprint,
  exportStudentResultsToJson,
} from './utils/studentResultTransfer';
import { HelpView } from './components/HelpView';
import { HomeView } from './components/HomeView';
import { LearnLessonsView } from './components/LearnLessonsView';
import { AttemptRecordPayload } from './components/LessonChallengeView';
import { LessonWorkspaceView } from './components/LessonWorkspaceView';
import { PracticeHubView } from './components/PracticeHubView';
import { ProgressProfileView } from './components/ProgressProfileView';
import { SandboxView } from './components/SandboxView';
import { CommitImportPayload } from './components/StudentExcelImportModal';
import { StudentSessionStartView } from './components/StudentSessionStartView';
import { TeacherGateView } from './components/TeacherGateView';
import { TeacherModeView, TeacherSection } from './components/TeacherModeView';

const STUDENT_TOP_NAV_ITEMS: { route: AppRoute; label: string }[] = [
  { route: 'home', label: 'Trang chủ' },
  { route: 'learn', label: 'Học bài' },
  { route: 'practice', label: 'Thực hành' },
  { route: 'progress', label: 'Kết quả của em' },
  { route: 'help', label: 'Em cần giúp đỡ' },
];

export default function App() {
  const [appState, setAppState] = useState<LocalAppState>(() =>
    loadLocalAppState()
  );
  const [activeSession, setActiveSession] =
    useState<ActiveStudentSession | null>(() => loadActiveStudentSession());
  const [sessionRecords, setSessionRecords] = useState<PracticeAttemptRecord[]>(
    () => loadActiveSessionRecords()
  );
  const [teacherGatePassed, setTeacherGatePassed] = useState(false);

  const [route, setRoute] = useState<AppRoute>(() =>
    loadActiveStudentSession() ? 'home' : 'session-start'
  );
  const [activeLessonId, setActiveLessonId] = useState<string>('bai-4');
  const [activeLessonTab, setActiveLessonTab] = useState<LessonTab>('tasks');
  const [activeTaskId, setActiveTaskId] = useState<string>('task-1');
  const [progressInitialLessonId, setProgressInitialLessonId] = useState<
    string | undefined
  >(undefined);
  const [teacherSection, setTeacherSection] =
    useState<TeacherSection>('classes');
  const [sessionEndedNotice, setSessionEndedNotice] = useState<string | null>(
    null
  );
  const [hasExportedSessionResults, setHasExportedSessionResults] =
    useState(false);
  const [showEndSessionConfirmModal, setShowEndSessionConfirmModal] =
    useState(false);
  const [modalDownloadNotice, setModalDownloadNotice] = useState<string | null>(
    null
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [lesson1Workspace, setLesson1Workspace] =
    useState<Lesson1WorkspaceState>(() => createInitialLesson1WorkspaceState());
  const [lesson1TaskProgress, setLesson1TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson1TaskProgressMap());
  const [lesson1SelfAssessment, setLesson1SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson2Workspace, setLesson2Workspace] =
    useState<Lesson2WorkspaceState>(() => createInitialLesson2WorkspaceState());
  const [lesson2TaskProgress, setLesson2TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson2TaskProgressMap());
  const [lesson2SelfAssessment, setLesson2SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson3Workspace, setLesson3Workspace] =
    useState<Lesson3WorkspaceState>(() => createInitialLesson3WorkspaceState());
  const [lesson3TaskProgress, setLesson3TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson3TaskProgressMap());
  const [lesson3SelfAssessment, setLesson3SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson5Workspace, setLesson5Workspace] =
    useState<Lesson5WorkspaceState>(() => createInitialLesson5WorkspaceState());
  const [lesson5TaskProgress, setLesson5TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson5TaskProgressMap());
  const [lesson5SelfAssessment, setLesson5SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson6Workspace, setLesson6Workspace] =
    useState<Lesson6WorkspaceState>(() => createInitialLesson6WorkspaceState());
  const [lesson6TaskProgress, setLesson6TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson6TaskProgressMap());
  const [lesson6SelfAssessment, setLesson6SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson7Workspace, setLesson7Workspace] =
    useState<Lesson7WorkspaceState>(() => createInitialLesson7WorkspaceState());
  const [lesson7TaskProgress, setLesson7TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson7TaskProgressMap());
  const [lesson7SelfAssessment, setLesson7SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson8AWorkspace, setLesson8AWorkspace] =
    useState<Lesson8AWorkspaceState>(() =>
      createInitialLesson8AWorkspaceState()
    );
  const [lesson8ATaskProgress, setLesson8ATaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson8ATaskProgressMap());
  const [lesson8ASelfAssessment, setLesson8ASelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson9AWorkspace, setLesson9AWorkspace] =
    useState<Lesson9AWorkspaceState>(() =>
      createInitialLesson9AWorkspaceState()
    );
  const [lesson9ATaskProgress, setLesson9ATaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson9ATaskProgressMap());
  const [lesson9ASelfAssessment, setLesson9ASelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson10Workspace, setLesson10Workspace] =
    useState<Lesson10WorkspaceState>(() =>
      createInitialLesson10WorkspaceState()
    );
  const [lesson10TaskProgress, setLesson10TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson10TaskProgressMap());
  const [lesson10SelfAssessment, setLesson10SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson11Workspace, setLesson11Workspace] =
    useState<Lesson11WorkspaceState>(() =>
      createInitialLesson11WorkspaceState()
    );
  const [lesson11TaskProgress, setLesson11TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson11TaskProgressMap());
  const [lesson11SelfAssessment, setLesson11SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson12Workspace, setLesson12Workspace] =
    useState<Lesson12WorkspaceState>(() =>
      createInitialLesson12WorkspaceState()
    );
  const [lesson12TaskProgress, setLesson12TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson12TaskProgressMap());
  const [lesson12SelfAssessment, setLesson12SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson13Workspace, setLesson13Workspace] =
    useState<Lesson13WorkspaceState>(() =>
      createInitialLesson13WorkspaceState()
    );
  const [lesson13TaskProgress, setLesson13TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson13TaskProgressMap());
  const [lesson13SelfAssessment, setLesson13SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson14Workspace, setLesson14Workspace] =
    useState<Lesson14WorkspaceState>(() =>
      createInitialLesson14WorkspaceState()
    );
  const [lesson14TaskProgress, setLesson14TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson14TaskProgressMap());
  const [lesson14SelfAssessment, setLesson14SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson15Workspace, setLesson15Workspace] =
    useState<Lesson15WorkspaceState>(() =>
      createInitialLesson15WorkspaceState()
    );
  const [lesson15TaskProgress, setLesson15TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson15TaskProgressMap());
  const [lesson15SelfAssessment, setLesson15SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [lesson16Workspace, setLesson16Workspace] =
    useState<Lesson16WorkspaceState>(() =>
      createInitialLesson16WorkspaceState()
    );
  const [lesson16TaskProgress, setLesson16TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson16TaskProgressMap());
  const [lesson16SelfAssessment, setLesson16SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [reviewHk1Workspace, setReviewHk1Workspace] =
    useState<ReviewHk1WorkspaceState>(() =>
      createInitialReviewHk1WorkspaceState()
    );
  const [reviewHk1TaskProgress, setReviewHk1TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialReviewHk1TaskProgressMap());
  const [reviewHk1SelfAssessment, setReviewHk1SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const [reviewHk2Workspace, setReviewHk2Workspace] =
    useState<ReviewHk2WorkspaceState>(() =>
      createInitialReviewHk2WorkspaceState()
    );
  const [reviewHk2TaskProgress, setReviewHk2TaskProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialReviewHk2TaskProgressMap());
  const [reviewHk2SelfAssessment, setReviewHk2SelfAssessment] =
    useState<SelfAssessmentState>({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });

  const resetInteractiveLessonWorkspaces = useCallback(() => {
    const emptySelf = (): SelfAssessmentState => ({
      skills: {},
      quizAnswers: {},
      reflectionNote: '',
      updatedAt: null,
    });
    setLesson1Workspace(createInitialLesson1WorkspaceState());
    setLesson1TaskProgress(createInitialLesson1TaskProgressMap());
    setLesson1SelfAssessment(emptySelf());
    setLesson2Workspace(createInitialLesson2WorkspaceState());
    setLesson2TaskProgress(createInitialLesson2TaskProgressMap());
    setLesson2SelfAssessment(emptySelf());
    setLesson3Workspace(createInitialLesson3WorkspaceState());
    setLesson3TaskProgress(createInitialLesson3TaskProgressMap());
    setLesson3SelfAssessment(emptySelf());
    setLesson5Workspace(createInitialLesson5WorkspaceState());
    setLesson5TaskProgress(createInitialLesson5TaskProgressMap());
    setLesson5SelfAssessment(emptySelf());
    setLesson6Workspace(createInitialLesson6WorkspaceState());
    setLesson6TaskProgress(createInitialLesson6TaskProgressMap());
    setLesson6SelfAssessment(emptySelf());
    setLesson7Workspace(createInitialLesson7WorkspaceState());
    setLesson7TaskProgress(createInitialLesson7TaskProgressMap());
    setLesson7SelfAssessment(emptySelf());
    setLesson8AWorkspace(createInitialLesson8AWorkspaceState());
    setLesson8ATaskProgress(createInitialLesson8ATaskProgressMap());
    setLesson8ASelfAssessment(emptySelf());
    setLesson9AWorkspace(createInitialLesson9AWorkspaceState());
    setLesson9ATaskProgress(createInitialLesson9ATaskProgressMap());
    setLesson9ASelfAssessment(emptySelf());
    setLesson10Workspace(createInitialLesson10WorkspaceState());
    setLesson10TaskProgress(createInitialLesson10TaskProgressMap());
    setLesson10SelfAssessment(emptySelf());
    setLesson11Workspace(createInitialLesson11WorkspaceState());
    setLesson11TaskProgress(createInitialLesson11TaskProgressMap());
    setLesson11SelfAssessment(emptySelf());
    setLesson12Workspace(createInitialLesson12WorkspaceState());
    setLesson12TaskProgress(createInitialLesson12TaskProgressMap());
    setLesson12SelfAssessment(emptySelf());
    setLesson13Workspace(createInitialLesson13WorkspaceState());
    setLesson13TaskProgress(createInitialLesson13TaskProgressMap());
    setLesson13SelfAssessment(emptySelf());
    setLesson14Workspace(createInitialLesson14WorkspaceState());
    setLesson14TaskProgress(createInitialLesson14TaskProgressMap());
    setLesson14SelfAssessment(emptySelf());
    setLesson15Workspace(createInitialLesson15WorkspaceState());
    setLesson15TaskProgress(createInitialLesson15TaskProgressMap());
    setLesson15SelfAssessment(emptySelf());
    setLesson16Workspace(createInitialLesson16WorkspaceState());
    setLesson16TaskProgress(createInitialLesson16TaskProgressMap());
    setLesson16SelfAssessment(emptySelf());
    setReviewHk1Workspace(createInitialReviewHk1WorkspaceState());
    setReviewHk1TaskProgress(createInitialReviewHk1TaskProgressMap());
    setReviewHk1SelfAssessment(emptySelf());
    setReviewHk2Workspace(createInitialReviewHk2WorkspaceState());
    setReviewHk2TaskProgress(createInitialReviewHk2TaskProgressMap());
    setReviewHk2SelfAssessment(emptySelf());
    setProgressInitialLessonId(undefined);
  }, []);

  useEffect(() => {
    saveLocalAppState(appState);
  }, [appState]);

  useEffect(() => {
    saveActiveStudentSession(activeSession);
  }, [activeSession]);

  useEffect(() => {
    saveActiveSessionRecords(sessionRecords);
  }, [sessionRecords]);

  const effectiveRecordingEnv: DataEnvironment =
    appState.recordingEnvironment === 'classroom-pilot'
      ? 'classroom-pilot'
      : 'sample-test';

  const activeSessionStudent = useMemo<SimulatedStudent | null>(() => {
    if (!activeSession) return null;
    const rawStudent = appState.simulatedStudents.find(
      (s) => s.id === activeSession.studentId
    ) || {
      id: activeSession.studentId,
      classId: activeSession.classId,
      name: activeSession.studentName,
      isSimulated: effectiveRecordingEnv !== 'classroom-pilot',
    };
    return {
      ...rawStudent,
      name: formatStudentDisplayName(rawStudent.name, effectiveRecordingEnv),
    };
  }, [activeSession, appState.simulatedStudents, effectiveRecordingEnv]);

  const activeSessionClassName = useMemo(() => {
    if (!activeSession) return '';
    const rawName =
      appState.simulatedClasses.find((c) => c.id === activeSession.classId)
        ?.name || activeSession.className;
    return formatClassDisplayName(rawName, effectiveRecordingEnv);
  }, [activeSession, appState.simulatedClasses, effectiveRecordingEnv]);

  const handleNavigate = useCallback(
    (nextRoute: AppRoute) => {
      if (nextRoute === 'teacher') {
        if (!teacherGatePassed) {
          setRoute('teacher-gate');
          setMobileMenuOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      } else if (
        nextRoute !== 'session-start' &&
        nextRoute !== 'teacher-gate' &&
        !activeSession
      ) {
        setRoute('session-start');
        setMobileMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (nextRoute === 'lesson') {
        setActiveLessonId('bai-4');
        setActiveLessonTab('tasks');
      }
      if (nextRoute === 'progress') {
        setProgressInitialLessonId(
          route === 'lesson' ? activeLessonId : undefined
        );
      }
      setRoute(nextRoute);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeLessonId, activeSession, route, teacherGatePassed]
  );

  const handleOpenProgressForLesson = useCallback(
    (lessonId: string) => {
      if (!activeSession) {
        setRoute('session-start');
        return;
      }
      setProgressInitialLessonId(lessonId);
      setRoute('progress');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeSession]
  );

  const handleOpenLesson = useCallback(
    (
      lessonId: string,
      initialTab: LessonTab = 'discover',
      initialTaskId: string = 'task-1'
    ) => {
      if (!activeSession) {
        setRoute('session-start');
        return;
      }
      setActiveLessonId(lessonId);
      setActiveLessonTab(initialTab);
      setActiveTaskId(initialTaskId);
      setRoute('lesson');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeSession]
  );

  const handleStartSessionByCode = useCallback(
    (rawCode: string): { ok: boolean; error?: string } => {
      const isPilot = appState.recordingEnvironment === 'classroom-pilot';
      const normalized = rawCode.trim().toLowerCase();
      if (!normalized) {
        return {
          ok: false,
          error: isPilot
            ? 'Em hãy nhập mã học sinh do cô giáo cung cấp (ví dụ: HS-5/1-01).'
            : 'Em hãy nhập mã học sinh giả lập do cô giáo cung cấp (ví dụ: HS-5/1-01).',
        };
      }

      const matchedStudent = appState.simulatedStudents.find(
        (s) => s.id.trim().toLowerCase() === normalized
      );

      if (!matchedStudent) {
        return {
          ok: false,
          error: isPilot
            ? 'Không tìm thấy mã học sinh này trên máy. Em hãy kiểm tra lại mã cô giáo đã phát (ví dụ: HS-5/1-01).'
            : 'Không tìm thấy mã học sinh giả lập này trên máy. Em hãy kiểm tra lại mã cô giáo đã phát (ví dụ định dạng mẫu: HS-5A1-01).',
        };
      }

      const matchedClass = appState.simulatedClasses.find(
        (c) => c.id === matchedStudent.classId
      );
      const nextSession: ActiveStudentSession = {
        sessionId: `SES-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 6)
          .toUpperCase()}`,
        studentId: matchedStudent.id,
        classId: matchedStudent.classId,
        studentName: matchedStudent.name,
        className: matchedClass?.name || matchedStudent.classId,
        startedAt: new Date().toISOString(),
      };

      setActiveSession(nextSession);
      setSessionRecords([]);
      setHasExportedSessionResults(false);
      setShowEndSessionConfirmModal(false);
      setModalDownloadNotice(null);
      setTeacherGatePassed(false);
      setSessionEndedNotice(null);
      resetInteractiveLessonWorkspaces();
      setAppState((prev) => ({
        ...prev,
        userMode: 'student',
        activeClassId: matchedStudent.classId,
        activeStudentId: matchedStudent.id,
        taskProgress: createInitialTaskProgressMap(),
        taskTrees: createInitialTaskTrees(),
        sandboxNodes: SANDBOX_INITIAL_NODES.map((n) => ({ ...n })),
        selfAssessment: {
          skills: {},
          quizAnswers: {},
          reflectionNote: '',
          updatedAt: null,
        },
      }));
      setRoute('home');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return { ok: true };
    },
    [
      appState.recordingEnvironment,
      appState.simulatedClasses,
      appState.simulatedStudents,
      resetInteractiveLessonWorkspaces,
    ]
  );

  const handleEndStudentSession = useCallback(() => {
    setActiveSession(null);
    setSessionRecords([]);
    setHasExportedSessionResults(false);
    setShowEndSessionConfirmModal(false);
    setModalDownloadNotice(null);
    setTeacherGatePassed(false);
    resetInteractiveLessonWorkspaces();
    setAppState((prev) => ({
      ...prev,
      userMode: 'student',
      activeClassId: '',
      activeStudentId: '',
      taskProgress: createInitialTaskProgressMap(),
      taskTrees: createInitialTaskTrees(),
      sandboxNodes: SANDBOX_INITIAL_NODES.map((n) => ({ ...n })),
      selfAssessment: {
        skills: {},
        quizAnswers: {},
        reflectionNote: '',
        updatedAt: null,
      },
    }));
    setSessionEndedNotice(
      'Đã kết thúc phiên thực hành và xóa thông tin học sinh vừa rồi khỏi màn hình. Máy tính đã sẵn sàng cho bạn tiếp theo.'
    );
    setRoute('session-start');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [resetInteractiveLessonWorkspaces]);

  const handleRequestEndStudentSession = useCallback(() => {
    if (sessionRecords.length > 0 && !hasExportedSessionResults) {
      setModalDownloadNotice(null);
      setShowEndSessionConfirmModal(true);
      setMobileMenuOpen(false);
      return;
    }
    handleEndStudentSession();
  }, [
    sessionRecords.length,
    hasExportedSessionResults,
    handleEndStudentSession,
  ]);

  const handleEnterTeacherPortal = useCallback(() => {
    setActiveSession(null);
    setSessionRecords([]);
    setTeacherGatePassed(true);
    setTeacherSection('classes');
    setSessionEndedNotice(null);
    resetInteractiveLessonWorkspaces();
    setRoute('teacher');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [resetInteractiveLessonWorkspaces]);

  const handleExitTeacherPortal = useCallback(() => {
    setTeacherGatePassed(false);
    setActiveSession(null);
    setSessionRecords([]);
    resetInteractiveLessonWorkspaces();
    setRoute('session-start');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [resetInteractiveLessonWorkspaces]);

  const handleAddSimulatedClass = useCallback(
    (name: string, schoolYear: string) => {
      setAppState((prev) => {
        const idx = prev.simulatedClasses.length + 1;
        const code = `5A${idx}-${Date.now().toString(36).slice(-3).toUpperCase()}`;
        const isPilot = prev.recordingEnvironment === 'classroom-pilot';
        const nextClass: SimulatedClass = {
          id: code,
          name,
          schoolYear: schoolYear.trim() || CURRENT_SCHOOL_YEAR,
          note: isPilot
            ? 'Trường Tiểu học Thuận Giao · Năm học 2026–2027'
            : 'Lớp mẫu kiểm thử · Tiểu học Thuận Giao',
        };
        return {
          ...prev,
          simulatedClasses: [...prev.simulatedClasses, nextClass],
        };
      });
    },
    []
  );

  const handleUpdateSimulatedClass = useCallback(
    (classId: string, updatedName: string, updatedSchoolYear: string) => {
      const cleanName = updatedName.trim();
      const cleanYear = updatedSchoolYear.trim() || CURRENT_SCHOOL_YEAR;
      if (!cleanName) return;
      setAppState((prev) => {
        const isPilot = prev.recordingEnvironment === 'classroom-pilot';
        return {
          ...prev,
          // Giữ nguyên tuyệt đối mã lớp nội bộ (cls.id), chỉ cập nhật tên lớp và năm học
          simulatedClasses: prev.simulatedClasses.map((cls) =>
            cls.id === classId
              ? {
                  ...cls,
                  name: cleanName,
                  schoolYear: cleanYear,
                  note:
                    isPilot || !cleanName.toLowerCase().includes('giả lập')
                      ? `Trường Tiểu học Thuận Giao · Năm học ${cleanYear}`
                      : cls.note,
                }
              : cls
          ),
        };
      });
    },
    []
  );

  const handleBatchRenameClassesToThuanGiao = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      simulatedClasses: applyThuanGiaoClassRename(prev.simulatedClasses),
    }));
  }, []);

  const handleDeleteSimulatedClass = useCallback((classId: string) => {
    setAppState((prev) => {
      if (prev.simulatedClasses.length <= 1) return prev;
      const remainingClasses = prev.simulatedClasses.filter(
        (c) => c.id !== classId
      );
      const remainingStudents = prev.simulatedStudents.filter(
        (s) => s.classId !== classId
      );
      return {
        ...prev,
        simulatedClasses: remainingClasses,
        simulatedStudents: remainingStudents,
      };
    });
  }, []);

  const handleAddSimulatedStudent = useCallback(
    (classId: string, name: string) => {
      setAppState((prev) => {
        const existingIds = new Set(
          prev.simulatedStudents.map((s) => s.id.trim().toLowerCase())
        );
        const classCount = prev.simulatedStudents.filter(
          (s) => s.classId === classId
        ).length;
        let seq = Math.max(1, classCount + 1);
        let nextId = `HS-${classId}-${String(seq).padStart(2, '0')}`;
        while (existingIds.has(nextId.toLowerCase())) {
          seq += 1;
          nextId = `HS-${classId}-${String(seq).padStart(2, '0')}`;
        }
        const nextStudent: SimulatedStudent = {
          id: nextId,
          classId,
          name,
          isSimulated: prev.recordingEnvironment !== 'classroom-pilot',
        };
        return {
          ...prev,
          simulatedStudents: [...prev.simulatedStudents, nextStudent],
        };
      });
    },
    []
  );

  const handleDeleteSimulatedStudent = useCallback((studentId: string) => {
    setAppState((prev) => {
      if (prev.simulatedStudents.length <= 1) return prev;
      const remaining = prev.simulatedStudents.filter((s) => s.id !== studentId);
      return {
        ...prev,
        simulatedStudents: remaining,
      };
    });
  }, []);

  const handleUpdateSimulatedStudent = useCallback(
    (originalId: string, updated: SimulatedStudent) => {
      setAppState((prev) => {
        const trimmedId = updated.id.trim() || originalId;
        const idBelongsToAnother = prev.simulatedStudents.some(
          (s) =>
            s.id !== originalId &&
            s.id.toLowerCase() === trimmedId.toLowerCase()
        );
        const finalId = idBelongsToAnother ? originalId : trimmedId;

        const nextStudents = prev.simulatedStudents.map((s) =>
          s.id === originalId
            ? {
                ...updated,
                id: finalId,
                name: updated.name.trim() || s.name,
                isSimulated:
                  prev.recordingEnvironment === 'classroom-pilot'
                    ? false
                    : s.isSimulated,
              }
            : s
        );

        const nextPracticeRecords =
          finalId !== originalId
            ? prev.practiceRecords.map((r) =>
                r.studentId === originalId ? { ...r, studentId: finalId } : r
              )
            : prev.practiceRecords;

        return {
          ...prev,
          simulatedStudents: nextStudents,
          practiceRecords: nextPracticeRecords,
        };
      });
    },
    []
  );

  const handleCommitExcelImport = useCallback(
    (payload: CommitImportPayload) => {
      setAppState((prev) => {
        const isPilot = prev.recordingEnvironment === 'classroom-pilot';
        const existingClassIds = new Set(
          prev.simulatedClasses.map((c) => c.id.toLowerCase())
        );
        const classesToAppend = payload.newClassesToCreate.filter(
          (c) => !existingClassIds.has(c.id.toLowerCase())
        );
        const nextClasses = [...prev.simulatedClasses, ...classesToAppend];

        const updateMap = new Map<string, SimulatedStudent>();
        if (payload.mode === 'upsert-existing') {
          payload.studentsToUpdate.forEach((stu) => {
            updateMap.set(stu.id.trim().toLowerCase(), {
              ...stu,
              isSimulated: isPilot ? false : stu.isSimulated,
            });
          });
        }

        const updatedExistingStudents = prev.simulatedStudents.map((existing) => {
          const matchedUpdate = updateMap.get(existing.id.trim().toLowerCase());
          return matchedUpdate ? matchedUpdate : existing;
        });

        const existingStudentIds = new Set(
          updatedExistingStudents.map((s) => s.id.trim().toLowerCase())
        );
        const trulyNewStudents = payload.studentsToInsert
          .filter((stu) => !existingStudentIds.has(stu.id.trim().toLowerCase()))
          .map((stu) => ({
            ...stu,
            isSimulated: isPilot ? false : stu.isSimulated,
          }));

        const nextStudents = [...updatedExistingStudents, ...trulyNewStudents];

        return {
          ...prev,
          simulatedClasses: nextClasses,
          simulatedStudents: nextStudents,
        };
      });
    },
    []
  );

  const handleImportStudentResults = useCallback(
    (
      preview: {
        validNewRecords: PracticeAttemptRecord[];
        missingClasses: SimulatedClass[];
        missingStudents: SimulatedStudent[];
      },
      addMissingProfiles: boolean
    ) => {
      setAppState((prev) => {
        let nextClasses = prev.simulatedClasses;
        let nextStudents = prev.simulatedStudents;

        if (addMissingProfiles) {
          const existingClsSet = new Set(
            prev.simulatedClasses.map((c) => c.id.trim().toLowerCase())
          );
          const extraClasses = preview.missingClasses.filter(
            (c) => !existingClsSet.has(c.id.trim().toLowerCase())
          );
          if (extraClasses.length > 0) {
            nextClasses = [...prev.simulatedClasses, ...extraClasses];
          }

          const existingStuSet = new Set(
            prev.simulatedStudents.map((s) => s.id.trim().toLowerCase())
          );
          const extraStudents = preview.missingStudents.filter(
            (s) => !existingStuSet.has(s.id.trim().toLowerCase())
          );
          if (extraStudents.length > 0) {
            nextStudents = [...prev.simulatedStudents, ...extraStudents];
          }
        }

        const currentIds = new Set(
          prev.practiceRecords.map((r) => r.recordId.trim().toLowerCase())
        );
        const currentFingerprints = new Set(
          prev.practiceRecords.map((r) => buildAttemptFingerprint(r))
        );
        const recordsToAppend = preview.validNewRecords.filter(
          (r) =>
            !currentIds.has(r.recordId.trim().toLowerCase()) &&
            !currentFingerprints.has(buildAttemptFingerprint(r))
        );

        return {
          ...prev,
          simulatedClasses: nextClasses,
          simulatedStudents: nextStudents,
          practiceRecords: [...prev.practiceRecords, ...recordsToAppend],
        };
      });
    },
    []
  );

  const handleMergeLocalBackup = useCallback(
    (backupState: LocalAppState) => {
      const merged = mergeBackupIntoState(appState, backupState);
      setAppState(merged.nextState);
      return {
        addedClasses: merged.addedClasses,
        addedStudents: merged.addedStudents,
        addedRecords: merged.addedRecords,
        skippedDuplicateRecords: merged.skippedDuplicateRecords,
      };
    },
    [appState]
  );

  const handleReplaceLocalBackup = useCallback(
    (backupState: LocalAppState) => {
      const defaults = getDefaultLocalState();
      setAppState({
        ...defaults,
        ...backupState,
        ppctByItemId: {
          ...defaults.ppctByItemId,
          ...(backupState.ppctByItemId || {}),
        },
        userMode: 'student',
        activeClassId: '',
        activeStudentId: '',
      });
    },
    []
  );

  const handleUpdateTaskTree = useCallback(
    (taskId: string, nextNodes: FSNode[]) => {
      setAppState((prev) => ({
        ...prev,
        taskTrees: {
          ...prev.taskTrees,
          [taskId]: nextNodes,
        },
      }));
    },
    []
  );

  const handleUpdateTaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setAppState((prev) => {
        const current = prev.taskProgress[taskId];
        if (!current) return prev;
        return {
          ...prev,
          taskProgress: {
            ...prev.taskProgress,
            [taskId]: updater(current),
          },
        };
      });
    },
    []
  );

  const handleUpdateLesson1Workspace = useCallback(
    (updater: (prev: Lesson1WorkspaceState) => Lesson1WorkspaceState) => {
      setLesson1Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson1TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson1TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson2Workspace = useCallback(
    (updater: (prev: Lesson2WorkspaceState) => Lesson2WorkspaceState) => {
      setLesson2Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson2TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson2TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson3Workspace = useCallback(
    (updater: (prev: Lesson3WorkspaceState) => Lesson3WorkspaceState) => {
      setLesson3Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson3TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson3TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson5Workspace = useCallback(
    (updater: (prev: Lesson5WorkspaceState) => Lesson5WorkspaceState) => {
      setLesson5Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson5TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson5TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson6Workspace = useCallback(
    (updater: (prev: Lesson6WorkspaceState) => Lesson6WorkspaceState) => {
      setLesson6Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson6TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson6TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson7Workspace = useCallback(
    (updater: (prev: Lesson7WorkspaceState) => Lesson7WorkspaceState) => {
      setLesson7Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson7TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson7TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson8AWorkspace = useCallback(
    (updater: (prev: Lesson8AWorkspaceState) => Lesson8AWorkspaceState) => {
      setLesson8AWorkspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson8ATaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson8ATaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson9AWorkspace = useCallback(
    (updater: (prev: Lesson9AWorkspaceState) => Lesson9AWorkspaceState) => {
      setLesson9AWorkspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson9ATaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson9ATaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson10Workspace = useCallback(
    (updater: (prev: Lesson10WorkspaceState) => Lesson10WorkspaceState) => {
      setLesson10Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson10TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson10TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson11Workspace = useCallback(
    (updater: (prev: Lesson11WorkspaceState) => Lesson11WorkspaceState) => {
      setLesson11Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson11TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson11TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson12Workspace = useCallback(
    (updater: (prev: Lesson12WorkspaceState) => Lesson12WorkspaceState) => {
      setLesson12Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson12TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson12TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson13Workspace = useCallback(
    (updater: (prev: Lesson13WorkspaceState) => Lesson13WorkspaceState) => {
      setLesson13Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson13TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson13TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson14Workspace = useCallback(
    (updater: (prev: Lesson14WorkspaceState) => Lesson14WorkspaceState) => {
      setLesson14Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson14TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson14TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson15Workspace = useCallback(
    (updater: (prev: Lesson15WorkspaceState) => Lesson15WorkspaceState) => {
      setLesson15Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson15TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson15TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateLesson16Workspace = useCallback(
    (updater: (prev: Lesson16WorkspaceState) => Lesson16WorkspaceState) => {
      setLesson16Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateLesson16TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setLesson16TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateReviewHk1Workspace = useCallback(
    (updater: (prev: ReviewHk1WorkspaceState) => ReviewHk1WorkspaceState) => {
      setReviewHk1Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateReviewHk1TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setReviewHk1TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleUpdateReviewHk2Workspace = useCallback(
    (updater: (prev: ReviewHk2WorkspaceState) => ReviewHk2WorkspaceState) => {
      setReviewHk2Workspace((prev) => updater(prev));
    },
    []
  );

  const handleUpdateReviewHk2TaskProgress = useCallback(
    (taskId: string, updater: (prev: TaskProgress) => TaskProgress) => {
      setReviewHk2TaskProgress((prev) => {
        const current = prev[taskId];
        if (!current) return prev;
        return {
          ...prev,
          [taskId]: updater(current),
        };
      });
    },
    []
  );

  const handleChangeRecordingEnvironment = useCallback(
    (nextEnv: DataEnvironment) => {
      setAppState((prev) => ({
        ...prev,
        recordingEnvironment: nextEnv,
      }));
    },
    []
  );

  const handleRecordAttempt = useCallback(
    (payload: AttemptRecordPayload) => {
      if (!activeSession) return;
      const {
        lessonId: payloadLessonId,
        taskId,
        criteriaVersion,
        result,
        attemptCountAfterCheck,
        durationSeconds,
        turnDurationSeconds,
        hintsUsed,
        turnHintsUsed,
        startedAt,
        endedAt,
        correctActions,
        wrongActions,
        turnCorrectActions,
        turnErrors,
        maxHintLevelUsed,
      } = payload;

      const recordLessonId = payloadLessonId || 'bai-4';

      const passedSteps = result.steps.filter((s) => s.done).length;
      const totalSteps = result.steps.length;
      const firstError =
        result.steps.find((s) => !s.done)?.errorFeedback || null;

      const stepResults = result.steps
        .filter((s) => s.skillKey)
        .map((s) => ({
          skillKey: s.skillKey!,
          skillLabel: s.skillLabel || s.label,
          label: s.label,
          done: s.done,
        }));

      const env: DataEnvironment =
        appState.recordingEnvironment === 'classroom-pilot'
          ? 'classroom-pilot'
          : 'sample-test';
      const isSample = env !== 'classroom-pilot';

      const newRecord: PracticeAttemptRecord = {
        recordId: `REC-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 6)
          .toUpperCase()}`,
        sessionId: activeSession.sessionId,
        studentId: activeSession.studentId,
        classId: activeSession.classId,
        lessonId: recordLessonId,
        taskId,
        criteriaVersion: criteriaVersion || `${recordLessonId}-v1`,
        startedAt,
        endedAt,
        recordedAt: endedAt,
        durationSeconds,
        turnDurationSeconds,
        attempts: attemptCountAfterCheck,
        result: `${passedSteps}/${totalSteps} bước đạt`,
        passedSteps,
        totalSteps,
        hintsUsed,
        turnHintsUsed,
        maxHintLevelUsed,
        correctActions,
        wrongActions,
        turnCorrectActions,
        turnErrors,
        stepResults,
        completionStatus: result.passed ? 'Hoàn thành' : 'Chưa hoàn thành',
        isSimulatedTest: isSample,
        isSampleData: isSample,
        dataEnvironment: env,
        dataOrigin: `${
          isSample ? 'Dữ liệu kiểm thử' : 'Dữ liệu triển khai thực tế'
        } · Phiên ${activeSession.sessionId} (localStorage: ${STORAGE_KEY_V2})`,
        errorNote: firstError,
      };

      setAppState((prev) => ({
        ...prev,
        practiceRecords: [...prev.practiceRecords, newRecord],
      }));
      setSessionRecords((prev) => [...prev, newRecord]);
      setHasExportedSessionResults(false);
    },
    [activeSession, appState.recordingEnvironment]
  );

  const handleUpdateSandboxNodes = useCallback((nextNodes: FSNode[]) => {
    setAppState((prev) => ({
      ...prev,
      sandboxNodes: nextNodes,
    }));
  }, []);

  const handleResetSandbox = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      sandboxNodes: SANDBOX_INITIAL_NODES.map((n) => ({ ...n })),
    }));
  }, []);

  const handleUpdateSelfAssessment = useCallback(
    (next: SelfAssessmentState) => {
      setAppState((prev) => ({
        ...prev,
        selfAssessment: next,
      }));
    },
    []
  );

  const handleUpdatePpct = useCallback(
    (itemId: string, nextMeta: LessonPpctMeta) => {
      setAppState((prev) => ({
        ...prev,
        ppctByItemId: {
          ...prev.ppctByItemId,
          [itemId]: nextMeta,
        },
      }));
    },
    []
  );

  const handleResetPpctToDefault = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      ppctByItemId: createDefaultPpctMap(),
    }));
  }, []);

  const handleClearPracticeRecords = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      practiceRecords: [],
    }));
  }, []);

  const handleResetAllLocalData = useCallback(() => {
    const fresh = clearLocalAppState();
    setAppState(fresh);
    setSessionRecords([]);
    setActiveSession(null);
  }, []);

  const isTeacherWorkspace = route === 'teacher' && teacherGatePassed;
  const isStudentWorkspace =
    Boolean(activeSession && activeSessionStudent) &&
    route !== 'session-start' &&
    route !== 'teacher-gate' &&
    route !== 'teacher';

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-slate-800">
      {/* Thanh điều hướng 3 vùng tách bạch hoàn toàn Học sinh vs Giáo viên */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              if (isTeacherWorkspace) return;
              if (isStudentWorkspace) {
                handleNavigate('home');
              } else {
                setRoute('session-start');
              }
            }}
            className="text-base sm:text-lg font-extrabold tracking-tight text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            TIN HỌC 5 – EM LÀM CHỦ CÔNG NGHỆ
          </button>

          {isStudentWorkspace ? (
            <nav
              aria-label="Điều hướng chính học sinh"
              className="hidden lg:flex items-center gap-6 text-sm font-bold text-slate-600"
            >
              {STUDENT_TOP_NAV_ITEMS.map((item) => {
                const active =
                  route === item.route ||
                  (item.route === 'learn' && route === 'lesson') ||
                  (item.route === 'practice' && route === 'sandbox');
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNavigate(item.route)}
                    className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-blue-600 text-blue-700'
                        : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          ) : isTeacherWorkspace ? (
            <div className="hidden md:block text-xs sm:text-sm font-bold text-violet-700 whitespace-nowrap">
              Khu vực Giáo viên · {SCHOOL_CONTEXT.teacherName} (Thử nghiệm cục bộ)
            </div>
          ) : (
            <div className="hidden md:block text-xs sm:text-sm font-semibold text-slate-500 whitespace-nowrap">
              {SCHOOL_CONTEXT.schoolName}
            </div>
          )}

          <div className="flex items-center gap-2 shrink-0">
            {isStudentWorkspace && (
              <>
                <button
                  type="button"
                  onClick={handleRequestEndStudentSession}
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-bold hover:bg-rose-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogOut size={15} />
                  <span>Kết thúc phiên</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
                  className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </>
            )}

            {isTeacherWorkspace && (
              <button
                type="button"
                onClick={handleExitTeacherPortal}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut size={15} />
                <span>Thoát Khu vực Giáo viên</span>
              </button>
            )}

            {!isStudentWorkspace && !isTeacherWorkspace && (
              route === 'teacher-gate' ? (
                <button
                  type="button"
                  onClick={() => setRoute('session-start')}
                  className="inline-flex px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Màn hình Học sinh
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setRoute('teacher-gate')}
                  className="inline-flex px-4 py-2 rounded-xl border border-violet-300 bg-violet-50 text-violet-900 text-sm font-bold hover:bg-violet-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cổng Giáo viên
                </button>
              )
            )}
          </div>
        </div>

        {isStudentWorkspace && mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            {STUDENT_TOP_NAV_ITEMS.map((item) => {
              const active = route === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavigate(item.route)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
                    active
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleRequestEndStudentSession}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold text-rose-700 hover:bg-rose-50 cursor-pointer flex items-center gap-2"
            >
              <LogOut size={15} />
              <span>Kết thúc phiên</span>
            </button>
          </div>
        )}
      </header>

      {/* Thanh thông tin phiên hiện tại (CHỈ hiện mã học sinh ẩn danh đang đăng phiên) */}
      {isStudentWorkspace && activeSession && (
        <div className="bg-slate-100/80 border-b border-slate-200">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="inline-flex items-center gap-2 text-slate-700 font-bold">
              <User size={14} className="text-blue-700" />
              <span>
                Phiên thực hành · Mã HS ẩn danh: {activeSession.studentId} (
                {activeSessionClassName})
              </span>
            </div>
            <div className="text-slate-600 font-semibold">
              {appState.recordingEnvironment === 'classroom-pilot'
                ? 'Dữ liệu áp dụng thực tế · Máy dùng chung phòng Tin học'
                : 'Dữ liệu kiểm thử · Máy dùng chung phòng Tin học'}
            </div>
          </div>
        </div>
      )}

      {isTeacherWorkspace && (
        <div className="bg-violet-50 border-b border-violet-200">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-violet-950 font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <ShieldAlert size={14} className="text-violet-700" />
              <span>
                {effectiveRecordingEnv === 'classroom-pilot'
                  ? `Lưu cục bộ trên trình duyệt (localStorage) · Năm học ${SCHOOL_CONTEXT.schoolYear} — Chưa có xác thực bảo mật máy chủ; bảo vệ thông tin cá nhân trên máy dùng chung.`
                  : 'Bản thử nghiệm cục bộ (localStorage) — Chưa có xác thực bảo mật, đang ở chế độ dữ liệu kiểm thử.'}
              </span>
            </span>
            <span className="text-violet-700">
              Độc lập với phiên Học sinh
            </span>
          </div>
        </div>
      )}

      {/* Nội dung chính */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {isTeacherWorkspace ? (
          <TeacherModeView
            key={teacherSection}
            fullAppState={appState}
            initialSection={teacherSection}
            simulatedClasses={appState.simulatedClasses}
            simulatedStudents={appState.simulatedStudents}
            ppctByItemId={appState.ppctByItemId}
            practiceRecords={appState.practiceRecords}
            recordingEnvironment={effectiveRecordingEnv}
            onChangeRecordingEnvironment={handleChangeRecordingEnvironment}
            onBackHome={handleExitTeacherPortal}
            onAddSimulatedClass={handleAddSimulatedClass}
            onUpdateSimulatedClass={handleUpdateSimulatedClass}
            onBatchRenameDefaultClasses={handleBatchRenameClassesToThuanGiao}
            onDeleteSimulatedClass={handleDeleteSimulatedClass}
            onAddSimulatedStudent={handleAddSimulatedStudent}
            onUpdateSimulatedStudent={handleUpdateSimulatedStudent}
            onDeleteSimulatedStudent={handleDeleteSimulatedStudent}
            onCommitExcelImport={handleCommitExcelImport}
            onImportStudentResults={handleImportStudentResults}
            onMergeLocalBackup={handleMergeLocalBackup}
            onReplaceLocalBackup={handleReplaceLocalBackup}
            onUpdatePpct={handleUpdatePpct}
            onResetPpctToDefault={handleResetPpctToDefault}
            onClearPracticeRecords={handleClearPracticeRecords}
            onResetAllLocalData={handleResetAllLocalData}
          />
        ) : route === 'teacher-gate' ? (
          <TeacherGateView
            recordingEnvironment={effectiveRecordingEnv}
            onEnterTeacherPortal={handleEnterTeacherPortal}
            onBackToStudentStart={() => setRoute('session-start')}
          />
        ) : !isStudentWorkspace || !activeSessionStudent ? (
          <StudentSessionStartView
            recordingEnvironment={effectiveRecordingEnv}
            onStartSessionByCode={handleStartSessionByCode}
            onOpenTeacherGate={() => setRoute('teacher-gate')}
            sessionEndedNotice={sessionEndedNotice}
            onDismissNotice={() => setSessionEndedNotice(null)}
          />
        ) : (
          <>
            {route === 'home' && (
              <HomeView
                activeStudent={activeSessionStudent}
                activeClassName={activeSessionClassName}
                recordingEnvironment={
                  appState.recordingEnvironment === 'classroom-pilot'
                    ? 'classroom-pilot'
                    : 'sample-test'
                }
                taskProgress={appState.taskProgress}
                lesson1TaskProgress={lesson1TaskProgress}
                lesson2TaskProgress={lesson2TaskProgress}
                lessonTaskProgressMap={{
                  'bai-1': lesson1TaskProgress,
                  'bai-2': lesson2TaskProgress,
                  'bai-3': lesson3TaskProgress,
                  'bai-4': appState.taskProgress,
                  'bai-5': lesson5TaskProgress,
                  'bai-6': lesson6TaskProgress,
                  'bai-7': lesson7TaskProgress,
                  'bai-8a': lesson8ATaskProgress,
                  'bai-9a': lesson9ATaskProgress,
                  'bai-10': lesson10TaskProgress,
                  'bai-11': lesson11TaskProgress,
                  'bai-12': lesson12TaskProgress,
                  'bai-13': lesson13TaskProgress,
                  'bai-14': lesson14TaskProgress,
                  'bai-15': lesson15TaskProgress,
                  'bai-16': lesson16TaskProgress,
                  'on-tap-hk1': reviewHk1TaskProgress,
                  'on-tap-hk2': reviewHk2TaskProgress,
                }}
                sessionRecords={sessionRecords}
                onNavigate={handleNavigate}
                onOpenLesson={handleOpenLesson}
                onEndSession={handleRequestEndStudentSession}
              />
            )}

            {route === 'learn' && (
              <LearnLessonsView
                ppctByItemId={appState.ppctByItemId}
                onBackHome={() => handleNavigate('home')}
                onOpenLesson={handleOpenLesson}
              />
            )}

            {route === 'practice' && (
              <PracticeHubView
                activeStudent={activeSessionStudent}
                taskProgress={appState.taskProgress}
                lesson1TaskProgress={lesson1TaskProgress}
                lesson2TaskProgress={lesson2TaskProgress}
                lesson3TaskProgress={lesson3TaskProgress}
                lesson5TaskProgress={lesson5TaskProgress}
                lesson6TaskProgress={lesson6TaskProgress}
                lesson7TaskProgress={lesson7TaskProgress}
                lesson8ATaskProgress={lesson8ATaskProgress}
                lesson9ATaskProgress={lesson9ATaskProgress}
                lesson10TaskProgress={lesson10TaskProgress}
                lesson11TaskProgress={lesson11TaskProgress}
                lesson12TaskProgress={lesson12TaskProgress}
                lesson13TaskProgress={lesson13TaskProgress}
                lesson14TaskProgress={lesson14TaskProgress}
                lesson15TaskProgress={lesson15TaskProgress}
                lesson16TaskProgress={lesson16TaskProgress}
                reviewHk1TaskProgress={reviewHk1TaskProgress}
                reviewHk2TaskProgress={reviewHk2TaskProgress}
                onBackHome={() => handleNavigate('home')}
                onStartLesson1Tasks={() => handleOpenLesson('bai-1', 'tasks')}
                onStartLesson2Tasks={() => handleOpenLesson('bai-2', 'tasks')}
                onStartLesson3Tasks={() => handleOpenLesson('bai-3', 'tasks')}
                onStartLesson4Tasks={() => handleOpenLesson('bai-4', 'tasks')}
                onStartLesson5Tasks={() => handleOpenLesson('bai-5', 'tasks')}
                onStartLesson6Tasks={() => handleOpenLesson('bai-6', 'tasks')}
                onStartLesson7Tasks={() => handleOpenLesson('bai-7', 'tasks')}
                onStartLesson8ATasks={() => handleOpenLesson('bai-8a', 'tasks')}
                onStartLesson9ATasks={() => handleOpenLesson('bai-9a', 'tasks')}
                onStartLesson10Tasks={() => handleOpenLesson('bai-10', 'tasks')}
                onStartLesson11Tasks={() => handleOpenLesson('bai-11', 'tasks')}
                onStartLesson12Tasks={() => handleOpenLesson('bai-12', 'tasks')}
                onStartLesson13Tasks={() => handleOpenLesson('bai-13', 'tasks')}
                onStartLesson14Tasks={() => handleOpenLesson('bai-14', 'tasks')}
                onStartLesson15Tasks={() => handleOpenLesson('bai-15', 'tasks')}
                onStartLesson16Tasks={() => handleOpenLesson('bai-16', 'tasks')}
                onStartReviewHk1Tasks={() =>
                  handleOpenLesson('on-tap-hk1', 'tasks')
                }
                onStartReviewHk2Tasks={() =>
                  handleOpenLesson('on-tap-hk2', 'tasks')
                }
                onOpenSandbox={() => handleNavigate('sandbox')}
              />
            )}

            {route === 'lesson' && (
              <LessonWorkspaceView
                key={`${activeLessonId}-${activeLessonTab}-${activeTaskId}`}
                lessonId={activeLessonId}
                initialTab={activeLessonTab}
                initialTaskId={activeTaskId}
                sessionId={activeSession?.sessionId}
                activeStudent={activeSessionStudent}
                ppctByItemId={appState.ppctByItemId}
                taskTrees={appState.taskTrees}
                taskProgress={appState.taskProgress}
                sessionRecords={sessionRecords}
                selfAssessment={appState.selfAssessment}
                lesson1Workspace={lesson1Workspace}
                lesson1TaskProgress={lesson1TaskProgress}
                lesson1SelfAssessment={lesson1SelfAssessment}
                lesson2Workspace={lesson2Workspace}
                lesson2TaskProgress={lesson2TaskProgress}
                lesson2SelfAssessment={lesson2SelfAssessment}
                lesson3Workspace={lesson3Workspace}
                lesson3TaskProgress={lesson3TaskProgress}
                lesson3SelfAssessment={lesson3SelfAssessment}
                lesson5Workspace={lesson5Workspace}
                lesson5TaskProgress={lesson5TaskProgress}
                lesson5SelfAssessment={lesson5SelfAssessment}
                lesson6Workspace={lesson6Workspace}
                lesson6TaskProgress={lesson6TaskProgress}
                lesson6SelfAssessment={lesson6SelfAssessment}
                lesson7Workspace={lesson7Workspace}
                lesson7TaskProgress={lesson7TaskProgress}
                lesson7SelfAssessment={lesson7SelfAssessment}
                lesson8AWorkspace={lesson8AWorkspace}
                lesson8ATaskProgress={lesson8ATaskProgress}
                lesson8ASelfAssessment={lesson8ASelfAssessment}
                lesson9AWorkspace={lesson9AWorkspace}
                lesson9ATaskProgress={lesson9ATaskProgress}
                lesson9ASelfAssessment={lesson9ASelfAssessment}
                lesson10Workspace={lesson10Workspace}
                lesson10TaskProgress={lesson10TaskProgress}
                lesson10SelfAssessment={lesson10SelfAssessment}
                lesson11Workspace={lesson11Workspace}
                lesson11TaskProgress={lesson11TaskProgress}
                lesson11SelfAssessment={lesson11SelfAssessment}
                lesson12Workspace={lesson12Workspace}
                lesson12TaskProgress={lesson12TaskProgress}
                lesson12SelfAssessment={lesson12SelfAssessment}
                lesson13Workspace={lesson13Workspace}
                lesson13TaskProgress={lesson13TaskProgress}
                lesson13SelfAssessment={lesson13SelfAssessment}
                lesson14Workspace={lesson14Workspace}
                lesson14TaskProgress={lesson14TaskProgress}
                lesson14SelfAssessment={lesson14SelfAssessment}
                lesson15Workspace={lesson15Workspace}
                lesson15TaskProgress={lesson15TaskProgress}
                lesson15SelfAssessment={lesson15SelfAssessment}
                lesson16Workspace={lesson16Workspace}
                lesson16TaskProgress={lesson16TaskProgress}
                lesson16SelfAssessment={lesson16SelfAssessment}
                reviewHk1Workspace={reviewHk1Workspace}
                reviewHk1TaskProgress={reviewHk1TaskProgress}
                reviewHk1SelfAssessment={reviewHk1SelfAssessment}
                reviewHk2Workspace={reviewHk2Workspace}
                reviewHk2TaskProgress={reviewHk2TaskProgress}
                reviewHk2SelfAssessment={reviewHk2SelfAssessment}
                onBackHome={() => handleNavigate('home')}
                onBackToLearn={() => handleNavigate('learn')}
                onOpenSandbox={() => handleNavigate('sandbox')}
                onOpenProgress={() => handleOpenProgressForLesson(activeLessonId)}
                onOpenLesson={handleOpenLesson}
                onOpenSampleLesson4={() => handleOpenLesson('bai-4', 'discover')}
                onUpdateTaskTree={handleUpdateTaskTree}
                onUpdateTaskProgress={handleUpdateTaskProgress}
                onUpdateLesson1Workspace={handleUpdateLesson1Workspace}
                onUpdateLesson1TaskProgress={handleUpdateLesson1TaskProgress}
                onUpdateLesson1SelfAssessment={setLesson1SelfAssessment}
                onUpdateLesson2Workspace={handleUpdateLesson2Workspace}
                onUpdateLesson2TaskProgress={handleUpdateLesson2TaskProgress}
                onUpdateLesson2SelfAssessment={setLesson2SelfAssessment}
                onUpdateLesson3Workspace={handleUpdateLesson3Workspace}
                onUpdateLesson3TaskProgress={handleUpdateLesson3TaskProgress}
                onUpdateLesson3SelfAssessment={setLesson3SelfAssessment}
                onUpdateLesson5Workspace={handleUpdateLesson5Workspace}
                onUpdateLesson5TaskProgress={handleUpdateLesson5TaskProgress}
                onUpdateLesson5SelfAssessment={setLesson5SelfAssessment}
                onUpdateLesson6Workspace={handleUpdateLesson6Workspace}
                onUpdateLesson6TaskProgress={handleUpdateLesson6TaskProgress}
                onUpdateLesson6SelfAssessment={setLesson6SelfAssessment}
                onUpdateLesson7Workspace={handleUpdateLesson7Workspace}
                onUpdateLesson7TaskProgress={handleUpdateLesson7TaskProgress}
                onUpdateLesson7SelfAssessment={setLesson7SelfAssessment}
                onUpdateLesson8AWorkspace={handleUpdateLesson8AWorkspace}
                onUpdateLesson8ATaskProgress={handleUpdateLesson8ATaskProgress}
                onUpdateLesson8ASelfAssessment={setLesson8ASelfAssessment}
                onUpdateLesson9AWorkspace={handleUpdateLesson9AWorkspace}
                onUpdateLesson9ATaskProgress={handleUpdateLesson9ATaskProgress}
                onUpdateLesson9ASelfAssessment={setLesson9ASelfAssessment}
                onUpdateLesson10Workspace={handleUpdateLesson10Workspace}
                onUpdateLesson10TaskProgress={handleUpdateLesson10TaskProgress}
                onUpdateLesson10SelfAssessment={setLesson10SelfAssessment}
                onUpdateLesson11Workspace={handleUpdateLesson11Workspace}
                onUpdateLesson11TaskProgress={handleUpdateLesson11TaskProgress}
                onUpdateLesson11SelfAssessment={setLesson11SelfAssessment}
                onUpdateLesson12Workspace={handleUpdateLesson12Workspace}
                onUpdateLesson12TaskProgress={handleUpdateLesson12TaskProgress}
                onUpdateLesson12SelfAssessment={setLesson12SelfAssessment}
                onUpdateLesson13Workspace={handleUpdateLesson13Workspace}
                onUpdateLesson13TaskProgress={handleUpdateLesson13TaskProgress}
                onUpdateLesson13SelfAssessment={setLesson13SelfAssessment}
                onUpdateLesson14Workspace={handleUpdateLesson14Workspace}
                onUpdateLesson14TaskProgress={handleUpdateLesson14TaskProgress}
                onUpdateLesson14SelfAssessment={setLesson14SelfAssessment}
                onUpdateLesson15Workspace={handleUpdateLesson15Workspace}
                onUpdateLesson15TaskProgress={handleUpdateLesson15TaskProgress}
                onUpdateLesson15SelfAssessment={setLesson15SelfAssessment}
                onUpdateLesson16Workspace={handleUpdateLesson16Workspace}
                onUpdateLesson16TaskProgress={handleUpdateLesson16TaskProgress}
                onUpdateLesson16SelfAssessment={setLesson16SelfAssessment}
                onUpdateReviewHk1Workspace={handleUpdateReviewHk1Workspace}
                onUpdateReviewHk1TaskProgress={handleUpdateReviewHk1TaskProgress}
                onUpdateReviewHk1SelfAssessment={setReviewHk1SelfAssessment}
                onUpdateReviewHk2Workspace={handleUpdateReviewHk2Workspace}
                onUpdateReviewHk2TaskProgress={handleUpdateReviewHk2TaskProgress}
                onUpdateReviewHk2SelfAssessment={setReviewHk2SelfAssessment}
                onRecordAttempt={handleRecordAttempt}
                onUpdateSelfAssessment={handleUpdateSelfAssessment}
              />
            )}

            {route === 'sandbox' && (
              <SandboxView
                nodes={appState.sandboxNodes}
                onChangeNodes={handleUpdateSandboxNodes}
                onResetSandbox={handleResetSandbox}
                onStartChallenges={() => handleOpenLesson('bai-4', 'tasks')}
                onBackHome={() => handleNavigate('home')}
              />
            )}

            {route === 'progress' && (
              <ProgressProfileView
                initialLessonId={progressInitialLessonId}
                activeStudent={activeSessionStudent}
                activeClassName={activeSessionClassName}
                sessionId={activeSession?.sessionId}
                recordingEnvironment={
                  appState.recordingEnvironment === 'classroom-pilot'
                    ? 'classroom-pilot'
                    : 'sample-test'
                }
                sessionRecords={sessionRecords}
                taskProgress={appState.taskProgress}
                selfAssessment={appState.selfAssessment}
                lesson1TaskProgress={lesson1TaskProgress}
                lesson1SelfAssessment={lesson1SelfAssessment}
                lesson2TaskProgress={lesson2TaskProgress}
                lesson2SelfAssessment={lesson2SelfAssessment}
                taskProgressByLesson={{
                  'bai-1': lesson1TaskProgress,
                  'bai-2': lesson2TaskProgress,
                  'bai-3': lesson3TaskProgress,
                  'bai-4': appState.taskProgress,
                  'bai-5': lesson5TaskProgress,
                  'bai-6': lesson6TaskProgress,
                  'bai-7': lesson7TaskProgress,
                  'bai-8a': lesson8ATaskProgress,
                  'bai-9a': lesson9ATaskProgress,
                  'bai-10': lesson10TaskProgress,
                  'bai-11': lesson11TaskProgress,
                  'bai-12': lesson12TaskProgress,
                  'bai-13': lesson13TaskProgress,
                  'bai-14': lesson14TaskProgress,
                  'bai-15': lesson15TaskProgress,
                  'bai-16': lesson16TaskProgress,
                  'on-tap-hk1': reviewHk1TaskProgress,
                  'on-tap-hk2': reviewHk2TaskProgress,
                }}
                selfAssessmentByLesson={{
                  'bai-1': lesson1SelfAssessment,
                  'bai-2': lesson2SelfAssessment,
                  'bai-3': lesson3SelfAssessment,
                  'bai-4': appState.selfAssessment,
                  'bai-5': lesson5SelfAssessment,
                  'bai-6': lesson6SelfAssessment,
                  'bai-7': lesson7SelfAssessment,
                  'bai-8a': lesson8ASelfAssessment,
                  'bai-9a': lesson9ASelfAssessment,
                  'bai-10': lesson10SelfAssessment,
                  'bai-11': lesson11SelfAssessment,
                  'bai-12': lesson12SelfAssessment,
                  'bai-13': lesson13SelfAssessment,
                  'bai-14': lesson14SelfAssessment,
                  'bai-15': lesson15SelfAssessment,
                  'bai-16': lesson16SelfAssessment,
                  'on-tap-hk1': reviewHk1SelfAssessment,
                  'on-tap-hk2': reviewHk2SelfAssessment,
                }}
                hasExportedResults={hasExportedSessionResults}
                onResultsExported={() => setHasExportedSessionResults(true)}
                onBackHome={() => handleNavigate('home')}
                onEndSession={handleRequestEndStudentSession}
                onGoToTask={(taskId, lessonId = 'bai-4') =>
                  handleOpenLesson(lessonId, 'tasks', taskId)
                }
                onGoToSelfAssessment={(lessonId = 'bai-4') =>
                  handleOpenLesson(lessonId, 'self-check')
                }
              />
            )}

            {route === 'help' && (
              <HelpView
                onBackHome={() => handleNavigate('home')}
                onStartPractice={() => handleOpenLesson('bai-4', 'tasks')}
                onGoToResults={() => handleNavigate('progress')}
              />
            )}
          </>
        )}
      </main>

      {/* Hộp nhắc nhở học sinh tải tệp kết quả JSON trước khi kết thúc phiên */}
      {showEndSessionConfirmModal && activeSessionStudent && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-amber-700">
                  Nhắc nhở trước khi kết thúc phiên
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                  Em nhớ tải kết quả cho cô nhé!
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowEndSessionConfirmModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Đóng hộp nhắc"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              Trong phiên này em đã lưu <strong>{sessionRecords.length} lượt thực hành</strong> nhưng chưa tải tệp kết quả về máy. Nếu kết thúc phiên ngay, màn hình sẽ xóa phiên làm bài hiện tại để nhường máy cho bạn tiếp theo.
            </p>

            {modalDownloadNotice && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-emerald-950 font-semibold">
                {modalDownloadNotice}
              </div>
            )}

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  let downloadedName = '';
                  const ok = exportStudentResultsToJson(
                    activeSessionStudent,
                    activeSessionClassName,
                    sessionRecords,
                    activeSession?.sessionId,
                    'all',
                    (name) => {
                      downloadedName = name;
                    }
                  );
                  if (ok) {
                    setHasExportedSessionResults(true);
                    setModalDownloadNotice(
                      `Đã tạo tệp kết quả "${downloadedName}". Em hãy gửi tệp cho cô giáo theo hướng dẫn (tệp mới được tải xuống máy tính này).`
                    );
                  }
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 text-white text-sm font-extrabold hover:bg-blue-700 cursor-pointer min-h-[48px]"
              >
                <Download size={17} />
                <span>Nộp kết quả cho cô giáo</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowEndSessionConfirmModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs sm:text-sm font-bold hover:bg-slate-50 cursor-pointer"
                >
                  Quay lại làm tiếp
                </button>
                <button
                  type="button"
                  onClick={handleEndStudentSession}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-xs sm:text-sm font-bold hover:bg-rose-700 cursor-pointer"
                >
                  Kết thúc phiên ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            TIN HỌC 5 – EM LÀM CHỦ CÔNG NGHỆ · GV {SCHOOL_CONTEXT.teacherName} ·{' '}
            {SCHOOL_CONTEXT.schoolName} · Năm học {SCHOOL_CONTEXT.schoolYear}
          </div>
          <div>
            {effectiveRecordingEnv === 'classroom-pilot'
              ? 'Lưu trữ cục bộ (localStorage) — chưa có máy chủ xác thực bảo mật; bảo vệ thông tin cá nhân trên máy dùng chung.'
              : 'Bản thử nghiệm lưu cục bộ (localStorage) — dữ liệu kiểm thử, chưa có máy chủ xác thực bảo mật.'}
          </div>
        </div>
      </footer>
    </div>
  );
}
