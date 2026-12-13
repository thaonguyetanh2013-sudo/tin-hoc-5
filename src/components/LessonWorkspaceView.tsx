import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  FileImage,
  FileText,
  Folder,
  FolderOpen,
  Hammer,
  HardDrive,
  MonitorPlay,
} from 'lucide-react';
import {
  CURRICULUM_ITEMS,
  TOPICS,
  getLessonReadinessLabel,
  resolveLessonReadiness,
} from '../data/curriculum16';
import {
  Lesson1WorkspaceState,
  createInitialLesson1TaskProgressMap,
  createInitialLesson1WorkspaceState,
} from '../data/lesson1';
import {
  Lesson2WorkspaceState,
  createInitialLesson2TaskProgressMap,
  createInitialLesson2WorkspaceState,
} from '../data/lesson2';
import {
  LESSON_3_FINAL_QUIZ,
  LESSON_3_SELF_CHECK_SKILLS,
  Lesson3WorkspaceState,
  createInitialLesson3TaskProgressMap,
  createInitialLesson3WorkspaceState,
} from '../data/lesson3';
import { LESSON_4 } from '../data/lesson4';
import {
  LESSON_5_FINAL_QUIZ,
  LESSON_5_SELF_CHECK_SKILLS,
  Lesson5WorkspaceState,
  createInitialLesson5TaskProgressMap,
  createInitialLesson5WorkspaceState,
} from '../data/lesson5';
import {
  LESSON_6_FINAL_QUIZ,
  LESSON_6_SELF_CHECK_SKILLS,
  Lesson6WorkspaceState,
  createInitialLesson6TaskProgressMap,
  createInitialLesson6WorkspaceState,
} from '../data/lesson6';
import {
  LESSON_7_FINAL_QUIZ,
  LESSON_7_SELF_CHECK_SKILLS,
  Lesson7WorkspaceState,
  createInitialLesson7TaskProgressMap,
  createInitialLesson7WorkspaceState,
} from '../data/lesson7';
import {
  LESSON_8A_FINAL_QUIZ,
  LESSON_8A_SELF_CHECK_SKILLS,
  Lesson8AWorkspaceState,
  createInitialLesson8ATaskProgressMap,
  createInitialLesson8AWorkspaceState,
} from '../data/lesson8a';
import {
  LESSON_9A_FINAL_QUIZ,
  LESSON_9A_SELF_CHECK_SKILLS,
  Lesson9AWorkspaceState,
  createInitialLesson9ATaskProgressMap,
  createInitialLesson9AWorkspaceState,
} from '../data/lesson9a';
import {
  LESSON_10_FINAL_QUIZ,
  LESSON_10_SELF_CHECK_SKILLS,
  Lesson10WorkspaceState,
  createInitialLesson10TaskProgressMap,
  createInitialLesson10WorkspaceState,
} from '../data/lesson10';
import {
  LESSON_11_FINAL_QUIZ,
  LESSON_11_SELF_CHECK_SKILLS,
  Lesson11WorkspaceState,
  createInitialLesson11TaskProgressMap,
  createInitialLesson11WorkspaceState,
} from '../data/lesson11';
import {
  LESSON_12_FINAL_QUIZ,
  LESSON_12_SELF_CHECK_SKILLS,
  Lesson12WorkspaceState,
  createInitialLesson12TaskProgressMap,
  createInitialLesson12WorkspaceState,
} from '../data/lesson12';
import {
  LESSON_13_FINAL_QUIZ,
  LESSON_13_SELF_CHECK_SKILLS,
  Lesson13WorkspaceState,
  createInitialLesson13TaskProgressMap,
  createInitialLesson13WorkspaceState,
} from '../data/lesson13';
import {
  LESSON_14_FINAL_QUIZ,
  LESSON_14_SELF_CHECK_SKILLS,
  Lesson14WorkspaceState,
  createInitialLesson14TaskProgressMap,
  createInitialLesson14WorkspaceState,
} from '../data/lesson14';
import {
  LESSON_15_FINAL_QUIZ,
  LESSON_15_SELF_CHECK_SKILLS,
  Lesson15WorkspaceState,
  createInitialLesson15TaskProgressMap,
  createInitialLesson15WorkspaceState,
} from '../data/lesson15';
import {
  LESSON_16_FINAL_QUIZ,
  LESSON_16_SELF_CHECK_SKILLS,
  Lesson16WorkspaceState,
  createInitialLesson16TaskProgressMap,
  createInitialLesson16WorkspaceState,
} from '../data/lesson16';
import {
  REVIEW_HK1_FINAL_QUIZ,
  REVIEW_HK1_SELF_CHECK_SKILLS,
  ReviewHk1WorkspaceState,
  createInitialReviewHk1TaskProgressMap,
  createInitialReviewHk1WorkspaceState,
} from '../data/reviewHk1';
import {
  REVIEW_HK2_FINAL_QUIZ,
  REVIEW_HK2_SELF_CHECK_SKILLS,
  ReviewHk2WorkspaceState,
  createInitialReviewHk2TaskProgressMap,
  createInitialReviewHk2WorkspaceState,
} from '../data/reviewHk2';
import {
  FSNode,
  LessonPpctMeta,
  LessonTab,
  PracticeAttemptRecord,
  SelfAssessmentState,
  SimulatedStudent,
  TaskProgress,
} from '../types/curriculum';
import {
  Lesson1ExploreView,
  Lesson1GamesView,
  Lesson1SelfAssessmentView,
} from './Lesson1InteractiveViews';
import { Lesson1PracticeView } from './Lesson1PracticeView';
import {
  Lesson2ExploreView,
  Lesson2GamesView,
  Lesson2SelfAssessmentView,
} from './Lesson2InteractiveViews';
import { Lesson2PracticeView } from './Lesson2PracticeView';
import {
  Lesson3ExploreView,
  Lesson3GamesView,
  Lesson3PracticeView,
} from './Lesson3Views';
import {
  Lesson5ExploreView,
  Lesson5GamesView,
  Lesson5PracticeView,
} from './Lesson5Views';
import {
  Lesson6ExploreView,
  Lesson6GamesView,
  Lesson6PracticeView,
} from './Lesson6Views';
import {
  Lesson7ExploreView,
  Lesson7GamesView,
  Lesson7PracticeView,
} from './Lesson7Views';
import {
  Lesson8AExploreView,
  Lesson8AGamesView,
  Lesson8APracticeView,
} from './Lesson8AViews';
import {
  Lesson9AExploreView,
  Lesson9AGamesView,
  Lesson9APracticeView,
} from './Lesson9AViews';
import {
  Lesson10ExploreView,
  Lesson10GamesView,
  Lesson10PracticeView,
} from './Lesson10Views';
import {
  Lesson11ExploreView,
  Lesson11GamesView,
  Lesson11PracticeView,
} from './Lesson11Views';
import {
  Lesson12ExploreView,
  Lesson12GamesView,
  Lesson12PracticeView,
} from './Lesson12Views';
import {
  Lesson13ExploreView,
  Lesson13GamesView,
  Lesson13PracticeView,
} from './Lesson13Views';
import {
  Lesson14ExploreView,
  Lesson14GamesView,
  Lesson14PracticeView,
} from './Lesson14Views';
import {
  Lesson15ExploreView,
  Lesson15GamesView,
  Lesson15PracticeView,
} from './Lesson15Views';
import {
  Lesson16ExploreView,
  Lesson16GamesView,
  Lesson16PracticeView,
} from './Lesson16Views';
import {
  ReviewHk1ExploreView,
  ReviewHk1GamesView,
  ReviewHk1PracticeView,
} from './ReviewHk1Views';
import {
  ReviewHk2ExploreView,
  ReviewHk2GamesView,
  ReviewHk2PracticeView,
} from './ReviewHk2Views';
import { ReviewQuizAttemptSummary } from './ReviewQuizEngine';
import { ReviewSelfAssessmentView } from './ReviewSelfAssessmentView';
import {
  AttemptRecordPayload,
  LessonChallengeView,
} from './LessonChallengeView';
import { LessonVideoQrCard } from './LessonVideoQrCard';
import { RobotMascot } from './RobotMascot';
import { SelfAssessmentView } from './SelfAssessmentView';
import { SharedLessonActivities } from './SharedLessonActivities';
import { SharedLessonSelfAssessmentView } from './SharedLessonSelfAssessmentView';

interface LessonWorkspaceViewProps {
  lessonId: string;
  initialTab?: LessonTab;
  initialTaskId?: string;
  sessionId?: string;
  activeStudent: SimulatedStudent;
  ppctByItemId: Record<string, LessonPpctMeta>;
  taskTrees: Record<string, FSNode[]>;
  taskProgress: Record<string, TaskProgress>;
  sessionRecords: PracticeAttemptRecord[];
  selfAssessment: SelfAssessmentState;
  lesson1Workspace?: Lesson1WorkspaceState;
  lesson1TaskProgress?: Record<string, TaskProgress>;
  lesson1SelfAssessment?: SelfAssessmentState;
  lesson2Workspace?: Lesson2WorkspaceState;
  lesson2TaskProgress?: Record<string, TaskProgress>;
  lesson2SelfAssessment?: SelfAssessmentState;
  lesson3Workspace?: Lesson3WorkspaceState;
  lesson3TaskProgress?: Record<string, TaskProgress>;
  lesson3SelfAssessment?: SelfAssessmentState;
  lesson5Workspace?: Lesson5WorkspaceState;
  lesson5TaskProgress?: Record<string, TaskProgress>;
  lesson5SelfAssessment?: SelfAssessmentState;
  lesson6Workspace?: Lesson6WorkspaceState;
  lesson6TaskProgress?: Record<string, TaskProgress>;
  lesson6SelfAssessment?: SelfAssessmentState;
  lesson7Workspace?: Lesson7WorkspaceState;
  lesson7TaskProgress?: Record<string, TaskProgress>;
  lesson7SelfAssessment?: SelfAssessmentState;
  lesson8AWorkspace?: Lesson8AWorkspaceState;
  lesson8ATaskProgress?: Record<string, TaskProgress>;
  lesson8ASelfAssessment?: SelfAssessmentState;
  lesson9AWorkspace?: Lesson9AWorkspaceState;
  lesson9ATaskProgress?: Record<string, TaskProgress>;
  lesson9ASelfAssessment?: SelfAssessmentState;
  lesson10Workspace?: Lesson10WorkspaceState;
  lesson10TaskProgress?: Record<string, TaskProgress>;
  lesson10SelfAssessment?: SelfAssessmentState;
  lesson11Workspace?: Lesson11WorkspaceState;
  lesson11TaskProgress?: Record<string, TaskProgress>;
  lesson11SelfAssessment?: SelfAssessmentState;
  lesson12Workspace?: Lesson12WorkspaceState;
  lesson12TaskProgress?: Record<string, TaskProgress>;
  lesson12SelfAssessment?: SelfAssessmentState;
  lesson13Workspace?: Lesson13WorkspaceState;
  lesson13TaskProgress?: Record<string, TaskProgress>;
  lesson13SelfAssessment?: SelfAssessmentState;
  lesson14Workspace?: Lesson14WorkspaceState;
  lesson14TaskProgress?: Record<string, TaskProgress>;
  lesson14SelfAssessment?: SelfAssessmentState;
  lesson15Workspace?: Lesson15WorkspaceState;
  lesson15TaskProgress?: Record<string, TaskProgress>;
  lesson15SelfAssessment?: SelfAssessmentState;
  lesson16Workspace?: Lesson16WorkspaceState;
  lesson16TaskProgress?: Record<string, TaskProgress>;
  lesson16SelfAssessment?: SelfAssessmentState;
  reviewHk1Workspace?: ReviewHk1WorkspaceState;
  reviewHk1TaskProgress?: Record<string, TaskProgress>;
  reviewHk1SelfAssessment?: SelfAssessmentState;
  reviewHk2Workspace?: ReviewHk2WorkspaceState;
  reviewHk2TaskProgress?: Record<string, TaskProgress>;
  reviewHk2SelfAssessment?: SelfAssessmentState;
  onBackHome: () => void;
  onBackToLearn: () => void;
  onOpenSandbox: () => void;
  onOpenProgress: () => void;
  onOpenLesson?: (lessonId: string, initialTab?: LessonTab) => void;
  onOpenSampleLesson4?: () => void;
  onUpdateTaskTree: (taskId: string, nextNodes: FSNode[]) => void;
  onUpdateTaskProgress: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson1Workspace?: (
    updater: (prev: Lesson1WorkspaceState) => Lesson1WorkspaceState
  ) => void;
  onUpdateLesson1TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson1SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson2Workspace?: (
    updater: (prev: Lesson2WorkspaceState) => Lesson2WorkspaceState
  ) => void;
  onUpdateLesson2TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson2SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson3Workspace?: (
    updater: (prev: Lesson3WorkspaceState) => Lesson3WorkspaceState
  ) => void;
  onUpdateLesson3TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson3SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson5Workspace?: (
    updater: (prev: Lesson5WorkspaceState) => Lesson5WorkspaceState
  ) => void;
  onUpdateLesson5TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson5SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson6Workspace?: (
    updater: (prev: Lesson6WorkspaceState) => Lesson6WorkspaceState
  ) => void;
  onUpdateLesson6TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson6SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson7Workspace?: (
    updater: (prev: Lesson7WorkspaceState) => Lesson7WorkspaceState
  ) => void;
  onUpdateLesson7TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson7SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson8AWorkspace?: (
    updater: (prev: Lesson8AWorkspaceState) => Lesson8AWorkspaceState
  ) => void;
  onUpdateLesson8ATaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson8ASelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson9AWorkspace?: (
    updater: (prev: Lesson9AWorkspaceState) => Lesson9AWorkspaceState
  ) => void;
  onUpdateLesson9ATaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson9ASelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson10Workspace?: (
    updater: (prev: Lesson10WorkspaceState) => Lesson10WorkspaceState
  ) => void;
  onUpdateLesson10TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson10SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson11Workspace?: (
    updater: (prev: Lesson11WorkspaceState) => Lesson11WorkspaceState
  ) => void;
  onUpdateLesson11TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson11SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson12Workspace?: (
    updater: (prev: Lesson12WorkspaceState) => Lesson12WorkspaceState
  ) => void;
  onUpdateLesson12TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson12SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson13Workspace?: (
    updater: (prev: Lesson13WorkspaceState) => Lesson13WorkspaceState
  ) => void;
  onUpdateLesson13TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson13SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson14Workspace?: (
    updater: (prev: Lesson14WorkspaceState) => Lesson14WorkspaceState
  ) => void;
  onUpdateLesson14TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson14SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson15Workspace?: (
    updater: (prev: Lesson15WorkspaceState) => Lesson15WorkspaceState
  ) => void;
  onUpdateLesson15TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson15SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateLesson16Workspace?: (
    updater: (prev: Lesson16WorkspaceState) => Lesson16WorkspaceState
  ) => void;
  onUpdateLesson16TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateLesson16SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateReviewHk1Workspace?: (
    updater: (prev: ReviewHk1WorkspaceState) => ReviewHk1WorkspaceState
  ) => void;
  onUpdateReviewHk1TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateReviewHk1SelfAssessment?: (next: SelfAssessmentState) => void;
  onUpdateReviewHk2Workspace?: (
    updater: (prev: ReviewHk2WorkspaceState) => ReviewHk2WorkspaceState
  ) => void;
  onUpdateReviewHk2TaskProgress?: (
    taskId: string,
    updater: (prev: TaskProgress) => TaskProgress
  ) => void;
  onUpdateReviewHk2SelfAssessment?: (next: SelfAssessmentState) => void;
  onRecordAttempt: (payload: AttemptRecordPayload) => void;
  onUpdateSelfAssessment: (next: SelfAssessmentState) => void;
}

const LESSON_FOUR_STEPS: { id: LessonTab; order: string; label: string }[] = [
  { id: 'discover', order: 'Bước 1', label: 'Khám phá' },
  { id: 'practice', order: 'Bước 2', label: 'Luyện tập' },
  { id: 'tasks', order: 'Bước 3', label: 'Thực hành' },
  { id: 'self-check', order: 'Bước 4', label: 'Tự đánh giá' },
];

const CONCEPT_NODES = [
  {
    id: 'drive',
    label: 'Ổ đĩa D:',
    role: 'Thư mục gốc (Ổ đĩa)',
    path: 'Ổ đĩa D:',
    explanation:
      'Nơi bắt đầu của cây thư mục, chứa toàn bộ các thư mục và tệp tin bên trong.',
  },
  {
    id: 'hoctap',
    label: 'Học tập',
    role: 'Thư mục mẹ của Toán và Tin học',
    path: 'Ổ đĩa D: > Học tập',
    explanation:
      'Thư mục "Học tập" nằm trong Ổ đĩa D: và là thư mục mẹ chứa các thư mục môn học bên trong.',
  },
  {
    id: 'tinhoc',
    label: 'Tin học',
    role: 'Thư mục con của Học tập',
    path: 'Ổ đĩa D: > Học tập > Tin học',
    explanation:
      'Thư mục "Tin học" nằm bên trong "Học tập", giúp lưu riêng bài tập môn Tin học cho gọn gàng.',
  },
  {
    id: 'baitap',
    label: 'Bài tập 1.docx',
    role: 'Tệp văn bản',
    path: 'Ổ đĩa D: > Học tập > Tin học > Bài tập 1.docx',
    explanation:
      'Tệp tin nằm ở nhánh cuối cây thư mục. Đuôi ".docx" cho biết đây là tệp văn bản.',
  },
  {
    id: 'anh',
    label: 'Ảnh lớp học.png',
    role: 'Tệp hình ảnh',
    path: 'Ổ đĩa D: > Ảnh lớp học.png',
    explanation:
      'Tệp này đang nằm trực tiếp ngoài Ổ đĩa D:. Ta có thể kéo thả vào một thư mục phù hợp để dễ tìm hơn.',
  },
];

export const LessonWorkspaceView: React.FC<LessonWorkspaceViewProps> = ({
  lessonId,
  initialTab = 'discover',
  initialTaskId = 'task-1',
  sessionId,
  activeStudent,
  ppctByItemId,
  taskTrees,
  taskProgress,
  sessionRecords,
  selfAssessment,
  lesson1Workspace,
  lesson1TaskProgress,
  lesson1SelfAssessment,
  lesson2Workspace,
  lesson2TaskProgress,
  lesson2SelfAssessment,
  lesson3Workspace,
  lesson3TaskProgress,
  lesson3SelfAssessment,
  lesson5Workspace,
  lesson5TaskProgress,
  lesson5SelfAssessment,
  lesson6Workspace,
  lesson6TaskProgress,
  lesson6SelfAssessment,
  lesson7Workspace,
  lesson7TaskProgress,
  lesson7SelfAssessment,
  lesson8AWorkspace,
  lesson8ATaskProgress,
  lesson8ASelfAssessment,
  lesson9AWorkspace,
  lesson9ATaskProgress,
  lesson9ASelfAssessment,
  lesson10Workspace,
  lesson10TaskProgress,
  lesson10SelfAssessment,
  lesson11Workspace,
  lesson11TaskProgress,
  lesson11SelfAssessment,
  lesson12Workspace,
  lesson12TaskProgress,
  lesson12SelfAssessment,
  lesson13Workspace,
  lesson13TaskProgress,
  lesson13SelfAssessment,
  lesson14Workspace,
  lesson14TaskProgress,
  lesson14SelfAssessment,
  lesson15Workspace,
  lesson15TaskProgress,
  lesson15SelfAssessment,
  lesson16Workspace,
  lesson16TaskProgress,
  lesson16SelfAssessment,
  reviewHk1Workspace,
  reviewHk1TaskProgress,
  reviewHk1SelfAssessment,
  reviewHk2Workspace,
  reviewHk2TaskProgress,
  reviewHk2SelfAssessment,
  onBackHome,
  onBackToLearn,
  onOpenSandbox,
  onOpenProgress,
  onOpenLesson,
  onOpenSampleLesson4,
  onUpdateTaskTree,
  onUpdateTaskProgress,
  onUpdateLesson1Workspace,
  onUpdateLesson1TaskProgress,
  onUpdateLesson1SelfAssessment,
  onUpdateLesson2Workspace,
  onUpdateLesson2TaskProgress,
  onUpdateLesson2SelfAssessment,
  onUpdateLesson3Workspace,
  onUpdateLesson3TaskProgress,
  onUpdateLesson3SelfAssessment,
  onUpdateLesson5Workspace,
  onUpdateLesson5TaskProgress,
  onUpdateLesson5SelfAssessment,
  onUpdateLesson6Workspace,
  onUpdateLesson6TaskProgress,
  onUpdateLesson6SelfAssessment,
  onUpdateLesson7Workspace,
  onUpdateLesson7TaskProgress,
  onUpdateLesson7SelfAssessment,
  onUpdateLesson8AWorkspace,
  onUpdateLesson8ATaskProgress,
  onUpdateLesson8ASelfAssessment,
  onUpdateLesson9AWorkspace,
  onUpdateLesson9ATaskProgress,
  onUpdateLesson9ASelfAssessment,
  onUpdateLesson10Workspace,
  onUpdateLesson10TaskProgress,
  onUpdateLesson10SelfAssessment,
  onUpdateLesson11Workspace,
  onUpdateLesson11TaskProgress,
  onUpdateLesson11SelfAssessment,
  onUpdateLesson12Workspace,
  onUpdateLesson12TaskProgress,
  onUpdateLesson12SelfAssessment,
  onUpdateLesson13Workspace,
  onUpdateLesson13TaskProgress,
  onUpdateLesson13SelfAssessment,
  onUpdateLesson14Workspace,
  onUpdateLesson14TaskProgress,
  onUpdateLesson14SelfAssessment,
  onUpdateLesson15Workspace,
  onUpdateLesson15TaskProgress,
  onUpdateLesson15SelfAssessment,
  onUpdateLesson16Workspace,
  onUpdateLesson16TaskProgress,
  onUpdateLesson16SelfAssessment,
  onUpdateReviewHk1Workspace,
  onUpdateReviewHk1TaskProgress,
  onUpdateReviewHk1SelfAssessment,
  onUpdateReviewHk2Workspace,
  onUpdateReviewHk2TaskProgress,
  onUpdateReviewHk2SelfAssessment,
  onRecordAttempt,
  onUpdateSelfAssessment,
}) => {
  const [activeTab, setActiveTab] = useState<LessonTab>(initialTab);
  const [selectedConceptId, setSelectedConceptId] = useState<string>('hoctap');
  const [hk1QuizSummary, setHk1QuizSummary] =
    useState<ReviewQuizAttemptSummary | null>(null);
  const [hk2QuizSummary, setHk2QuizSummary] =
    useState<ReviewQuizAttemptSummary | null>(null);

  const [fallbackL1Workspace, setFallbackL1Workspace] =
    useState<Lesson1WorkspaceState>(() => createInitialLesson1WorkspaceState());
  const [fallbackL1Progress, setFallbackL1Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson1TaskProgressMap());
  const [fallbackL1Self, setFallbackL1Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL2Workspace, setFallbackL2Workspace] =
    useState<Lesson2WorkspaceState>(() => createInitialLesson2WorkspaceState());
  const [fallbackL2Progress, setFallbackL2Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson2TaskProgressMap());
  const [fallbackL2Self, setFallbackL2Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL3Workspace, setFallbackL3Workspace] =
    useState<Lesson3WorkspaceState>(() => createInitialLesson3WorkspaceState());
  const [fallbackL3Progress, setFallbackL3Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson3TaskProgressMap());
  const [fallbackL3Self, setFallbackL3Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL5Workspace, setFallbackL5Workspace] =
    useState<Lesson5WorkspaceState>(() => createInitialLesson5WorkspaceState());
  const [fallbackL5Progress, setFallbackL5Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson5TaskProgressMap());
  const [fallbackL5Self, setFallbackL5Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL6Workspace, setFallbackL6Workspace] =
    useState<Lesson6WorkspaceState>(() => createInitialLesson6WorkspaceState());
  const [fallbackL6Progress, setFallbackL6Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson6TaskProgressMap());
  const [fallbackL6Self, setFallbackL6Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL7Workspace, setFallbackL7Workspace] =
    useState<Lesson7WorkspaceState>(() => createInitialLesson7WorkspaceState());
  const [fallbackL7Progress, setFallbackL7Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson7TaskProgressMap());
  const [fallbackL7Self, setFallbackL7Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL8AWorkspace, setFallbackL8AWorkspace] =
    useState<Lesson8AWorkspaceState>(() =>
      createInitialLesson8AWorkspaceState()
    );
  const [fallbackL8AProgress, setFallbackL8AProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson8ATaskProgressMap());
  const [fallbackL8ASelf, setFallbackL8ASelf] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL9AWorkspace, setFallbackL9AWorkspace] =
    useState<Lesson9AWorkspaceState>(() =>
      createInitialLesson9AWorkspaceState()
    );
  const [fallbackL9AProgress, setFallbackL9AProgress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson9ATaskProgressMap());
  const [fallbackL9ASelf, setFallbackL9ASelf] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL10Workspace, setFallbackL10Workspace] =
    useState<Lesson10WorkspaceState>(() =>
      createInitialLesson10WorkspaceState()
    );
  const [fallbackL10Progress, setFallbackL10Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson10TaskProgressMap());
  const [fallbackL10Self, setFallbackL10Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL11Workspace, setFallbackL11Workspace] =
    useState<Lesson11WorkspaceState>(() =>
      createInitialLesson11WorkspaceState()
    );
  const [fallbackL11Progress, setFallbackL11Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson11TaskProgressMap());
  const [fallbackL11Self, setFallbackL11Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL12Workspace, setFallbackL12Workspace] =
    useState<Lesson12WorkspaceState>(() =>
      createInitialLesson12WorkspaceState()
    );
  const [fallbackL12Progress, setFallbackL12Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson12TaskProgressMap());
  const [fallbackL12Self, setFallbackL12Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL13Workspace, setFallbackL13Workspace] =
    useState<Lesson13WorkspaceState>(() =>
      createInitialLesson13WorkspaceState()
    );
  const [fallbackL13Progress, setFallbackL13Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson13TaskProgressMap());
  const [fallbackL13Self, setFallbackL13Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL14Workspace, setFallbackL14Workspace] =
    useState<Lesson14WorkspaceState>(() =>
      createInitialLesson14WorkspaceState()
    );
  const [fallbackL14Progress, setFallbackL14Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson14TaskProgressMap());
  const [fallbackL14Self, setFallbackL14Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL15Workspace, setFallbackL15Workspace] =
    useState<Lesson15WorkspaceState>(() =>
      createInitialLesson15WorkspaceState()
    );
  const [fallbackL15Progress, setFallbackL15Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson15TaskProgressMap());
  const [fallbackL15Self, setFallbackL15Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackL16Workspace, setFallbackL16Workspace] =
    useState<Lesson16WorkspaceState>(() =>
      createInitialLesson16WorkspaceState()
    );
  const [fallbackL16Progress, setFallbackL16Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialLesson16TaskProgressMap());
  const [fallbackL16Self, setFallbackL16Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackHk1Workspace, setFallbackHk1Workspace] =
    useState<ReviewHk1WorkspaceState>(() =>
      createInitialReviewHk1WorkspaceState()
    );
  const [fallbackHk1Progress, setFallbackHk1Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialReviewHk1TaskProgressMap());
  const [fallbackHk1Self, setFallbackHk1Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const [fallbackHk2Workspace, setFallbackHk2Workspace] =
    useState<ReviewHk2WorkspaceState>(() =>
      createInitialReviewHk2WorkspaceState()
    );
  const [fallbackHk2Progress, setFallbackHk2Progress] = useState<
    Record<string, TaskProgress>
  >(() => createInitialReviewHk2TaskProgressMap());
  const [fallbackHk2Self, setFallbackHk2Self] = useState<SelfAssessmentState>({
    skills: {},
    quizAnswers: {},
    reflectionNote: '',
    updatedAt: null,
  });

  const resolvedL1Workspace = lesson1Workspace || fallbackL1Workspace;
  const resolvedL1Progress = lesson1TaskProgress || fallbackL1Progress;
  const resolvedL1Self = lesson1SelfAssessment || fallbackL1Self;

  const resolvedL2Workspace = lesson2Workspace || fallbackL2Workspace;
  const resolvedL2Progress = lesson2TaskProgress || fallbackL2Progress;
  const resolvedL2Self = lesson2SelfAssessment || fallbackL2Self;

  const resolvedL3Workspace = lesson3Workspace || fallbackL3Workspace;
  const resolvedL3Progress = lesson3TaskProgress || fallbackL3Progress;
  const resolvedL3Self = lesson3SelfAssessment || fallbackL3Self;

  const resolvedL5Workspace = lesson5Workspace || fallbackL5Workspace;
  const resolvedL5Progress = lesson5TaskProgress || fallbackL5Progress;
  const resolvedL5Self = lesson5SelfAssessment || fallbackL5Self;

  const resolvedL6Workspace = lesson6Workspace || fallbackL6Workspace;
  const resolvedL6Progress = lesson6TaskProgress || fallbackL6Progress;
  const resolvedL6Self = lesson6SelfAssessment || fallbackL6Self;

  const resolvedL7Workspace = lesson7Workspace || fallbackL7Workspace;
  const resolvedL7Progress = lesson7TaskProgress || fallbackL7Progress;
  const resolvedL7Self = lesson7SelfAssessment || fallbackL7Self;

  const resolvedL8AWorkspace = lesson8AWorkspace || fallbackL8AWorkspace;
  const resolvedL8AProgress = lesson8ATaskProgress || fallbackL8AProgress;
  const resolvedL8ASelf = lesson8ASelfAssessment || fallbackL8ASelf;

  const resolvedL9AWorkspace = lesson9AWorkspace || fallbackL9AWorkspace;
  const resolvedL9AProgress = lesson9ATaskProgress || fallbackL9AProgress;
  const resolvedL9ASelf = lesson9ASelfAssessment || fallbackL9ASelf;

  const resolvedL10Workspace = lesson10Workspace || fallbackL10Workspace;
  const resolvedL10Progress = lesson10TaskProgress || fallbackL10Progress;
  const resolvedL10Self = lesson10SelfAssessment || fallbackL10Self;

  const resolvedL11Workspace = lesson11Workspace || fallbackL11Workspace;
  const resolvedL11Progress = lesson11TaskProgress || fallbackL11Progress;
  const resolvedL11Self = lesson11SelfAssessment || fallbackL11Self;

  const resolvedL12Workspace = lesson12Workspace || fallbackL12Workspace;
  const resolvedL12Progress = lesson12TaskProgress || fallbackL12Progress;
  const resolvedL12Self = lesson12SelfAssessment || fallbackL12Self;

  const resolvedL13Workspace = lesson13Workspace || fallbackL13Workspace;
  const resolvedL13Progress = lesson13TaskProgress || fallbackL13Progress;
  const resolvedL13Self = lesson13SelfAssessment || fallbackL13Self;

  const resolvedL14Workspace = lesson14Workspace || fallbackL14Workspace;
  const resolvedL14Progress = lesson14TaskProgress || fallbackL14Progress;
  const resolvedL14Self = lesson14SelfAssessment || fallbackL14Self;

  const resolvedL15Workspace = lesson15Workspace || fallbackL15Workspace;
  const resolvedL15Progress = lesson15TaskProgress || fallbackL15Progress;
  const resolvedL15Self = lesson15SelfAssessment || fallbackL15Self;

  const resolvedL16Workspace = lesson16Workspace || fallbackL16Workspace;
  const resolvedL16Progress = lesson16TaskProgress || fallbackL16Progress;
  const resolvedL16Self = lesson16SelfAssessment || fallbackL16Self;

  const resolvedHk1Workspace = reviewHk1Workspace || fallbackHk1Workspace;
  const resolvedHk1Progress = reviewHk1TaskProgress || fallbackHk1Progress;
  const resolvedHk1Self = reviewHk1SelfAssessment || fallbackHk1Self;

  const resolvedHk2Workspace = reviewHk2Workspace || fallbackHk2Workspace;
  const resolvedHk2Progress = reviewHk2TaskProgress || fallbackHk2Progress;
  const resolvedHk2Self = reviewHk2SelfAssessment || fallbackHk2Self;

  const item = useMemo(
    () =>
      CURRICULUM_ITEMS.find((c) => c.id === lessonId) || CURRICULUM_ITEMS[3],
    [lessonId]
  );
  const ppct = ppctByItemId[item.id] || item.defaultPpct;
  const topic = TOPICS.find((t) => t.id === item.topicId);
  const readinessStatus = resolveLessonReadiness(item, ppct);
  const readinessLabel = getLessonReadinessLabel(readinessStatus);

  const isLesson1Active = item.id === 'bai-1';
  const isLesson2Active = item.id === 'bai-2';
  const isLesson3Active = item.id === 'bai-3';
  const isLesson5Active = item.id === 'bai-5';
  const isLesson6Active = item.id === 'bai-6';
  const isLesson7Active = item.id === 'bai-7';
  const isLesson8AActive = item.id === 'bai-8a';
  const isLesson9AActive = item.id === 'bai-9a';
  const isLesson10Active = item.id === 'bai-10';
  const isLesson11Active = item.id === 'bai-11';
  const isLesson12Active = item.id === 'bai-12';
  const isLesson13Active = item.id === 'bai-13';
  const isLesson14Active = item.id === 'bai-14';
  const isLesson15Active = item.id === 'bai-15';
  const isLesson16Active = item.id === 'bai-16';
  const isReviewHk1Active = item.id === 'on-tap-hk1';
  const isReviewHk2Active = item.id === 'on-tap-hk2';
  const isLesson4Ready =
    item.id === 'bai-4' &&
    item.hasSampleContent &&
    readinessStatus === 'completed';
  const activeConcept =
    CONCEPT_NODES.find((c) => c.id === selectedConceptId) || CONCEPT_NODES[1];

  const studentLessonRunCount = useMemo(
    () =>
      sessionRecords.filter(
        (r) => r.studentId === activeStudent.id && r.lessonId === item.id
      ).length,
    [sessionRecords, activeStudent.id, item.id]
  );

  return (
    <div className="space-y-6">
      {/* Thanh điều hướng quay về trang chủ / danh mục học bài + thông tin bài */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 cursor-pointer min-h-[42px]"
            >
              <ArrowLeft size={16} />
              <span>Quay về trang chủ</span>
            </button>

            <button
              type="button"
              onClick={onBackToLearn}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 text-blue-700 text-sm font-bold hover:bg-blue-100 cursor-pointer min-h-[42px]"
            >
              <span>Danh mục 16 bài học</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenProgress}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-blue-200 bg-blue-50/70 text-blue-800 text-xs sm:text-sm font-bold hover:bg-blue-100 cursor-pointer"
            >
              <BarChart3 size={15} />
              <span>Kết quả của em ({studentLessonRunCount} lượt)</span>
            </button>

            {readinessStatus === 'completed' ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle2 size={15} />
                <span>{readinessLabel} (Bài mẫu)</span>
              </span>
            ) : readinessStatus === 'in-progress' ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700">
                <Hammer size={14} />
                <span>{readinessLabel}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700">
                <Clock size={14} />
                <span>{readinessLabel}</span>
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-violet-700">
              {topic ? topic.title : 'Ôn tập định kỳ'} · Mã bài: {item.code}
              {sessionId ? ` · Mã phiên: ${sessionId}` : ''}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              {item.numberLabel} – {item.title}
            </h1>
          </div>
        </div>

        {/* Thông tin PPCT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 pt-1">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
            <div className="text-xs font-semibold text-slate-500">Số tiết</div>
            <div className="text-sm font-bold text-slate-900 mt-0.5">
              {ppct.periods}
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
            <div className="text-xs font-semibold text-slate-500">Tuần học</div>
            <div className="text-sm font-bold text-slate-900 mt-0.5">
              {ppct.week}
            </div>
          </div>
          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3">
            <div className="text-xs font-semibold text-blue-700">Mục tiêu</div>
            <div className="text-xs text-slate-700 mt-0.5 leading-relaxed">
              {ppct.objectives}
            </div>
          </div>
          <div className="bg-violet-50/70 border border-violet-200 rounded-xl p-3">
            <div className="text-xs font-semibold text-violet-700">
              Năng lực số
            </div>
            <div className="text-xs text-slate-700 mt-0.5 leading-relaxed">
              {ppct.digitalCompetency}
            </div>
          </div>
          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3">
            <div className="text-xs font-semibold text-amber-800">
              Tích hợp AI
            </div>
            <div className="text-xs text-slate-700 mt-0.5 leading-relaxed">
              {ppct.aiIntegration}
            </div>
          </div>
        </div>
      </div>

      {/* Thanh 4 bước chuẩn của mỗi bài học: Khám phá · Luyện tập · Thực hành · Tự đánh giá */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
        role="tablist"
        aria-label="Cấu trúc 4 bước của bài học"
      >
        {LESSON_FOUR_STEPS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3.5 rounded-2xl border text-left transition-all cursor-pointer min-h-[68px] ${
                active
                  ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-blue-50/40'
              }`}
            >
              <div
                className={`text-xs font-bold ${
                  active ? 'text-amber-300' : 'text-violet-700'
                }`}
              >
                {tab.order}
              </div>
              <div className="text-base font-extrabold mt-0.5 leading-snug">
                {tab.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* NỘI DUNG BÀI HỌC */}
      {isLesson1Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 1:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson1ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson1GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson1PracticeView
              workspace={resolvedL1Workspace}
              taskProgress={resolvedL1Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson1Workspace ||
                ((updater) => setFallbackL1Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson1TaskProgress ||
                ((tid, updater) =>
                  setFallbackL1Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfAssessment={() => setActiveTab('self-check')}
              onOpenProgress={onOpenProgress}
              sessionRunCount={studentLessonRunCount}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <Lesson1SelfAssessmentView
              value={resolvedL1Self}
              onChange={onUpdateLesson1SelfAssessment || setFallbackL1Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson2Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 2:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành website mô phỏng, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson2ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson2GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson2PracticeView
              workspace={resolvedL2Workspace}
              taskProgress={resolvedL2Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson2Workspace ||
                ((updater) => setFallbackL2Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson2TaskProgress ||
                ((tid, updater) =>
                  setFallbackL2Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfAssessment={() => setActiveTab('self-check')}
              onOpenProgress={onOpenProgress}
              sessionRunCount={studentLessonRunCount}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <Lesson2SelfAssessmentView
              value={resolvedL2Self}
              onChange={onUpdateLesson2SelfAssessment || setFallbackL2Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson3Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 3:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành giải quyết vấn đề, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson3ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson3GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson3PracticeView
              workspace={resolvedL3Workspace}
              taskProgress={resolvedL3Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson3Workspace ||
                ((updater) => setFallbackL3Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson3TaskProgress ||
                ((tid, updater) =>
                  setFallbackL3Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-3"
              lessonShortLabel="Bài 3"
              lessonTitle="Bài 3 – Tìm kiếm thông tin trong giải quyết vấn đề"
              skills={LESSON_3_SELF_CHECK_SKILLS}
              quiz={LESSON_3_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em đã biết xác định câu hỏi cần tìm và chọn nguồn thông tin từ cơ quan uy tín..."
              value={resolvedL3Self}
              onChange={onUpdateLesson3SelfAssessment || setFallbackL3Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson5Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 5:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành bản quyền nội dung số, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson5ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson5GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson5PracticeView
              workspace={resolvedL5Workspace}
              taskProgress={resolvedL5Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson5Workspace ||
                ((updater) => setFallbackL5Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson5TaskProgress ||
                ((tid, updater) =>
                  setFallbackL5Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-5"
              lessonShortLabel="Bài 5"
              lessonTitle="Bài 5 – Bản quyền nội dung thông tin"
              skills={LESSON_5_SELF_CHECK_SKILLS}
              quiz={LESSON_5_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em nhớ khi sử dụng ảnh hoặc đoạn văn của người khác cần xin phép và ghi rõ nguồn..."
              value={resolvedL5Self}
              onChange={onUpdateLesson5SelfAssessment || setFallbackL5Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson6Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 6:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành soạn thảo văn bản mô phỏng, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson6ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson6GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson6PracticeView
              workspace={resolvedL6Workspace}
              taskProgress={resolvedL6Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson6Workspace ||
                ((updater) => setFallbackL6Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson6TaskProgress ||
                ((tid, updater) =>
                  setFallbackL6Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-6"
              lessonShortLabel="Bài 6"
              lessonTitle="Bài 6 – Định dạng kí tự và bố trí hình ảnh trong văn bản"
              skills={LESSON_6_SELF_CHECK_SKILLS}
              quiz={LESSON_6_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em đã biết chọn phông chữ, đổi cỡ chữ, màu chữ, chèn ảnh và chỉnh Wrap Text..."
              value={resolvedL6Self}
              onChange={onUpdateLesson6SelfAssessment || setFallbackL6Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson7Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 7:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành hoàn thiện sản phẩm văn bản mô phỏng, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson7ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson7GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson7PracticeView
              workspace={resolvedL7Workspace}
              taskProgress={resolvedL7Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson7Workspace ||
                ((updater) => setFallbackL7Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson7TaskProgress ||
                ((tid, updater) =>
                  setFallbackL7Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-7"
              lessonShortLabel="Bài 7"
              lessonTitle="Bài 7 – Thực hành soạn thảo văn bản"
              skills={LESSON_7_SELF_CHECK_SKILLS}
              quiz={LESSON_7_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em đã hoàn thiện thiệp chúc mừng, nội quy lớp học xanh và bản tin tuần có hình ảnh, lưu đúng tên tệp..."
              value={resolvedL7Self}
              onChange={onUpdateLesson7SelfAssessment || setFallbackL7Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson8AActive ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 8A:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành phần mềm đồ họa mô phỏng, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson8AExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson8AGamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson8APracticeView
              workspace={resolvedL8AWorkspace}
              taskProgress={resolvedL8AProgress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson8AWorkspace ||
                ((updater) => setFallbackL8AWorkspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson8ATaskProgress ||
                ((tid, updater) =>
                  setFallbackL8AProgress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-8a"
              lessonShortLabel="Bài 8A"
              lessonTitle="Bài 8A – Làm quen với phần mềm đồ họa"
              skills={LESSON_8A_SELF_CHECK_SKILLS}
              quiz={LESSON_8A_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em đã biết vẽ hình chữ nhật, hình tròn, hình tam giác, tô màu, di chuyển và thay đổi kích thước đối tượng..."
              value={resolvedL8ASelf}
              onChange={onUpdateLesson8ASelfAssessment || setFallbackL8ASelf}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson9AActive ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 9A:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành thiết kế sản phẩm số, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson9AExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson9AGamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson9APracticeView
              workspace={resolvedL9AWorkspace}
              taskProgress={resolvedL9AProgress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson9AWorkspace ||
                ((updater) => setFallbackL9AWorkspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson9ATaskProgress ||
                ((tid, updater) =>
                  setFallbackL9AProgress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-9a"
              lessonShortLabel="Bài 9A"
              lessonTitle="Bài 9A – Sử dụng phần mềm đồ họa tạo sản phẩm số"
              skills={LESSON_9A_SELF_CHECK_SKILLS}
              quiz={LESSON_9A_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em đã biết kết hợp hình khối, chữ nghệ thuật, sắp xếp bố cục lớp trên – lớp dưới và lưu sản phẩm số..."
              value={resolvedL9ASelf}
              onChange={onUpdateLesson9ASelfAssessment || setFallbackL9ASelf}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson10Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 10:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành lập trình Scratch tuần tự, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson10ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson10GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson10PracticeView
              workspace={resolvedL10Workspace}
              taskProgress={resolvedL10Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson10Workspace ||
                ((updater) => setFallbackL10Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson10TaskProgress ||
                ((tid, updater) =>
                  setFallbackL10Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-10"
              lessonShortLabel="Bài 10"
              lessonTitle="Bài 10 – Cấu trúc tuần tự"
              skills={LESSON_10_SELF_CHECK_SKILLS}
              quiz={LESSON_10_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em hiểu cấu trúc tuần tự chạy từ trên xuống dưới và đã biết dùng nút Từng bước để sửa lỗi sai thứ tự lệnh..."
              value={resolvedL10Self}
              onChange={onUpdateLesson10SelfAssessment || setFallbackL10Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson11Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 11:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành cấu trúc lặp Scratch, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson11ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson11GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson11PracticeView
              workspace={resolvedL11Workspace}
              taskProgress={resolvedL11Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson11Workspace ||
                ((updater) => setFallbackL11Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson11TaskProgress ||
                ((tid, updater) =>
                  setFallbackL11Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-11"
              lessonShortLabel="Bài 11"
              lessonTitle="Bài 11 – Cấu trúc lặp"
              skills={LESSON_11_SELF_CHECK_SKILLS}
              quiz={LESSON_11_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em biết dùng khối Lặp lại để rút gọn chương trình dài và kết hợp thêm khối Nói sau vòng lặp..."
              value={resolvedL11Self}
              onChange={onUpdateLesson11SelfAssessment || setFallbackL11Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson12Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 12:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành vẽ hình bằng lệnh lặp, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson12ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson12GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson12PracticeView
              workspace={resolvedL12Workspace}
              taskProgress={resolvedL12Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson12Workspace ||
                ((updater) => setFallbackL12Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson12TaskProgress ||
                ((tid, updater) =>
                  setFallbackL12Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-12"
              lessonShortLabel="Bài 12"
              lessonTitle="Bài 12 – Thực hành sử dụng lệnh lặp"
              skills={LESSON_12_SELF_CHECK_SKILLS}
              quiz={LESSON_12_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em đã dùng công thức 360 độ chia cho số cạnh để vẽ thành công hình vuông, tam giác đều và lục giác đều..."
              value={resolvedL12Self}
              onChange={onUpdateLesson12SelfAssessment || setFallbackL12Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson13Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 13:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành cấu trúc rẽ nhánh với 2 trường hợp Đúng/Sai, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson13ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson13GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson13PracticeView
              workspace={resolvedL13Workspace}
              taskProgress={resolvedL13Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson13Workspace ||
                ((updater) => setFallbackL13Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson13TaskProgress ||
                ((tid, updater) =>
                  setFallbackL13Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-13"
              lessonShortLabel="Bài 13"
              lessonTitle="Bài 13 – Cấu trúc rẽ nhánh"
              skills={LESSON_13_SELF_CHECK_SKILLS}
              quiz={LESSON_13_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em đã phân biệt được khối Nếu... thì và Nếu... thì... nếu không, đồng thời kiểm thử được cả hai trường hợp điều kiện Đúng và Sai..."
              value={resolvedL13Self}
              onChange={onUpdateLesson13SelfAssessment || setFallbackL13Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson14Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 14:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành tạo và cập nhật biến trên sân khấu, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson14ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson14GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson14PracticeView
              workspace={resolvedL14Workspace}
              taskProgress={resolvedL14Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson14Workspace ||
                ((updater) => setFallbackL14Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson14TaskProgress ||
                ((tid, updater) =>
                  setFallbackL14Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-14"
              lessonShortLabel="Bài 14"
              lessonTitle="Bài 14 – Sử dụng biến trong chương trình"
              skills={LESSON_14_SELF_CHECK_SKILLS}
              quiz={LESSON_14_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em biết tạo biến Diem, SoBuoc, đặt giá trị ban đầu và thay đổi giá trị biến trong vòng lặp và trò chơi..."
              value={resolvedL14Self}
              onChange={onUpdateLesson14SelfAssessment || setFallbackL14Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson15Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 15:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành biểu thức số học & so sánh, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson15ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson15GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson15PracticeView
              workspace={resolvedL15Workspace}
              taskProgress={resolvedL15Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson15Workspace ||
                ((updater) => setFallbackL15Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson15TaskProgress ||
                ((tid, updater) =>
                  setFallbackL15Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-15"
              lessonShortLabel="Bài 15"
              lessonTitle="Bài 15 – Sử dụng biểu thức trong chương trình"
              skills={LESSON_15_SELF_CHECK_SKILLS}
              quiz={LESSON_15_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em biết dùng biểu thức số học (+, -, ×, ÷) và biểu thức so sánh (>, <, =) kết hợp với biến và cấu trúc rẽ nhánh..."
              value={resolvedL15Self}
              onChange={onUpdateLesson15SelfAssessment || setFallbackL15Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isLesson16Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Bài 16:</strong> {readinessLabel}. Giáo viên và học sinh có thể học thử đầy đủ cả 4 hoạt động (Khám phá, Luyện tập, Thực hành chuyển kịch bản thành chương trình & lưu minh chứng sản phẩm, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <Lesson16ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
            />
          )}

          {activeTab === 'practice' && (
            <Lesson16GamesView onGoToTasks={() => setActiveTab('tasks')} />
          )}

          {activeTab === 'tasks' && (
            <Lesson16PracticeView
              workspace={resolvedL16Workspace}
              taskProgress={resolvedL16Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateLesson16Workspace ||
                ((updater) => setFallbackL16Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateLesson16TaskProgress ||
                ((tid, updater) =>
                  setFallbackL16Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              onGoToProgress={onOpenProgress}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <SharedLessonSelfAssessmentView
              lessonId="bai-16"
              lessonShortLabel="Bài 16"
              lessonTitle="Bài 16 – Từ kịch bản đến chương trình"
              skills={LESSON_16_SELF_CHECK_SKILLS}
              quiz={LESSON_16_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em đã sắp xếp đúng quy trình 5 bước, hoàn thiện chương trình còn thiếu lệnh và lưu sản phẩm Em yêu trường em..."
              value={resolvedL16Self}
              onChange={onUpdateLesson16SelfAssessment || setFallbackL16Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              onNavigateTab={setActiveTab}
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isReviewHk1Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Ôn tập học kỳ I:</strong> {readinessLabel}. Giáo viên và học sinh có thể trải nghiệm đầy đủ 4 hoạt động (Sơ đồ tư duy Bài 1 – Bài 9A, Luyện tập 15/30 câu hỏi, Thực hành tổng hợp 3 nhiệm vụ, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <ReviewHk1ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
              onOpenLesson={
                onOpenLesson
                  ? (lid) => onOpenLesson(lid, 'discover')
                  : undefined
              }
            />
          )}

          {activeTab === 'practice' && (
            <ReviewHk1GamesView
              onGoToTasks={() => setActiveTab('tasks')}
              onOpenLesson={
                onOpenLesson
                  ? (lid) => onOpenLesson(lid, 'discover')
                  : undefined
              }
              onSummaryChange={setHk1QuizSummary}
            />
          )}

          {activeTab === 'tasks' && (
            <ReviewHk1PracticeView
              workspace={resolvedHk1Workspace}
              taskProgress={resolvedHk1Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateReviewHk1Workspace ||
                ((updater) => setFallbackHk1Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateReviewHk1TaskProgress ||
                ((tid, updater) =>
                  setFallbackHk1Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onViewResults={onOpenProgress}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <ReviewSelfAssessmentView
              lessonId="on-tap-hk1"
              lessonShortLabel="Ôn tập HK I"
              lessonTitle="Ôn tập học kỳ I (Bài 1 – Bài 9A)"
              skills={REVIEW_HK1_SELF_CHECK_SKILLS}
              quiz={REVIEW_HK1_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em đã nắm vững cách chọn nguồn tin uy tín, ghi nguồn bản quyền, sắp xếp cây thư mục và định dạng văn bản/đồ họa; em muốn ôn thêm..."
              value={resolvedHk1Self}
              onChange={onUpdateReviewHk1SelfAssessment || setFallbackHk1Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              practiceQuizSummary={hk1QuizSummary}
              onNavigateTab={setActiveTab}
              onOpenLesson={
                onOpenLesson
                  ? (lid) => onOpenLesson(lid, 'discover')
                  : undefined
              }
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : isReviewHk2Active ? (
        <div className="space-y-5">
          {readinessStatus !== 'completed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-amber-950">
              <span>
                <strong>Trạng thái nội dung Ôn tập học kỳ II:</strong> {readinessLabel}. Giáo viên và học sinh có thể trải nghiệm đầy đủ 4 hoạt động (Sơ đồ tư duy Scratch Bài 10 – Bài 16, Luyện tập 15/30 câu hỏi, Thực hành lập trình 3 nhiệm vụ, Tự đánh giá) và lưu kết quả thực hành.
              </span>
            </div>
          )}

          {activeTab === 'discover' && (
            <ReviewHk2ExploreView
              lessonLabel={`${item.numberLabel} – ${item.title}`}
              meta={ppct}
              onGoToPractice={() => setActiveTab('practice')}
              onOpenLesson={
                onOpenLesson
                  ? (lid) => onOpenLesson(lid, 'discover')
                  : undefined
              }
            />
          )}

          {activeTab === 'practice' && (
            <ReviewHk2GamesView
              onGoToTasks={() => setActiveTab('tasks')}
              onOpenLesson={
                onOpenLesson
                  ? (lid) => onOpenLesson(lid, 'discover')
                  : undefined
              }
              onSummaryChange={setHk2QuizSummary}
            />
          )}

          {activeTab === 'tasks' && (
            <ReviewHk2PracticeView
              workspace={resolvedHk2Workspace}
              taskProgress={resolvedHk2Progress}
              sessionRecords={sessionRecords}
              onUpdateWorkspace={
                onUpdateReviewHk2Workspace ||
                ((updater) => setFallbackHk2Workspace(updater))
              }
              onUpdateTaskProgress={
                onUpdateReviewHk2TaskProgress ||
                ((tid, updater) =>
                  setFallbackHk2Progress((prev) => ({
                    ...prev,
                    [tid]: updater(prev[tid]),
                  })))
              }
              onRecordAttempt={onRecordAttempt}
              onViewResults={onOpenProgress}
              onGoToSelfCheck={() => setActiveTab('self-check')}
              initialTaskId={initialTaskId}
            />
          )}

          {activeTab === 'self-check' && (
            <ReviewSelfAssessmentView
              lessonId="on-tap-hk2"
              lessonShortLabel="Ôn tập HK II"
              lessonTitle="Ôn tập học kỳ II (Bài 10 – Bài 16)"
              skills={REVIEW_HK2_SELF_CHECK_SKILLS}
              quiz={REVIEW_HK2_FINAL_QUIZ}
              reflectionPlaceholder="Ví dụ: Em đã biết kết hợp tuần tự, lặp, rẽ nhánh, biến và biểu thức để lập trình sản phẩm Ngày hội Tin học; em cần luyện thêm..."
              value={resolvedHk2Self}
              onChange={onUpdateReviewHk2SelfAssessment || setFallbackHk2Self}
              sessionRecords={sessionRecords}
              activeStudentId={activeStudent.id}
              practiceQuizSummary={hk2QuizSummary}
              onNavigateTab={setActiveTab}
              onOpenLesson={
                onOpenLesson
                  ? (lid) => onOpenLesson(lid, 'discover')
                  : undefined
              }
              onGoToProgress={onOpenProgress}
            />
          )}
        </div>
      ) : !isLesson4Ready ? (
        <SharedLessonActivities
          item={item}
          ppct={ppct}
          readinessStatus={readinessStatus}
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          onBackHome={onBackHome}
          onBackToLearn={onBackToLearn}
          onOpenSampleLesson4={() => {
            if (onOpenSampleLesson4) {
              onOpenSampleLesson4();
            } else {
              setActiveTab('discover');
            }
          }}
        />
      ) : (
        <>
          {/* BƯỚC 1: KHÁM PHÁ (BÀI 4) */}
          {activeTab === 'discover' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Bước 1: Khám phá — Cây thư mục là gì?
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {LESSON_4.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('practice')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shrink-0 cursor-pointer"
                >
                  <span>Sang Bước 2: Luyện tập</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
                  <h3 className="text-sm font-bold text-slate-800">
                    Nhấp vào từng mục trên sơ đồ để xem vai trò và đường dẫn:
                  </h3>

                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                    <button
                      type="button"
                      onClick={() => setSelectedConceptId('drive')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-sm font-bold transition-colors cursor-pointer ${
                        selectedConceptId === 'drive'
                          ? 'bg-blue-600 text-white'
                          : 'hover:bg-blue-50 text-slate-800'
                      }`}
                    >
                      <HardDrive
                        size={18}
                        className={
                          selectedConceptId === 'drive'
                            ? 'text-amber-300'
                            : 'text-blue-600'
                        }
                      />
                      <span>Ổ đĩa D:</span>
                    </button>

                    <div className="pl-6 border-l border-blue-200 ml-4 space-y-2">
                      <button
                        type="button"
                        onClick={() => setSelectedConceptId('hoctap')}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-sm font-bold transition-colors cursor-pointer ${
                          selectedConceptId === 'hoctap'
                            ? 'bg-blue-600 text-white'
                            : 'hover:bg-blue-50 text-slate-800'
                        }`}
                      >
                        <FolderOpen
                          size={18}
                          className={
                            selectedConceptId === 'hoctap'
                              ? 'text-amber-300'
                              : 'text-amber-500'
                          }
                        />
                        <span>Học tập</span>
                      </button>

                      <div className="pl-6 border-l border-violet-200 ml-4 space-y-2">
                        <button
                          type="button"
                          onClick={() => setSelectedConceptId('tinhoc')}
                          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-sm font-bold transition-colors cursor-pointer ${
                            selectedConceptId === 'tinhoc'
                              ? 'bg-blue-600 text-white'
                              : 'hover:bg-blue-50 text-slate-800'
                          }`}
                        >
                          <Folder
                            size={18}
                            className={
                              selectedConceptId === 'tinhoc'
                                ? 'text-amber-300'
                                : 'text-amber-500'
                            }
                          />
                          <span>Tin học</span>
                        </button>

                        <div className="pl-6 border-l border-amber-200 ml-4">
                          <button
                            type="button"
                            onClick={() => setSelectedConceptId('baitap')}
                            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-sm font-bold transition-colors cursor-pointer ${
                              selectedConceptId === 'baitap'
                                ? 'bg-blue-600 text-white'
                                : 'hover:bg-blue-50 text-slate-800'
                            }`}
                          >
                            <FileText
                              size={17}
                              className={
                                selectedConceptId === 'baitap'
                                  ? 'text-amber-300'
                                  : 'text-blue-600'
                              }
                            />
                            <span>Bài tập 1.docx</span>
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedConceptId('anh')}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-sm font-bold transition-colors cursor-pointer ${
                          selectedConceptId === 'anh'
                            ? 'bg-blue-600 text-white'
                            : 'hover:bg-blue-50 text-slate-800'
                        }`}
                      >
                        <FileImage
                          size={17}
                          className={
                            selectedConceptId === 'anh'
                              ? 'text-amber-300'
                              : 'text-violet-600'
                          }
                        />
                        <span>Ảnh lớp học.png</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-violet-50 border border-violet-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <RobotMascot mood="guide" size="sm" />
                      <div>
                        <div className="text-xs font-semibold text-violet-700">
                          Robot Bít Bốp giải thích
                        </div>
                        <h3 className="text-lg font-extrabold text-slate-900">
                          {activeConcept.label}
                        </h3>
                      </div>
                    </div>

                    <div className="bg-white border border-violet-200 rounded-xl p-4 space-y-2.5">
                      <div>
                        <div className="text-xs text-slate-500">
                          Vai trò trong cây thư mục
                        </div>
                        <div className="text-sm font-bold text-blue-700">
                          {activeConcept.role}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">Đường dẫn</div>
                        <div className="text-xs font-mono bg-slate-100 px-2.5 py-1.5 rounded-lg text-slate-800 mt-1">
                          {activeConcept.path}
                        </div>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed pt-1">
                        {activeConcept.explanation}
                      </p>
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs sm:text-sm text-amber-950 leading-relaxed">
                    <strong>Ghi nhớ:</strong> Cây thư mục giúp sắp xếp tài liệu theo từng lớp, từng môn học để em tìm kiếm thật nhanh.
                  </div>
                </div>
              </div>

              <LessonVideoQrCard
                lessonLabel={`${item.numberLabel} – ${item.title}`}
                meta={ppct}
              />
            </div>
          )}

          {/* BƯỚC 2: LUYỆN TẬP (BÀI 4) */}
          {activeTab === 'practice' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <RobotMascot mood="happy" size="sm" />
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      Bước 2: Luyện tập 5 thao tác trên cây thư mục
                    </h2>
                    <p className="text-sm text-slate-600 mt-0.5">
                      Xem nhanh 5 thao tác quen thuộc hoặc mở Phòng thực hành ảo để thử tự do trước khi làm 3 nhiệm vụ chấm điểm.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={onOpenSandbox}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 cursor-pointer"
                  >
                    <MonitorPlay size={16} />
                    <span>Mở Phòng thực hành ảo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('tasks')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 cursor-pointer"
                  >
                    <span>Sang Bước 3: Thực hành</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    step: 'Thao tác 1',
                    title: 'Tạo thư mục mới',
                    detail:
                      'Nhấp vào thư mục mẹ (ví dụ Ổ đĩa D: hoặc Học tập) ở cây bên trái, bấm nút "+ Tạo thư mục", nhập tên rõ nghĩa rồi nhấn Tạo.',
                    tone: 'bg-blue-50 border-blue-200 text-blue-950',
                  },
                  {
                    step: 'Thao tác 2',
                    title: 'Tạo tệp giả lập',
                    detail:
                      'Mở thư mục muốn lưu tệp, bấm "+ Tạo tệp giả lập", nhập tên tệp và chọn đúng loại (.docx văn bản, .pptx trình chiếu, .png hình ảnh).',
                    tone: 'bg-violet-50 border-violet-200 text-violet-950',
                  },
                  {
                    step: 'Thao tác 3',
                    title: 'Kéo thả di chuyển tệp',
                    detail:
                      'Nhấn giữ chuột vào tệp hoặc thư mục ở khung giữa rồi kéo thả vào thư mục đích ở cây bên trái (hoặc dùng nút "Di chuyển tới...").',
                    tone: 'bg-amber-50 border-amber-200 text-amber-950',
                  },
                  {
                    step: 'Thao tác 4',
                    title: 'Đổi tên tệp / thư mục',
                    detail:
                      'Nhấp chọn mục cần sửa tên rồi bấm nút "Đổi tên" trên thanh công cụ. Hệ thống tự giữ phần mở rộng của tệp tin.',
                    tone: 'bg-emerald-50 border-emerald-200 text-emerald-950',
                  },
                  {
                    step: 'Thao tác 5',
                    title: 'Tìm tệp nhanh',
                    detail:
                      'Gõ từ khóa tên tệp hoặc đuôi tệp (.png, .docx) vào ô "Tìm tệp hoặc thư mục...", sau đó nhấp "Mở vị trí" để nhảy tới ngay.',
                    tone: 'bg-slate-50 border-slate-200 text-slate-900',
                  },
                ].map((card) => (
                  <div
                    key={card.step}
                    className={`rounded-2xl border p-5 space-y-1.5 ${card.tone}`}
                  >
                    <div className="text-xs font-bold opacity-80">
                      {card.step}
                    </div>
                    <h3 className="text-base font-extrabold">{card.title}</h3>
                    <p className="text-sm leading-relaxed opacity-90">
                      {card.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BƯỚC 3: THỰC HÀNH (BÀI 4 — DÙNG MẪU NHIỆM VỤ DÙNG CHUNG) */}
          {activeTab === 'tasks' && (
            <LessonChallengeView
              hideTopBanner
              initialTaskId={initialTaskId}
              taskTrees={taskTrees}
              taskProgress={taskProgress}
              sessionRecords={sessionRecords}
              onUpdateTaskTree={onUpdateTaskTree}
              onUpdateTaskProgress={onUpdateTaskProgress}
              onRecordAttempt={onRecordAttempt}
              onGoToSelfAssessment={() => setActiveTab('self-check')}
              onOpenProgress={onOpenProgress}
              sessionRunCount={studentLessonRunCount}
            />
          )}

          {/* BƯỚC 4: TỰ ĐÁNH GIÁ (BÀI 4) */}
          {activeTab === 'self-check' && (
            <SelfAssessmentView
              value={selfAssessment}
              onChange={onUpdateSelfAssessment}
              onGoToProgress={onOpenProgress}
            />
          )}
        </>
      )}
    </div>
  );
};
