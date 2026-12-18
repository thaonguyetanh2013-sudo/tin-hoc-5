export type ScratchBlockCategory =
  | 'motion'
  | 'looks'
  | 'sound'
  | 'pen'
  | 'control'
  | 'variables'
  | 'operators';

export type ScratchBlockType =
  | 'move_steps'
  | 'turn_right'
  | 'turn_left'
  | 'jump'
  | 'say'
  | 'say_var'
  | 'say_expr'
  | 'change_costume'
  | 'play_sound'
  | 'pen_down'
  | 'pen_up'
  | 'set_pen_color'
  | 'wait'
  | 'repeat'
  | 'if_then'
  | 'if_then_else'
  | 'set_var'
  | 'change_var'
  | 'set_var_expr';

export type ScratchSensorKey =
  | 'weather_rain'
  | 'traffic_red'
  | 'touching_flag'
  | 'homework_done'
  | 'energy_low';

export type ScratchCompareOp = '>' | '>=' | '<' | '<=' | '=';
export type ScratchArithmeticOp = '+' | '-' | '*' | '/';

export interface ScratchCondition {
  kind: 'sensor' | 'compare';
  sensor?: ScratchSensorKey;
  left?: string; // tên biến hoặc số
  op?: ScratchCompareOp;
  right?: string; // số hoặc tên biến
}

export interface ScratchBlock {
  id: string;
  type: ScratchBlockType;
  steps?: number;
  degrees?: number;
  text?: string;
  sound?: string;
  color?: string;
  seconds?: number;
  times?: number;
  children?: ScratchBlock[];
  elseChildren?: ScratchBlock[];
  condition?: ScratchCondition;
  varName?: string;
  varValue?: number;
  delta?: number;
  exprLeft?: string; // tên biến hoặc số
  exprOp?: ScratchArithmeticOp;
  exprRight?: string; // tên biến hoặc số
  sayPrefix?: string;
}

export interface StageLandmark {
  id: string;
  label: string;
  x: number;
  y: number;
  icon: 'flag' | 'flower' | 'board' | 'gate' | 'library' | 'star';
}

export interface StageGuidePolygon {
  points: { x: number; y: number }[];
  label?: string;
}

export interface StageSensorControl {
  key: ScratchSensorKey;
  label: string;
  trueLabel: string;
  falseLabel: string;
  defaultValue: boolean;
}

export interface ScratchStageConfig {
  backdrop: 'school' | 'park' | 'garden' | 'grid';
  character: 'cat' | 'robot' | 'bee';
  startX: number;
  startY: number;
  startAngle: number; // 0 = phải (Đông), 90 = xuống (Nam), -90 = lên (Bắc)
  landmarks?: StageLandmark[];
  guidePolygon?: StageGuidePolygon;
  guidePath?: { x: number; y: number }[];
  sensorControls?: StageSensorControl[];
  initialVariables?: Record<string, number>;
}

export interface ScratchRuntimeContext {
  initialVariables?: Record<string, number>;
  sensors?: Partial<Record<ScratchSensorKey, boolean>>;
}

export interface DrawnSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  length: number;
  angleDeg: number;
}

export interface ExecutionFrame {
  stepIndex: number;
  sourceBlockId: string;
  actionType: ScratchBlockType;
  x: number;
  y: number;
  angle: number;
  penDown: boolean;
  penColor: string;
  speech: string | null;
  soundPlayed: string | null;
  costumeIndex: number;
  isJumping: boolean;
  outOfBounds: boolean;
  segments: DrawnSegment[];
  visitedLandmarks: string[];
  variables: Record<string, number>;
  logText: string;
}

export interface FlattenedAction {
  blockId: string;
  type: ScratchBlockType;
  steps?: number;
  degrees?: number;
  text?: string;
  sound?: string;
  color?: string;
  seconds?: number;
  varName?: string;
  varValue?: number;
  delta?: number;
  insideRepeat: boolean;
  insideBranch?: boolean;
}

export type DetectedPolygonShape =
  | 'square'
  | 'triangle'
  | 'rectangle'
  | 'hexagon'
  | 'polygon'
  | 'line'
  | 'none';

export interface ScratchGeometryMetrics {
  drawnSegmentCount: number;
  totalDrawnLength: number;
  isClosedLoop: boolean;
  allSegmentLengthsEqual: boolean;
  distinctAnglesCount: number;
  shapeDetected: DetectedPolygonShape;
}

export interface BranchExecutionTrace {
  blockId: string;
  blockType: 'if_then' | 'if_then_else';
  conditionLabel: string;
  result: boolean;
  branchTaken: 'then' | 'else' | 'none';
}

export interface ComputedExpressionTrace {
  blockId: string;
  expression: string;
  value: number;
  assignedVar?: string;
}

export interface ScratchProgramSummary {
  totalTopLevelBlocks: number;
  totalBlocksCount: number;
  hasRepeatBlock: boolean;
  hasIfBlock: boolean;
  hasIfElseBlock: boolean;
  hasVariableBlock: boolean;
  hasExpressionBlock: boolean;
  emptyRepeatCount: number;
  emptyBranchCount: number;
  repeatBlocks: {
    id: string;
    times: number;
    childCount: number;
    childTypes: ScratchBlockType[];
    children: ScratchBlock[];
  }[];
  ifBlocks: {
    id: string;
    type: 'if_then' | 'if_then_else';
    condition: ScratchCondition;
    thenCount: number;
    elseCount: number;
    thenTypes: ScratchBlockType[];
    elseTypes: ScratchBlockType[];
  }[];
  actionSequence: FlattenedAction[];
  frames: ExecutionFrame[];
  finalFrame: ExecutionFrame;
  finalVariables: Record<string, number>;
  variableHistory: { step: number; varName: string; value: number }[];
  branchExecutions: BranchExecutionTrace[];
  computedResults: ComputedExpressionTrace[];
  speechHistory: string[];
  soundsPlayed: string[];
  jumpCount: number;
  costumeChanges: number;
  totalDistanceMoved: number;
  visitedLandmarksOrder: string[];
  hitBoundary: boolean;
  stepLimitReached: boolean;
  geometry: ScratchGeometryMetrics;
  diagnostics: string[];
}

export interface ScratchBlockPaletteMeta {
  type: ScratchBlockType;
  category: ScratchBlockCategory;
  label: string;
  shortDesc: string;
  defaultProps: Omit<ScratchBlock, 'id' | 'type'>;
}

export const SCRATCH_STAGE_WIDTH = 440;
export const SCRATCH_STAGE_HEIGHT = 280;
const STAGE_MARGIN = 22;
export const MAX_EXECUTION_STEPS = 120;
export const MAX_REPEAT_TIMES = 20;

export const SCRATCH_PEN_COLORS: { value: string; label: string }[] = [
  { value: '#2563EB', label: 'Xanh dương' },
  { value: '#DC2626', label: 'Đỏ tươi' },
  { value: '#16A34A', label: 'Xanh lá' },
  { value: '#7C3AED', label: 'Tím' },
  { value: '#EA580C', label: 'Cam' },
];

export const SCRATCH_SOUND_OPTIONS = ['Vỗ tay', 'Chuông vui', 'Meo'];

export const SCRATCH_SAY_PRESETS = [
  'Xin chào các bạn!',
  'Hoàn thành!',
  'Chào trường em!',
  'Em yêu trường học!',
  'Bắt đầu hái hoa!',
  'Đủ 3 bông hoa rồi!',
  'Xong hình lục giác!',
];

export const SCRATCH_STEP_OPTIONS = [20, 40, 50, 60, 80, 100, 120];
export const SCRATCH_DEGREE_OPTIONS = [30, 45, 60, 72, 90, 120, 180];
export const SCRATCH_WAIT_OPTIONS = [0.5, 1, 2];

export const SCRATCH_SENSOR_LABELS: Record<ScratchSensorKey, string> = {
  weather_rain: 'Trời đang mưa',
  traffic_red: 'Đèn giao thông ĐỎ',
  touching_flag: 'Chạm Cờ đích',
  homework_done: 'Đã làm xong bài tập',
  energy_low: 'Pin yếu (< 20%)',
};

export const SCRATCH_COMPARE_OPS: { value: ScratchCompareOp; label: string }[] =
  [
    { value: '>', label: '>' },
    { value: '>=', label: '≥' },
    { value: '<', label: '<' },
    { value: '<=', label: '≤' },
    { value: '=', label: '=' },
  ];

export const SCRATCH_ARITHMETIC_OPS: {
  value: ScratchArithmeticOp;
  label: string;
}[] = [
  { value: '+', label: '+' },
  { value: '-', label: '−' },
  { value: '*', label: '×' },
  { value: '/', label: '÷' },
];

export const SCRATCH_CATEGORY_META: Record<
  ScratchBlockCategory,
  { label: string; blockClass: string; badgeClass: string; borderClass: string }
> = {
  motion: {
    label: 'Chuyển động',
    blockClass: 'bg-blue-600 text-white border-blue-700',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
    borderClass: 'border-blue-500',
  },
  looks: {
    label: 'Hiển thị',
    blockClass: 'bg-violet-600 text-white border-violet-700',
    badgeClass: 'bg-violet-100 text-violet-800 border-violet-200',
    borderClass: 'border-violet-500',
  },
  sound: {
    label: 'Âm thanh',
    blockClass: 'bg-fuchsia-600 text-white border-fuchsia-700',
    badgeClass: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
    borderClass: 'border-fuchsia-500',
  },
  pen: {
    label: 'Bút vẽ',
    blockClass: 'bg-emerald-600 text-white border-emerald-700',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    borderClass: 'border-emerald-500',
  },
  control: {
    label: 'Điều khiển',
    blockClass: 'bg-orange-500 text-white border-orange-600',
    badgeClass: 'bg-orange-100 text-orange-900 border-orange-200',
    borderClass: 'border-orange-500',
  },
  variables: {
    label: 'Các biến số',
    blockClass: 'bg-amber-600 text-white border-amber-700',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    borderClass: 'border-amber-500',
  },
  operators: {
    label: 'Các phép toán',
    blockClass: 'bg-lime-600 text-white border-lime-700',
    badgeClass: 'bg-lime-100 text-lime-900 border-lime-200',
    borderClass: 'border-lime-500',
  },
};

export const SCRATCH_BLOCK_CATALOG: ScratchBlockPaletteMeta[] = [
  {
    type: 'move_steps',
    category: 'motion',
    label: 'Di chuyển [bước]',
    shortDesc: 'Đi thẳng về phía trước theo hướng đang quay',
    defaultProps: { steps: 60 },
  },
  {
    type: 'turn_right',
    category: 'motion',
    label: 'Xoay phải ↻ [độ]',
    shortDesc: 'Quay nhân vật sang phải theo chiều kim đồng hồ',
    defaultProps: { degrees: 90 },
  },
  {
    type: 'turn_left',
    category: 'motion',
    label: 'Xoay trái ↺ [độ]',
    shortDesc: 'Quay nhân vật sang trái ngược chiều kim đồng hồ',
    defaultProps: { degrees: 90 },
  },
  {
    type: 'jump',
    category: 'motion',
    label: 'Nhảy lên cao',
    shortDesc: 'Nhân vật bật nhảy vui vẻ tại chỗ',
    defaultProps: {},
  },
  {
    type: 'say',
    category: 'looks',
    label: 'Nói "[lời thoại]"',
    shortDesc: 'Hiển thị bóng thoại trên đầu nhân vật',
    defaultProps: { text: 'Xin chào các bạn!' },
  },
  {
    type: 'say_var',
    category: 'looks',
    label: 'Nói giá trị biến [biến]',
    shortDesc: 'Hiển thị lời nói kèm giá trị hiện tại của biến',
    defaultProps: { sayPrefix: 'Giá trị = ', varName: 'Điểm' },
  },
  {
    type: 'change_costume',
    category: 'looks',
    label: 'Đổi biểu cảm',
    shortDesc: 'Thay đổi trang phục / biểu cảm vui nhộn',
    defaultProps: {},
  },
  {
    type: 'play_sound',
    category: 'sound',
    label: 'Phát âm thanh',
    shortDesc: 'Phát hiệu ứng âm thanh sinh động',
    defaultProps: { sound: 'Vỗ tay' },
  },
  {
    type: 'pen_down',
    category: 'pen',
    label: 'Đặt bút vẽ',
    shortDesc: 'Bắt đầu để lại nét vẽ khi nhân vật di chuyển',
    defaultProps: {},
  },
  {
    type: 'pen_up',
    category: 'pen',
    label: 'Nhấc bút lên',
    shortDesc: 'Ngừng vẽ nét khi nhân vật di chuyển',
    defaultProps: {},
  },
  {
    type: 'set_pen_color',
    category: 'pen',
    label: 'Chọn màu bút',
    shortDesc: 'Đổi màu nét vẽ của bút',
    defaultProps: { color: '#2563EB' },
  },
  {
    type: 'wait',
    category: 'control',
    label: 'Đợi [giây]',
    shortDesc: 'Tạm dừng một nhịp trước lệnh tiếp theo',
    defaultProps: { seconds: 0.5 },
  },
  {
    type: 'repeat',
    category: 'control',
    label: 'Lặp lại [n] lần',
    shortDesc: 'Thực hiện lặp đi lặp lại các lệnh bên trong',
    defaultProps: { times: 4, children: [] },
  },
  {
    type: 'if_then',
    category: 'control',
    label: 'Nếu <điều kiện> thì',
    shortDesc: 'Chỉ thực hiện lệnh bên trong khi điều kiện ĐÚNG',
    defaultProps: {
      condition: { kind: 'sensor', sensor: 'weather_rain' },
      children: [],
    },
  },
  {
    type: 'if_then_else',
    category: 'control',
    label: 'Nếu <điều kiện> thì ... Nếu không',
    shortDesc: 'Chọn 1 trong 2 nhánh lệnh tùy điều kiện ĐÚNG hay SAI',
    defaultProps: {
      condition: { kind: 'sensor', sensor: 'traffic_red' },
      children: [],
      elseChildren: [],
    },
  },
  {
    type: 'set_var',
    category: 'variables',
    label: 'Đặt [biến] thành [số]',
    shortDesc: 'Gán giá trị ban đầu (hoặc giá trị mới) cho biến',
    defaultProps: { varName: 'Điểm', varValue: 0 },
  },
  {
    type: 'change_var',
    category: 'variables',
    label: 'Thay đổi [biến] một lượng [số]',
    shortDesc: 'Cộng thêm (hoặc trừ bớt) vào giá trị hiện tại của biến',
    defaultProps: { varName: 'Điểm', delta: 1 },
  },
  {
    type: 'set_var_expr',
    category: 'operators',
    label: 'Đặt [biến] = [A] (+,−,×,÷) [B]',
    shortDesc: 'Tính biểu thức số học và lưu kết quả vào biến',
    defaultProps: {
      varName: 'Kết quả',
      exprLeft: '10',
      exprOp: '+',
      exprRight: '5',
    },
  },
  {
    type: 'say_expr',
    category: 'operators',
    label: 'Nói kết quả [A] (+,−,×,÷) [B]',
    shortDesc: 'Tính trực tiếp biểu thức số học rồi nói ra màn hình',
    defaultProps: {
      sayPrefix: 'Kết quả = ',
      exprLeft: '12',
      exprOp: '+',
      exprRight: '8',
    },
  },
];

let blockUidCounter = 1;

export function isContainerBlockType(type: ScratchBlockType): boolean {
  return type === 'repeat' || type === 'if_then' || type === 'if_then_else';
}

export function createScratchBlock(
  type: ScratchBlockType,
  overrides: Partial<Omit<ScratchBlock, 'id' | 'type'>> = {}
): ScratchBlock {
  const meta = SCRATCH_BLOCK_CATALOG.find((m) => m.type === type);
  const defaults = meta ? meta.defaultProps : {};
  blockUidCounter += 1;
  const id = `blk-${type}-${Date.now().toString(36)}-${blockUidCounter}`;
  const mergedCondition =
    type === 'if_then' || type === 'if_then_else'
      ? {
          ...(defaults.condition || { kind: 'sensor', sensor: 'weather_rain' }),
          ...(overrides.condition || {}),
        }
      : overrides.condition;

  return {
    id,
    type,
    ...defaults,
    ...overrides,
    condition: mergedCondition,
    children: isContainerBlockType(type)
      ? (overrides.children || defaults.children || []).map(cloneScratchBlock)
      : undefined,
    elseChildren:
      type === 'if_then_else'
        ? (overrides.elseChildren || defaults.elseChildren || []).map(
            cloneScratchBlock
          )
        : undefined,
  };
}

export function cloneScratchBlock(block: ScratchBlock): ScratchBlock {
  return {
    ...block,
    condition: block.condition ? { ...block.condition } : undefined,
    children: block.children
      ? block.children.map(cloneScratchBlock)
      : undefined,
    elseChildren: block.elseChildren
      ? block.elseChildren.map(cloneScratchBlock)
      : undefined,
  };
}

export function cloneScratchProgram(blocks: ScratchBlock[]): ScratchBlock[] {
  return blocks.map(cloneScratchBlock);
}

export function countAllScratchBlocks(blocks: ScratchBlock[]): number {
  let count = 0;
  for (const blk of blocks) {
    count += 1;
    if (blk.children && blk.children.length > 0) {
      count += countAllScratchBlocks(blk.children);
    }
    if (blk.elseChildren && blk.elseChildren.length > 0) {
      count += countAllScratchBlocks(blk.elseChildren);
    }
  }
  return count;
}

export function getBlockCategory(type: ScratchBlockType): ScratchBlockCategory {
  const found = SCRATCH_BLOCK_CATALOG.find((m) => m.type === type);
  return found ? found.category : 'motion';
}

export function formatConditionLabel(cond: ScratchCondition): string {
  if (cond.kind === 'sensor') {
    const key = cond.sensor || 'weather_rain';
    return SCRATCH_SENSOR_LABELS[key] || key;
  }
  const opLabel =
    SCRATCH_COMPARE_OPS.find((o) => o.value === cond.op)?.label ||
    cond.op ||
    '=';
  return `${cond.left || 'Điểm'} ${opLabel} ${cond.right ?? '10'}`;
}

export function formatArithmeticOpLabel(op: ScratchArithmeticOp): string {
  return SCRATCH_ARITHMETIC_OPS.find((o) => o.value === op)?.label || op;
}

function resolveNumericOperand(
  token: string | undefined,
  variables: Record<string, number>
): number {
  const raw = (token ?? '0').trim();
  if (!raw) return 0;
  if (Object.prototype.hasOwnProperty.call(variables, raw)) {
    return Number(variables[raw]) || 0;
  }
  const asNum = Number(raw.replace(',', '.'));
  return Number.isFinite(asNum) ? asNum : 0;
}

function evaluateArithmetic(
  leftToken: string | undefined,
  op: ScratchArithmeticOp | undefined,
  rightToken: string | undefined,
  variables: Record<string, number>
): { value: number; exprText: string } {
  const a = resolveNumericOperand(leftToken, variables);
  const b = resolveNumericOperand(rightToken, variables);
  const operator = op || '+';
  let result = 0;
  switch (operator) {
    case '+':
      result = a + b;
      break;
    case '-':
      result = a - b;
      break;
    case '*':
      result = a * b;
      break;
    case '/':
      result = b === 0 ? 0 : Math.round((a / b) * 100) / 100;
      break;
    default:
      result = a + b;
  }
  result = Math.round(result * 100) / 100;
  const opSym = formatArithmeticOpLabel(operator);
  return {
    value: result,
    exprText: `${leftToken ?? '0'} ${opSym} ${rightToken ?? '0'}`,
  };
}

function evaluateCondition(
  cond: ScratchCondition | undefined,
  variables: Record<string, number>,
  sensors: Record<ScratchSensorKey, boolean>,
  visitedLandmarksOrder: string[],
  explicitTouchingFlagOverride?: boolean
): boolean {
  if (!cond) return false;
  if (cond.kind === 'sensor') {
    const key = cond.sensor || 'weather_rain';
    if (key === 'touching_flag') {
      if (typeof explicitTouchingFlagOverride === 'boolean') {
        return explicitTouchingFlagOverride;
      }
      return Boolean(sensors.touching_flag) || visitedLandmarksOrder.length > 0;
    }
    return Boolean(sensors[key]);
  }
  const leftVal = resolveNumericOperand(cond.left, variables);
  const rightVal = resolveNumericOperand(cond.right, variables);
  switch (cond.op || '=') {
    case '>':
      return leftVal > rightVal;
    case '>=':
      return leftVal >= rightVal;
    case '<':
      return leftVal < rightVal;
    case '<=':
      return leftVal <= rightVal;
    case '=':
      return Math.abs(leftVal - rightVal) < 0.0001;
    default:
      return false;
  }
}

function normalizeAngleDeg(angle: number): number {
  let a = angle % 360;
  if (a < 0) a += 360;
  return Math.round(a);
}

function analyzeGeometry(segments: DrawnSegment[]): ScratchGeometryMetrics {
  const count = segments.length;
  if (count === 0) {
    return {
      drawnSegmentCount: 0,
      totalDrawnLength: 0,
      isClosedLoop: false,
      allSegmentLengthsEqual: false,
      distinctAnglesCount: 0,
      shapeDetected: 'none',
    };
  }

  const totalDrawnLength = Math.round(
    segments.reduce((sum, s) => sum + s.length, 0)
  );
  const first = segments[0];
  const last = segments[segments.length - 1];
  const distStartEnd = Math.hypot(last.x2 - first.x1, last.y2 - first.y1);
  const isClosedLoop = count >= 3 && distStartEnd <= 14;

  const avgLen = totalDrawnLength / count;
  const allSegmentLengthsEqual = segments.every(
    (s) => Math.abs(s.length - avgLen) <= 6 && s.length >= 15
  );

  const angleBuckets = new Set(
    segments.map(
      (s) => (Math.round(normalizeAngleDeg(s.angleDeg) / 5) * 5) % 360
    )
  );
  const distinctAnglesCount = angleBuckets.size;

  const turnDeltas: number[] = [];
  for (let i = 1; i < segments.length; i += 1) {
    const rawDiff =
      (normalizeAngleDeg(segments[i].angleDeg) -
        normalizeAngleDeg(segments[i - 1].angleDeg) +
        360) %
      360;
    const minTurn = rawDiff > 180 ? 360 - rawDiff : rawDiff;
    turnDeltas.push(minTurn);
  }

  let shapeDetected: DetectedPolygonShape = 'line';

  if (count === 3 && isClosedLoop && allSegmentLengthsEqual) {
    const all120 = turnDeltas.every((d) => Math.abs(d - 120) <= 6);
    if (all120 && distinctAnglesCount === 3) {
      shapeDetected = 'triangle';
    } else {
      shapeDetected = 'polygon';
    }
  } else if (count === 4 && isClosedLoop) {
    const all90 = turnDeltas.every((d) => Math.abs(d - 90) <= 6);
    if (all90 && distinctAnglesCount === 4) {
      shapeDetected = allSegmentLengthsEqual ? 'square' : 'rectangle';
    } else {
      shapeDetected = 'polygon';
    }
  } else if (count === 6 && isClosedLoop && allSegmentLengthsEqual) {
    const all60 = turnDeltas.every((d) => Math.abs(d - 60) <= 6);
    if (all60 && distinctAnglesCount === 6) {
      shapeDetected = 'hexagon';
    } else {
      shapeDetected = 'polygon';
    }
  } else if (isClosedLoop) {
    shapeDetected = 'polygon';
  }

  return {
    drawnSegmentCount: count,
    totalDrawnLength,
    isClosedLoop,
    allSegmentLengthsEqual,
    distinctAnglesCount,
    shapeDetected,
  };
}

function pointToSegmentDistance(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const projX = x1 + t * dx;
  const projY = y1 + t * dy;
  return Math.hypot(px - projX, py - projY);
}

export function simulateScratchProgram(
  blocks: ScratchBlock[],
  stage: ScratchStageConfig,
  runtimeContext?: ScratchRuntimeContext
): ScratchProgramSummary {
  const totalTopLevelBlocks = blocks.length;
  const totalBlocksCount = countAllScratchBlocks(blocks);
  const repeatBlocks: ScratchProgramSummary['repeatBlocks'] = [];
  const ifBlocks: ScratchProgramSummary['ifBlocks'] = [];
  let emptyRepeatCount = 0;
  let emptyBranchCount = 0;
  let hasVariableBlock = false;
  let hasExpressionBlock = false;

  function inspectStructure(list: ScratchBlock[]) {
    for (const blk of list) {
      if (blk.type === 'repeat') {
        const children = blk.children || [];
        if (children.length === 0) emptyRepeatCount += 1;
        repeatBlocks.push({
          id: blk.id,
          times: Math.max(0, Math.floor(blk.times ?? 0)),
          childCount: children.length,
          childTypes: children.map((c) => c.type),
          children,
        });
        inspectStructure(children);
      } else if (blk.type === 'if_then' || blk.type === 'if_then_else') {
        const thenChildren = blk.children || [];
        const elseChildren = blk.elseChildren || [];
        if (thenChildren.length === 0) emptyBranchCount += 1;
        if (blk.type === 'if_then_else' && elseChildren.length === 0) {
          emptyBranchCount += 1;
        }
        const cond: ScratchCondition = blk.condition || {
          kind: 'sensor',
          sensor: 'weather_rain',
        };
        if (cond.kind === 'compare') {
          hasExpressionBlock = true;
        }
        ifBlocks.push({
          id: blk.id,
          type: blk.type,
          condition: cond,
          thenCount: thenChildren.length,
          elseCount: elseChildren.length,
          thenTypes: thenChildren.map((c) => c.type),
          elseTypes: elseChildren.map((c) => c.type),
        });
        inspectStructure(thenChildren);
        inspectStructure(elseChildren);
      } else if (
        blk.type === 'set_var' ||
        blk.type === 'change_var' ||
        blk.type === 'say_var'
      ) {
        hasVariableBlock = true;
      } else if (blk.type === 'set_var_expr' || blk.type === 'say_expr') {
        hasExpressionBlock = true;
        if (blk.type === 'set_var_expr') hasVariableBlock = true;
      }
    }
  }
  inspectStructure(blocks);

  // Khởi tạo trạng thái cảm biến & biến
  const sensors: Record<ScratchSensorKey, boolean> = {
    weather_rain: false,
    traffic_red: false,
    touching_flag: false,
    homework_done: false,
    energy_low: false,
  };
  for (const ctrl of stage.sensorControls || []) {
    sensors[ctrl.key] = ctrl.defaultValue;
  }
  if (runtimeContext?.sensors) {
    (Object.keys(runtimeContext.sensors) as ScratchSensorKey[]).forEach((k) => {
      if (typeof runtimeContext.sensors?.[k] === 'boolean') {
        sensors[k] = Boolean(runtimeContext.sensors[k]);
      }
    });
  }

  const variables: Record<string, number> = {
    ...(stage.initialVariables || {}),
    ...(runtimeContext?.initialVariables || {}),
  };

  let x = stage.startX;
  let y = stage.startY;
  let angle = stage.startAngle;
  let penDown = false;
  let penColor = '#2563EB';
  let costumeIndex = 0;
  let speech: string | null = null;
  const segments: DrawnSegment[] = [];
  const visitedLandmarksOrder: string[] = [];
  const speechHistory: string[] = [];
  const soundsPlayed: string[] = [];
  const actionSequence: FlattenedAction[] = [];
  const variableHistory: { step: number; varName: string; value: number }[] = [];
  const branchExecutions: BranchExecutionTrace[] = [];
  const computedResults: ComputedExpressionTrace[] = [];
  let jumpCount = 0;
  let costumeChanges = 0;
  let totalDistanceMoved = 0;
  let hitBoundary = false;
  let stepLimitReached = false;
  let executedSteps = 0;

  const landmarks = stage.landmarks || [];
  const markLandmarkIfNear = (
    px1: number,
    py1: number,
    px2: number,
    py2: number
  ) => {
    for (const lm of landmarks) {
      const d = pointToSegmentDistance(lm.x, lm.y, px1, py1, px2, py2);
      if (d <= 28 && !visitedLandmarksOrder.includes(lm.id)) {
        visitedLandmarksOrder.push(lm.id);
      }
    }
  };

  const initialFrame: ExecutionFrame = {
    stepIndex: 0,
    sourceBlockId: '',
    actionType: 'wait',
    x,
    y,
    angle,
    penDown,
    penColor,
    speech: null,
    soundPlayed: null,
    costumeIndex,
    isJumping: false,
    outOfBounds: false,
    segments: [],
    visitedLandmarks: [...visitedLandmarksOrder],
    variables: { ...variables },
    logText: 'Sẵn sàng tại vị trí xuất phát.',
  };

  const frames: ExecutionFrame[] = [initialFrame];

  function pushFrame(
    sourceBlockId: string,
    actionType: ScratchBlockType,
    logText: string,
    opts?: {
      soundPlayed?: string | null;
      isJumping?: boolean;
      outOfBounds?: boolean;
    }
  ) {
    executedSteps += 1;
    frames.push({
      stepIndex: executedSteps,
      sourceBlockId,
      actionType,
      x,
      y,
      angle,
      penDown,
      penColor,
      speech,
      soundPlayed: opts?.soundPlayed ?? null,
      costumeIndex,
      isJumping: Boolean(opts?.isJumping),
      outOfBounds: Boolean(opts?.outOfBounds),
      segments: segments.map((s) => ({ ...s })),
      visitedLandmarks: [...visitedLandmarksOrder],
      variables: { ...variables },
      logText,
    });
  }

  function executeList(
    list: ScratchBlock[],
    insideRepeat: boolean,
    insideBranch: boolean
  ) {
    for (const blk of list) {
      if (executedSteps >= MAX_EXECUTION_STEPS) {
        stepLimitReached = true;
        return;
      }

      if (blk.type === 'repeat') {
        const times = Math.max(
          0,
          Math.min(MAX_REPEAT_TIMES, Math.floor(blk.times ?? 0))
        );
        const children = blk.children || [];
        for (let i = 0; i < times; i += 1) {
          if (executedSteps >= MAX_EXECUTION_STEPS) {
            stepLimitReached = true;
            return;
          }
          executeList(children, true, insideBranch);
        }
        continue;
      }

      if (blk.type === 'if_then' || blk.type === 'if_then_else') {
        const cond: ScratchCondition = blk.condition || {
          kind: 'sensor',
          sensor: 'weather_rain',
        };
        const condLabel = formatConditionLabel(cond);
        const condTrue = evaluateCondition(
          cond,
          variables,
          sensors,
          visitedLandmarksOrder,
          typeof runtimeContext?.sensors?.touching_flag === 'boolean'
            ? runtimeContext.sensors.touching_flag
            : undefined
        );
        const branchTaken: 'then' | 'else' | 'none' = condTrue
          ? 'then'
          : blk.type === 'if_then_else'
          ? 'else'
          : 'none';
        branchExecutions.push({
          blockId: blk.id,
          blockType: blk.type,
          conditionLabel: condLabel,
          result: condTrue,
          branchTaken,
        });
        pushFrame(
          blk.id,
          blk.type,
          `Kiểm tra (${condLabel}) → ${
            condTrue
              ? 'ĐÚNG · Chạy nhánh "Thì"'
              : blk.type === 'if_then_else'
              ? 'SAI · Chạy nhánh "Nếu không"'
              : 'SAI · Bỏ qua nhánh "Thì"'
          }`
        );

        if (condTrue) {
          executeList(blk.children || [], insideRepeat, true);
        } else if (blk.type === 'if_then_else') {
          executeList(blk.elseChildren || [], insideRepeat, true);
        }
        continue;
      }

      actionSequence.push({
        blockId: blk.id,
        type: blk.type,
        steps: blk.steps,
        degrees: blk.degrees,
        text: blk.text,
        sound: blk.sound,
        color: blk.color,
        seconds: blk.seconds,
        varName: blk.varName,
        varValue: blk.varValue,
        delta: blk.delta,
        insideRepeat,
        insideBranch,
      });

      switch (blk.type) {
        case 'move_steps': {
          const dist = blk.steps ?? 60;
          const rad = (angle * Math.PI) / 180;
          const rawX = x + Math.cos(rad) * dist;
          const rawY = y + Math.sin(rad) * dist;
          const clampedX = Math.max(
            STAGE_MARGIN,
            Math.min(SCRATCH_STAGE_WIDTH - STAGE_MARGIN, rawX)
          );
          const clampedY = Math.max(
            STAGE_MARGIN,
            Math.min(SCRATCH_STAGE_HEIGHT - STAGE_MARGIN, rawY)
          );
          let outOfBounds = false;
          if (Math.abs(clampedX - rawX) > 2 || Math.abs(clampedY - rawY) > 2) {
            outOfBounds = true;
            hitBoundary = true;
          }
          const prevX = x;
          const prevY = y;
          x = Math.round(clampedX * 10) / 10;
          y = Math.round(clampedY * 10) / 10;
          const actualDist = Math.hypot(x - prevX, y - prevY);
          totalDistanceMoved += actualDist;
          markLandmarkIfNear(prevX, prevY, x, y);

          if (penDown && actualDist > 0.5) {
            segments.push({
              x1: prevX,
              y1: prevY,
              x2: x,
              y2: y,
              color: penColor,
              length: actualDist,
              angleDeg: normalizeAngleDeg(angle),
            });
          }
          pushFrame(
            blk.id,
            blk.type,
            `Di chuyển ${dist} bước → (${Math.round(x)}, ${Math.round(y)})${
              outOfBounds ? ' [Chạm mép sân khấu]' : ''
            }`,
            { outOfBounds }
          );
          break;
        }
        case 'turn_right': {
          const deg = blk.degrees ?? 90;
          angle += deg;
          pushFrame(
            blk.id,
            blk.type,
            `Xoay phải ${deg}° (hướng ${normalizeAngleDeg(angle)}°)`
          );
          break;
        }
        case 'turn_left': {
          const deg = blk.degrees ?? 90;
          angle -= deg;
          pushFrame(
            blk.id,
            blk.type,
            `Xoay trái ${deg}° (hướng ${normalizeAngleDeg(angle)}°)`
          );
          break;
        }
        case 'jump': {
          jumpCount += 1;
          pushFrame(blk.id, blk.type, `Nhảy lên cao (lần ${jumpCount})`, {
            isJumping: true,
          });
          break;
        }
        case 'say': {
          const phrase = (blk.text || 'Xin chào!').trim();
          speech = phrase;
          speechHistory.push(phrase);
          pushFrame(blk.id, blk.type, `Nói "${phrase}"`);
          break;
        }
        case 'say_var': {
          const vName = (blk.varName || 'Điểm').trim();
          const val = Object.prototype.hasOwnProperty.call(variables, vName)
            ? variables[vName]
            : 0;
          const prefix = blk.sayPrefix ?? `${vName} = `;
          const phrase = `${prefix}${val}`;
          speech = phrase;
          speechHistory.push(phrase);
          pushFrame(
            blk.id,
            blk.type,
            `Nói giá trị biến [${vName}] → "${phrase}"`
          );
          break;
        }
        case 'say_expr': {
          const { value, exprText } = evaluateArithmetic(
            blk.exprLeft,
            blk.exprOp,
            blk.exprRight,
            variables
          );
          const prefix = blk.sayPrefix ?? 'Kết quả = ';
          const phrase = `${prefix}${value}`;
          speech = phrase;
          speechHistory.push(phrase);
          computedResults.push({
            blockId: blk.id,
            expression: exprText,
            value,
          });
          pushFrame(
            blk.id,
            blk.type,
            `Tính (${exprText}) = ${value} → Nói "${phrase}"`
          );
          break;
        }
        case 'change_costume': {
          costumeIndex = (costumeIndex + 1) % 4;
          costumeChanges += 1;
          pushFrame(blk.id, blk.type, `Đổi biểu cảm (lần ${costumeChanges})`);
          break;
        }
        case 'play_sound': {
          const snd = blk.sound || 'Vỗ tay';
          soundsPlayed.push(snd);
          pushFrame(blk.id, blk.type, `Phát âm thanh "${snd}"`, {
            soundPlayed: snd,
          });
          break;
        }
        case 'pen_down': {
          penDown = true;
          pushFrame(blk.id, blk.type, 'Đặt bút vẽ xuống sân khấu');
          break;
        }
        case 'pen_up': {
          penDown = false;
          pushFrame(blk.id, blk.type, 'Nhấc bút lên');
          break;
        }
        case 'set_pen_color': {
          penColor = blk.color || '#2563EB';
          const colorName =
            SCRATCH_PEN_COLORS.find((c) => c.value === penColor)?.label ||
            penColor;
          pushFrame(blk.id, blk.type, `Chọn màu bút: ${colorName}`);
          break;
        }
        case 'wait': {
          const sec = blk.seconds ?? 0.5;
          pushFrame(blk.id, blk.type, `Đợi ${sec} giây`);
          break;
        }
        case 'set_var': {
          const vName = (blk.varName || 'Điểm').trim();
          const vVal = Number(blk.varValue ?? 0);
          const safeVal = Number.isFinite(vVal) ? vVal : 0;
          variables[vName] = safeVal;
          variableHistory.push({
            step: executedSteps + 1,
            varName: vName,
            value: safeVal,
          });
          pushFrame(blk.id, blk.type, `Đặt biến [${vName}] = ${safeVal}`);
          break;
        }
        case 'change_var': {
          const vName = (blk.varName || 'Điểm').trim();
          const dVal = Number(blk.delta ?? 1);
          const safeDelta = Number.isFinite(dVal) ? dVal : 0;
          const prev = Object.prototype.hasOwnProperty.call(variables, vName)
            ? variables[vName]
            : 0;
          const next = Math.round((prev + safeDelta) * 100) / 100;
          variables[vName] = next;
          variableHistory.push({
            step: executedSteps + 1,
            varName: vName,
            value: next,
          });
          pushFrame(
            blk.id,
            blk.type,
            `Thay đổi [${vName}] lượng ${
              safeDelta >= 0 ? `+${safeDelta}` : safeDelta
            } → ${next}`
          );
          break;
        }
        case 'set_var_expr': {
          const vName = (blk.varName || 'Kết quả').trim();
          const { value, exprText } = evaluateArithmetic(
            blk.exprLeft,
            blk.exprOp,
            blk.exprRight,
            variables
          );
          variables[vName] = value;
          variableHistory.push({
            step: executedSteps + 1,
            varName: vName,
            value,
          });
          computedResults.push({
            blockId: blk.id,
            expression: exprText,
            value,
            assignedVar: vName,
          });
          pushFrame(
            blk.id,
            blk.type,
            `Đặt [${vName}] = (${exprText}) → ${value}`
          );
          break;
        }
        default:
          break;
      }
    }
  }

  executeList(blocks, false, false);

  const geometry = analyzeGeometry(segments);
  const diagnostics: string[] = [];
  if (totalTopLevelBlocks === 0) {
    diagnostics.push('Chương trình chưa có khối lệnh nào.');
  }
  if (emptyRepeatCount > 0) {
    diagnostics.push(
      'Có khối "Lặp lại" đang bị rỗng. Em hãy thêm ít nhất 1 khối lệnh vào bên trong vòng lặp.'
    );
  }
  if (emptyBranchCount > 0) {
    diagnostics.push(
      'Có nhánh trong khối "Nếu... thì" đang bị trống. Em hãy thêm lệnh cần làm vào nhánh đó.'
    );
  }
  if (stepLimitReached) {
    diagnostics.push(
      `Chương trình đã chạm giới hạn an toàn ${MAX_EXECUTION_STEPS} bước để bảo vệ trình duyệt.`
    );
  }
  if (hitBoundary) {
    diagnostics.push(
      'Nhân vật đã chạm mép sân khấu. Em hãy kiểm tra lại số bước di chuyển hoặc hướng xoay.'
    );
  }

  return {
    totalTopLevelBlocks,
    totalBlocksCount,
    hasRepeatBlock: repeatBlocks.length > 0,
    hasIfBlock: ifBlocks.length > 0,
    hasIfElseBlock: ifBlocks.some((b) => b.type === 'if_then_else'),
    hasVariableBlock,
    hasExpressionBlock,
    emptyRepeatCount,
    emptyBranchCount,
    repeatBlocks,
    ifBlocks,
    actionSequence,
    frames,
    finalFrame: frames[frames.length - 1],
    finalVariables: { ...variables },
    variableHistory,
    branchExecutions,
    computedResults,
    speechHistory,
    soundsPlayed,
    jumpCount,
    costumeChanges,
    totalDistanceMoved: Math.round(totalDistanceMoved),
    visitedLandmarksOrder,
    hitBoundary,
    stepLimitReached,
    geometry,
    diagnostics,
  };
}
