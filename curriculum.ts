export type AppRoute =
  | 'session-start'
  | 'home'
  | 'learn'
  | 'practice'
  | 'lesson'
  | 'sandbox'
  | 'progress'
  | 'help'
  | 'teacher-gate'
  | 'teacher';

export type UserMode = 'student' | 'teacher';

export type LessonTab = 'discover' | 'practice' | 'tasks' | 'self-check';

export interface ActiveStudentSession {
  sessionId: string;
  studentId: string;
  classId: string;
  studentName: string;
  className: string;
  startedAt: string;
}

export type NodeType = 'drive' | 'folder' | 'file';

export type FileKind = 'docx' | 'pptx' | 'png' | 'mp3';

export interface FSNode {
  id: string;
  name: string;
  type: NodeType;
  fileKind?: FileKind;
  parentId: string | null;
  locked?: boolean;
  moveLocked?: boolean;
}

export type FolderSkillKey =
  | 'create-folder'
  | 'create-file'
  | 'move-file'
  | 'rename-node'
  | 'search-file';

export interface ValidationStepResult {
  label: string;
  done: boolean;
  errorFeedback?: string;
  hintStep: string;
  skillKey?: string;
  skillLabel?: string;
}

export interface ValidationResult {
  passed: boolean;
  steps: ValidationStepResult[];
  summaryMessage: string;
}

export interface HintLevelsContent {
  level1: string; // Mức 1: Nhắc lại yêu cầu
  level2: string; // Mức 2: Gợi ý thao tác
  level3: string; // Mức 3: Hướng dẫn từng bước tổng quát (kèm chi tiết từng bước bên dưới)
}

export type TaskDifficulty = 'basic' | 'medium' | 'advanced';

export interface LessonTask {
  id: string;
  order: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  story: string;
  objectives: string[];
  hintLevels?: HintLevelsContent;
  initialNodes: FSNode[];
  initialSelectedFolderId: string;
  validate: (nodes: FSNode[]) => ValidationResult;
}

export interface LessonDefinition {
  id: string;
  numberLabel: string;
  title: string;
  textbook: string;
  topic: string;
  summary: string;
  status: 'ready' | 'upcoming';
  tasks: LessonTask[];
}

export interface TopicDefinition {
  id: string;
  order: number;
  title: string;
  subtitle: string;
}

export type LessonReadinessStatus =
  | 'completed'
  | 'in-progress'
  | 'pending-approval';

export interface LessonPpctMeta {
  periods: string;
  week: string;
  objectives: string;
  digitalCompetency: string;
  aiIntegration: string;
  approved: boolean;
  readinessStatus?: LessonReadinessStatus;
  selfStudyVideoUrl?: string;
  selfStudyVideoTitle?: string;
  qrTargetUrl?: string;
  qrImageDataUrl?: string;
  qrCaption?: string;
}

export interface CurriculumItem {
  id: string;
  code: string;
  order: number;
  kind: 'lesson' | 'review';
  topicId: string;
  numberLabel: string;
  title: string;
  hasSampleContent: boolean; // Chỉ true cho Bài 4 – Cây thư mục ở giai đoạn hiện tại
  defaultPpct: LessonPpctMeta;
}

export interface SharedTaskDescriptor {
  id: string;
  order: number;
  title: string;
  difficulty: TaskDifficulty;
  difficultyLabel: string;
  criteriaVersion: string;
  /** Chỉ so sánh tiến bộ giữa các lượt có cùng taskId hoặc cùng equivalentGroupId đã xác định */
  equivalentGroupId: string;
}

export interface SharedSkillDescriptor {
  key: string;
  label: string;
  description: string;
}

export interface SharedLessonAssessmentSpec {
  lessonId: string;
  criteriaVersion: string;
  tasks: SharedTaskDescriptor[];
  skills: SharedSkillDescriptor[];
}

export interface TaskProgress {
  taskId: string;
  attempts: number;
  hintsUsed: number;
  elapsedSeconds: number;
  correctActions?: number;
  wrongActions?: number;
  completed: boolean;
  bestTimeSeconds: number | null;
  lastUpdatedAt: string | null;
  lastErrorSummary: string | null;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SelfAssessmentState {
  skills: Record<string, 'mastered' | 'practicing' | 'need-help'>;
  quizAnswers: Record<string, number>;
  reflectionNote: string;
  updatedAt: string | null;
}

export interface SimulatedClass {
  id: string;
  name: string;
  schoolYear: string;
  note: string;
}

export interface SimulatedStudent {
  id: string;
  classId: string;
  name: string;
  stt?: number;
  isSimulated: boolean;
}

export interface RecordedStepOutcome {
  skillKey: string;
  skillLabel: string;
  label: string;
  done: boolean;
}

export type DataEnvironment = 'sample-test' | 'classroom-pilot';

export interface PracticeAttemptRecord {
  recordId: string;
  sessionId?: string;
  studentId: string;
  classId: string;
  lessonId: string;
  taskId: string;
  criteriaVersion?: string;
  startedAt?: string;
  endedAt?: string;
  recordedAt: string;
  durationSeconds: number;
  turnDurationSeconds?: number;
  attempts: number;
  result: string;
  passedSteps: number;
  totalSteps: number;
  hintsUsed: number;
  maxHintLevelUsed?: 0 | 1 | 2 | 3;
  correctActions?: number;
  wrongActions?: number;
  turnCorrectActions?: number;
  turnErrors?: number;
  turnHintsUsed?: number;
  stepResults?: RecordedStepOutcome[];
  completionStatus: 'Hoàn thành' | 'Chưa hoàn thành';
  isSimulatedTest: boolean;
  isSampleData?: boolean;
  dataEnvironment?: DataEnvironment;
  dataOrigin?: string;
  errorNote: string | null;
}

export interface AnonymousTrialRecord {
  sessionId: string;
  studentLabel: string;
  isCurrentBrowser: boolean;
  recordedDate: string;
  tasks: Record<string, TaskProgress>;
  selfQuizScore: number | null;
}

export interface LocalAppState {
  lessonId: string;
  userMode: UserMode;
  activeClassId: string;
  activeStudentId: string;
  recordingEnvironment?: DataEnvironment;
  simulatedClasses: SimulatedClass[];
  simulatedStudents: SimulatedStudent[];
  ppctByItemId: Record<string, LessonPpctMeta>;
  practiceRecords: PracticeAttemptRecord[];
  taskProgress: Record<string, TaskProgress>;
  taskTrees: Record<string, FSNode[]>;
  sandboxNodes: FSNode[];
  selfAssessment: SelfAssessmentState;
}
