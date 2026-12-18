import { CURRICULUM_ITEMS } from './curriculum16';
import {
  LESSON_1_CRITERIA_VERSION,
  LESSON_1_SKILLS,
  LESSON_1_TASKS,
} from './lesson1';
import {
  LESSON_2_CRITERIA_VERSION,
  LESSON_2_SKILLS,
  LESSON_2_TASKS,
} from './lesson2';
import {
  LESSON_3_CRITERIA_VERSION,
  LESSON_3_SKILLS,
  LESSON_3_TASKS,
} from './lesson3';
import { LESSON_4, LESSON_4_CRITERIA_VERSION, LESSON_4_SKILLS } from './lesson4';
import {
  LESSON_5_CRITERIA_VERSION,
  LESSON_5_SKILLS,
  LESSON_5_TASKS,
} from './lesson5';
import {
  LESSON_6_CRITERIA_VERSION,
  LESSON_6_SKILLS,
  LESSON_6_TASKS,
} from './lesson6';
import {
  LESSON_7_CRITERIA_VERSION,
  LESSON_7_SKILLS,
  LESSON_7_TASKS,
} from './lesson7';
import {
  LESSON_8A_CRITERIA_VERSION,
  LESSON_8A_SKILLS,
  LESSON_8A_TASKS,
} from './lesson8a';
import {
  LESSON_9A_CRITERIA_VERSION,
  LESSON_9A_SKILLS,
  LESSON_9A_TASKS,
} from './lesson9a';
import {
  LESSON_10_CRITERIA_VERSION,
  LESSON_10_SKILLS,
  LESSON_10_TASKS,
} from './lesson10';
import {
  LESSON_11_CRITERIA_VERSION,
  LESSON_11_SKILLS,
  LESSON_11_TASKS,
} from './lesson11';
import {
  LESSON_12_CRITERIA_VERSION,
  LESSON_12_SKILLS,
  LESSON_12_TASKS,
} from './lesson12';
import {
  LESSON_13_CRITERIA_VERSION,
  LESSON_13_SKILLS,
  LESSON_13_TASKS,
} from './lesson13';
import {
  LESSON_14_CRITERIA_VERSION,
  LESSON_14_SKILLS,
  LESSON_14_TASKS,
} from './lesson14';
import {
  LESSON_15_CRITERIA_VERSION,
  LESSON_15_SKILLS,
  LESSON_15_TASKS,
} from './lesson15';
import {
  LESSON_16_CRITERIA_VERSION,
  LESSON_16_SKILLS,
  LESSON_16_TASKS,
} from './lesson16';
import {
  REVIEW_HK1_CRITERIA_VERSION,
  REVIEW_HK1_SKILLS,
  REVIEW_HK1_TASKS,
} from './reviewHk1';
import {
  REVIEW_HK2_CRITERIA_VERSION,
  REVIEW_HK2_SKILLS,
  REVIEW_HK2_TASKS,
} from './reviewHk2';
import {
  PracticeAttemptRecord,
  SharedLessonAssessmentSpec,
  SharedTaskDescriptor,
} from '../types/curriculum';

const LESSON_1_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_1_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_1_CRITERIA_VERSION,
    equivalentGroupId: `bai-1::${t.id}`,
  })
);

const LESSON_2_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_2_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_2_CRITERIA_VERSION,
    equivalentGroupId: `bai-2::${t.id}`,
  })
);

const LESSON_3_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_3_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_3_CRITERIA_VERSION,
    equivalentGroupId: `bai-3::${t.id}`,
  })
);

const LESSON_4_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_4.tasks.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_4_CRITERIA_VERSION,
    // Mỗi nhiệm vụ Bài 4 có độ khó tăng dần riêng (Cơ bản / Trung bình / Nâng cao),
    // nên chỉ so sánh trong cùng nhiệm vụ đó, không gộp chéo nhiệm vụ khác độ khó.
    equivalentGroupId: `bai-4::${t.id}`,
  })
);

const LESSON_5_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_5_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_5_CRITERIA_VERSION,
    equivalentGroupId: `bai-5::${t.id}`,
  })
);

const LESSON_6_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_6_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_6_CRITERIA_VERSION,
    equivalentGroupId: `bai-6::${t.id}`,
  })
);

const LESSON_7_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_7_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_7_CRITERIA_VERSION,
    equivalentGroupId: `bai-7::${t.id}`,
  })
);

const LESSON_8A_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_8A_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_8A_CRITERIA_VERSION,
    equivalentGroupId: `bai-8a::${t.id}`,
  })
);

const LESSON_9A_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_9A_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_9A_CRITERIA_VERSION,
    equivalentGroupId: `bai-9a::${t.id}`,
  })
);

const LESSON_10_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_10_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_10_CRITERIA_VERSION,
    equivalentGroupId: `bai-10::${t.id}`,
  })
);

const LESSON_11_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_11_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_11_CRITERIA_VERSION,
    equivalentGroupId: `bai-11::${t.id}`,
  })
);

const LESSON_12_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_12_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_12_CRITERIA_VERSION,
    equivalentGroupId: `bai-12::${t.id}`,
  })
);

const LESSON_13_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_13_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_13_CRITERIA_VERSION,
    equivalentGroupId: `bai-13::${t.id}`,
  })
);

const LESSON_14_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_14_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_14_CRITERIA_VERSION,
    equivalentGroupId: `bai-14::${t.id}`,
  })
);

const LESSON_15_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_15_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_15_CRITERIA_VERSION,
    equivalentGroupId: `bai-15::${t.id}`,
  })
);

const LESSON_16_TASK_DESCRIPTORS: SharedTaskDescriptor[] = LESSON_16_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: LESSON_16_CRITERIA_VERSION,
    equivalentGroupId: `bai-16::${t.id}`,
  })
);

const REVIEW_HK1_TASK_DESCRIPTORS: SharedTaskDescriptor[] = REVIEW_HK1_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.number,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: REVIEW_HK1_CRITERIA_VERSION,
    equivalentGroupId: `on-tap-hk1::${t.id}`,
  })
);

const REVIEW_HK2_TASK_DESCRIPTORS: SharedTaskDescriptor[] = REVIEW_HK2_TASKS.map(
  (t) => ({
    id: t.id,
    order: t.number,
    title: t.title,
    difficulty: t.difficulty,
    difficultyLabel: t.difficultyLabel,
    criteriaVersion: REVIEW_HK2_CRITERIA_VERSION,
    equivalentGroupId: `on-tap-hk2::${t.id}`,
  })
);

/**
 * Trả về nhãn ngắn động của bài học / ôn tập (vd: "Bài 1", "Bài 2", "Ôn tập HK I").
 */
export function getLessonShortLabel(lessonId: string): string {
  if (lessonId === 'all') return 'Tổng hợp các bài';
  const item = CURRICULUM_ITEMS.find((c) => c.id === lessonId);
  return item ? item.numberLabel : lessonId;
}

/**
 * Trả về nhãn đầy đủ động của bài học / ôn tập (vd: "Bài 2 – Tìm kiếm thông tin trên website").
 */
export function getLessonFullLabel(lessonId: string): string {
  if (lessonId === 'all') return 'Tổng hợp tất cả các bài học';
  const item = CURRICULUM_ITEMS.find((c) => c.id === lessonId);
  return item ? `${item.numberLabel} – ${item.title}` : lessonId;
}

/**
 * Bảng đăng ký cấu trúc nhiệm vụ & tiêu chí dùng chung cho toàn bộ danh mục bài học.
 * Hỗ trợ đầy đủ Bài 1, Bài 2, Bài 3, Bài 4, Bài 5 và Bài 6;
 * các bài còn lại dùng khung 3 mức phân hóa chờ giáo viên duyệt nội dung chi tiết.
 */
export function getLessonAssessmentSpec(
  lessonId: string
): SharedLessonAssessmentSpec {
  if (lessonId === 'bai-1') {
    return {
      lessonId: 'bai-1',
      criteriaVersion: LESSON_1_CRITERIA_VERSION,
      tasks: LESSON_1_TASK_DESCRIPTORS,
      skills: LESSON_1_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-2') {
    return {
      lessonId: 'bai-2',
      criteriaVersion: LESSON_2_CRITERIA_VERSION,
      tasks: LESSON_2_TASK_DESCRIPTORS,
      skills: LESSON_2_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-3') {
    return {
      lessonId: 'bai-3',
      criteriaVersion: LESSON_3_CRITERIA_VERSION,
      tasks: LESSON_3_TASK_DESCRIPTORS,
      skills: LESSON_3_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-4') {
    return {
      lessonId: 'bai-4',
      criteriaVersion: LESSON_4_CRITERIA_VERSION,
      tasks: LESSON_4_TASK_DESCRIPTORS,
      skills: LESSON_4_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-5') {
    return {
      lessonId: 'bai-5',
      criteriaVersion: LESSON_5_CRITERIA_VERSION,
      tasks: LESSON_5_TASK_DESCRIPTORS,
      skills: LESSON_5_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-6') {
    return {
      lessonId: 'bai-6',
      criteriaVersion: LESSON_6_CRITERIA_VERSION,
      tasks: LESSON_6_TASK_DESCRIPTORS,
      skills: LESSON_6_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-7') {
    return {
      lessonId: 'bai-7',
      criteriaVersion: LESSON_7_CRITERIA_VERSION,
      tasks: LESSON_7_TASK_DESCRIPTORS,
      skills: LESSON_7_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-8a') {
    return {
      lessonId: 'bai-8a',
      criteriaVersion: LESSON_8A_CRITERIA_VERSION,
      tasks: LESSON_8A_TASK_DESCRIPTORS,
      skills: LESSON_8A_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-9a') {
    return {
      lessonId: 'bai-9a',
      criteriaVersion: LESSON_9A_CRITERIA_VERSION,
      tasks: LESSON_9A_TASK_DESCRIPTORS,
      skills: LESSON_9A_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-10') {
    return {
      lessonId: 'bai-10',
      criteriaVersion: LESSON_10_CRITERIA_VERSION,
      tasks: LESSON_10_TASK_DESCRIPTORS,
      skills: LESSON_10_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-11') {
    return {
      lessonId: 'bai-11',
      criteriaVersion: LESSON_11_CRITERIA_VERSION,
      tasks: LESSON_11_TASK_DESCRIPTORS,
      skills: LESSON_11_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-12') {
    return {
      lessonId: 'bai-12',
      criteriaVersion: LESSON_12_CRITERIA_VERSION,
      tasks: LESSON_12_TASK_DESCRIPTORS,
      skills: LESSON_12_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-13') {
    return {
      lessonId: 'bai-13',
      criteriaVersion: LESSON_13_CRITERIA_VERSION,
      tasks: LESSON_13_TASK_DESCRIPTORS,
      skills: LESSON_13_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-14') {
    return {
      lessonId: 'bai-14',
      criteriaVersion: LESSON_14_CRITERIA_VERSION,
      tasks: LESSON_14_TASK_DESCRIPTORS,
      skills: LESSON_14_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-15') {
    return {
      lessonId: 'bai-15',
      criteriaVersion: LESSON_15_CRITERIA_VERSION,
      tasks: LESSON_15_TASK_DESCRIPTORS,
      skills: LESSON_15_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'bai-16') {
    return {
      lessonId: 'bai-16',
      criteriaVersion: LESSON_16_CRITERIA_VERSION,
      tasks: LESSON_16_TASK_DESCRIPTORS,
      skills: LESSON_16_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'on-tap-hk1') {
    return {
      lessonId: 'on-tap-hk1',
      criteriaVersion: REVIEW_HK1_CRITERIA_VERSION,
      tasks: REVIEW_HK1_TASK_DESCRIPTORS,
      skills: REVIEW_HK1_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  if (lessonId === 'on-tap-hk2') {
    return {
      lessonId: 'on-tap-hk2',
      criteriaVersion: REVIEW_HK2_CRITERIA_VERSION,
      tasks: REVIEW_HK2_TASK_DESCRIPTORS,
      skills: REVIEW_HK2_SKILLS.map((sk) => ({
        key: sk.key,
        label: sk.label,
        description: sk.description,
      })),
    };
  }

  const item = CURRICULUM_ITEMS.find((c) => c.id === lessonId);
  const label = item ? `${item.numberLabel} – ${item.title}` : lessonId;
  const criteriaVersion = `${lessonId}-v1`;

  return {
    lessonId,
    criteriaVersion,
    tasks: [
      {
        id: 'task-1',
        order: 1,
        title: `Nhiệm vụ 1 (Cơ bản) · ${label}`,
        difficulty: 'basic',
        difficultyLabel: 'Mức 1 · Cơ bản',
        criteriaVersion,
        equivalentGroupId: `${lessonId}::task-1`,
      },
      {
        id: 'task-2',
        order: 2,
        title: `Nhiệm vụ 2 (Trung bình) · ${label}`,
        difficulty: 'medium',
        difficultyLabel: 'Mức 2 · Trung bình',
        criteriaVersion,
        equivalentGroupId: `${lessonId}::task-2`,
      },
      {
        id: 'task-3',
        order: 3,
        title: `Nhiệm vụ 3 (Nâng cao) · ${label}`,
        difficulty: 'advanced',
        difficultyLabel: 'Mức 3 · Nâng cao',
        criteriaVersion,
        equivalentGroupId: `${lessonId}::task-3`,
      },
    ],
    skills: [],
  };
}

export function resolveEquivalentTaskGroup(
  lessonId: string,
  taskId: string
): string {
  const spec = getLessonAssessmentSpec(lessonId);
  const matched = spec.tasks.find((t) => t.id === taskId);
  return matched?.equivalentGroupId || `${lessonId}::${taskId}`;
}

export function resolveTaskDescriptor(
  lessonId: string,
  taskId: string
): SharedTaskDescriptor {
  const spec = getLessonAssessmentSpec(lessonId);
  const matched = spec.tasks.find((t) => t.id === taskId);
  if (matched) return matched;
  return {
    id: taskId,
    order: 99,
    title: `${lessonId} · ${taskId}`,
    difficulty: 'basic',
    difficultyLabel: 'Chờ xác định mức độ',
    criteriaVersion: `${lessonId}-v1`,
    equivalentGroupId: `${lessonId}::${taskId}`,
  };
}

export function resolveCriteriaVersionForRecord(
  rec: Pick<PracticeAttemptRecord, 'lessonId' | 'criteriaVersion'>
): string {
  if (rec.criteriaVersion && rec.criteriaVersion.trim() !== '') {
    return rec.criteriaVersion.trim();
  }
  const lesson = (rec.lessonId || 'bai-4').trim();
  return `${lesson}-v1`;
}

/**
 * Khóa so sánh tiến bộ khoa học:
 * Chỉ các lượt có cùng học sinh, cùng bài học, cùng nhóm nhiệm vụ tương đương đã xác định
 * và cùng phiên bản tiêu chí đánh giá mới được tính điểm phần trăm chênh lệch.
 */
export function getTaskComparisonKey(
  rec: Pick<
    PracticeAttemptRecord,
    'studentId' | 'lessonId' | 'taskId' | 'criteriaVersion'
  >
): string {
  const eqGroup = resolveEquivalentTaskGroup(rec.lessonId, rec.taskId);
  const crit = resolveCriteriaVersionForRecord(rec);
  return `${rec.studentId}__${rec.lessonId}__${eqGroup}__${crit}`;
}

export function areRecordsComparable(
  a: Pick<
    PracticeAttemptRecord,
    'studentId' | 'lessonId' | 'taskId' | 'criteriaVersion'
  >,
  b: Pick<
    PracticeAttemptRecord,
    'studentId' | 'lessonId' | 'taskId' | 'criteriaVersion'
  >
): boolean {
  return getTaskComparisonKey(a) === getTaskComparisonKey(b);
}
