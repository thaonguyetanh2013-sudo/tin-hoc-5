import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Copy,
  Download,
  Flag,
  Image as ImageIcon,
  Play,
  Plus,
  RotateCcw,
  Square,
  StepForward,
  Trash2,
  Variable,
  Volume2,
} from 'lucide-react';
import {
  ExecutionFrame,
  SCRATCH_ARITHMETIC_OPS,
  SCRATCH_BLOCK_CATALOG,
  SCRATCH_CATEGORY_META,
  SCRATCH_COMPARE_OPS,
  SCRATCH_DEGREE_OPTIONS,
  SCRATCH_PEN_COLORS,
  SCRATCH_SAY_PRESETS,
  SCRATCH_SENSOR_LABELS,
  SCRATCH_SOUND_OPTIONS,
  SCRATCH_STAGE_HEIGHT,
  SCRATCH_STAGE_WIDTH,
  SCRATCH_STEP_OPTIONS,
  SCRATCH_WAIT_OPTIONS,
  ScratchArithmeticOp,
  ScratchBlock,
  ScratchBlockType,
  ScratchCompareOp,
  ScratchCondition,
  ScratchSensorKey,
  ScratchStageConfig,
  StageLandmark,
  cloneScratchBlock,
  createScratchBlock,
  getBlockCategory,
  isContainerBlockType,
  simulateScratchProgram,
} from '../utils/scratchEngine';

export interface MiniScratchStudioProps {
  blocks: ScratchBlock[];
  onChangeBlocks: (nextBlocks: ScratchBlock[]) => void;
  stageConfig: ScratchStageConfig;
  allowedBlockTypes?: ScratchBlockType[];
  sayPresets?: string[];
  onProgramExecuted?: () => void;
  programTitle?: string;
  // Tùy chọn mở rộng cho Bài 13–16 (hoàn toàn tương thích ngược với Bài 10–12)
  enableVariables?: boolean;
  variablesList?: string[];
  onChangeVariablesList?: (nextVars: string[]) => void;
  suggestedVariableNames?: string[];
  allowedSensors?: ScratchSensorKey[];
  allowCompareCondition?: boolean;
  defaultConditionKind?: 'sensor' | 'compare';
  enableProductExport?: boolean;
  productTitle?: string;
  onProductExported?: (kind: 'json' | 'svg', fileName: string) => void;
}

type InsertTarget = {
  blockId: string;
  slot: 'children' | 'elseChildren';
} | null;

function playGentleWebTone(soundName: string) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    if (soundName === 'Chuông vui') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
    } else if (soundName === 'Meo') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(390, ctx.currentTime + 0.16);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
    }
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.start();
    osc.stop(ctx.currentTime + 0.23);
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 300);
  } catch {
    // Bỏ qua nếu trình duyệt chặn âm thanh tự động
  }
}

// ===== CÁC HÀM CẬP NHẬT CÂY KHỐI LỆNH ĐỆ QUY =====
function findBlockById(list: ScratchBlock[], id: string): ScratchBlock | null {
  for (const blk of list) {
    if (blk.id === id) return blk;
    if (blk.children) {
      const f = findBlockById(blk.children, id);
      if (f) return f;
    }
    if (blk.elseChildren) {
      const f = findBlockById(blk.elseChildren, id);
      if (f) return f;
    }
  }
  return null;
}

function updateBlockRecursive(
  list: ScratchBlock[],
  blockId: string,
  patch: Partial<ScratchBlock>
): ScratchBlock[] {
  return list.map((blk) => {
    if (blk.id === blockId) {
      return { ...blk, ...patch };
    }
    return {
      ...blk,
      children: blk.children
        ? updateBlockRecursive(blk.children, blockId, patch)
        : undefined,
      elseChildren: blk.elseChildren
        ? updateBlockRecursive(blk.elseChildren, blockId, patch)
        : undefined,
    };
  });
}

function removeBlockRecursive(
  list: ScratchBlock[],
  blockId: string
): ScratchBlock[] {
  return list
    .filter((blk) => blk.id !== blockId)
    .map((blk) => ({
      ...blk,
      children: blk.children
        ? removeBlockRecursive(blk.children, blockId)
        : undefined,
      elseChildren: blk.elseChildren
        ? removeBlockRecursive(blk.elseChildren, blockId)
        : undefined,
    }));
}

function appendToSlotRecursive(
  list: ScratchBlock[],
  targetBlockId: string,
  slot: 'children' | 'elseChildren',
  newBlock: ScratchBlock
): ScratchBlock[] {
  return list.map((blk) => {
    if (blk.id === targetBlockId) {
      if (slot === 'elseChildren' && blk.type === 'if_then_else') {
        return {
          ...blk,
          elseChildren: [...(blk.elseChildren || []), newBlock],
        };
      }
      return {
        ...blk,
        children: [...(blk.children || []), newBlock],
      };
    }
    return {
      ...blk,
      children: blk.children
        ? appendToSlotRecursive(blk.children, targetBlockId, slot, newBlock)
        : undefined,
      elseChildren: blk.elseChildren
        ? appendToSlotRecursive(blk.elseChildren, targetBlockId, slot, newBlock)
        : undefined,
    };
  });
}

function moveInSlotRecursive(
  list: ScratchBlock[],
  parentId: string,
  slot: 'children' | 'elseChildren',
  childIndex: number,
  delta: -1 | 1
): ScratchBlock[] {
  return list.map((blk) => {
    if (blk.id === parentId) {
      const arr = [...((slot === 'elseChildren' ? blk.elseChildren : blk.children) || [])];
      const nextIdx = childIndex + delta;
      if (nextIdx < 0 || nextIdx >= arr.length) return blk;
      const [moved] = arr.splice(childIndex, 1);
      arr.splice(nextIdx, 0, moved);
      return slot === 'elseChildren'
        ? { ...blk, elseChildren: arr }
        : { ...blk, children: arr };
    }
    return {
      ...blk,
      children: blk.children
        ? moveInSlotRecursive(blk.children, parentId, slot, childIndex, delta)
        : undefined,
      elseChildren: blk.elseChildren
        ? moveInSlotRecursive(
            blk.elseChildren,
            parentId,
            slot,
            childIndex,
            delta
          )
        : undefined,
    };
  });
}

function getBlockDepth(
  list: ScratchBlock[],
  targetId: string,
  depth = 0
): number {
  for (const blk of list) {
    if (blk.id === targetId) return depth;
    if (blk.children) {
      const d = getBlockDepth(blk.children, targetId, depth + 1);
      if (d >= 0) return d;
    }
    if (blk.elseChildren) {
      const d = getBlockDepth(blk.elseChildren, targetId, depth + 1);
      if (d >= 0) return d;
    }
  }
  return -1;
}

function triggerFileDownload(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const StageLandmarkSvg: React.FC<{
  landmark: StageLandmark;
  visited: boolean;
}> = ({ landmark, visited }) => {
  const { x, y, label, icon } = landmark;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle
        r={visited ? 18 : 15}
        fill={visited ? '#DCFCE7' : '#FEF3C7'}
        stroke={visited ? '#16A34A' : '#D97706'}
        strokeWidth={2}
        strokeDasharray={visited ? undefined : '4 2'}
      />
      {icon === 'flag' && (
        <g>
          <line
            x1={-5}
            y1={10}
            x2={-5}
            y2={-10}
            stroke="#0F172A"
            strokeWidth={2.2}
          />
          <polygon points="-5,-10 9,-5 -5,0" fill="#EF4444" />
        </g>
      )}
      {icon === 'flower' && (
        <g>
          <circle cx={0} cy={-6} r={4} fill="#EC4899" />
          <circle cx={6} cy={0} r={4} fill="#F472B6" />
          <circle cx={0} cy={6} r={4} fill="#EC4899" />
          <circle cx={-6} cy={0} r={4} fill="#F472B6" />
          <circle cx={0} cy={0} r={3.5} fill="#FACC15" />
        </g>
      )}
      {icon === 'board' && (
        <g>
          <rect
            x={-9}
            y={-7}
            width={18}
            height={12}
            rx={2}
            fill="#15803D"
            stroke="#92400E"
            strokeWidth={1.8}
          />
          <line x1={-5} y1={-2} x2={5} y2={-2} stroke="#FFFFFF" strokeWidth={1.4} />
          <line x1={-5} y1={2} x2={3} y2={2} stroke="#FEF08A" strokeWidth={1.4} />
        </g>
      )}
      {icon === 'gate' && (
        <g>
          <rect x={-9} y={-8} width={4} height={16} fill="#B45309" />
          <rect x={5} y={-8} width={4} height={16} fill="#B45309" />
          <rect x={-11} y={-10} width={22} height={4} rx={1} fill="#2563EB" />
        </g>
      )}
      {icon === 'library' && (
        <g>
          <rect x={-9} y={-4} width={18} height={11} rx={1.5} fill="#2563EB" />
          <polygon points="-11,-4 0,-12 11,-4" fill="#DC2626" />
          <rect x={-3} y={0} width={6} height={7} fill="#FEF08A" />
        </g>
      )}
      {icon === 'star' && (
        <polygon
          points="0,-10 3,-3 10,-3 4,2 6,9 0,5 -6,9 -4,2 -10,-3 -3,-3"
          fill="#F59E0B"
          stroke="#B45309"
          strokeWidth={1.2}
        />
      )}
      <text
        x={0}
        y={27}
        textAnchor="middle"
        fontSize={10}
        fontWeight="700"
        fill={visited ? '#166534' : '#334155'}
      >
        {visited ? `✓ ${label}` : label}
      </text>
    </g>
  );
};

const StageSpriteSvg: React.FC<{
  character: ScratchStageConfig['character'];
  frame: ExecutionFrame;
}> = ({ character, frame }) => {
  const jumpOffset = frame.isJumping ? -16 : 0;
  const costumeColors = ['#F97316', '#2563EB', '#10B981', '#8B5CF6'];
  const accent = costumeColors[frame.costumeIndex % costumeColors.length];

  return (
    <g transform={`translate(${frame.x}, ${frame.y + jumpOffset})`}>
      <ellipse
        cx={0}
        cy={frame.isJumping ? 30 : 16}
        rx={frame.isJumping ? 10 : 14}
        ry={4}
        fill="#0F172A"
        opacity={0.14}
      />

      {frame.soundPlayed && (
        <g>
          <circle
            r={24}
            fill="none"
            stroke="#D946EF"
            strokeWidth={2}
            strokeDasharray="4 4"
          />
          <rect
            x={16}
            y={-28}
            width={74}
            height={18}
            rx={9}
            fill="#FDF4FF"
            stroke="#D946EF"
            strokeWidth={1.2}
          />
          <text
            x={53}
            y={-16}
            textAnchor="middle"
            fontSize={9}
            fontWeight="700"
            fill="#86198F"
          >
            ♪ {frame.soundPlayed}
          </text>
        </g>
      )}

      <g transform={`rotate(${frame.angle})`}>
        <polygon points="22,0 15,-5 15,5" fill="#1D4ED8" />

        {character === 'cat' && (
          <g>
            <polygon points="-10,-10 -6,-19 0,-11" fill={accent} />
            <polygon points="10,-10 6,-19 0,-11" fill={accent} />
            <circle r={14} fill={accent} stroke="#FFFFFF" strokeWidth={2} />
            <circle cx={4} cy={-3} r={2.3} fill="#0F172A" />
            <circle cx={4} cy={4} r={2.3} fill="#0F172A" />
            <circle cx={8} cy={0.5} r={1.8} fill="#FEF08A" />
          </g>
        )}

        {character === 'robot' && (
          <g>
            <rect
              x={-13}
              y={-13}
              width={26}
              height={26}
              rx={7}
              fill={accent}
              stroke="#FFFFFF"
              strokeWidth={2}
            />
            <rect x={-7} y={-8} width={14} height={16} rx={3} fill="#E0F2FE" />
            <circle cx={2} cy={-3} r={2.3} fill="#0F172A" />
            <circle cx={2} cy={3} r={2.3} fill="#0F172A" />
            <line
              x1={-13}
              y1={0}
              x2={-19}
              y2={0}
              stroke="#F59E0B"
              strokeWidth={2.5}
            />
            <circle cx={-20} cy={0} r={3} fill="#FACC15" />
          </g>
        )}

        {character === 'bee' && (
          <g>
            <ellipse
              cx={-2}
              cy={-11}
              rx={7}
              ry={4.5}
              fill="#E0F2FE"
              stroke="#38BDF8"
              strokeWidth={1.2}
            />
            <ellipse
              cx={-2}
              cy={11}
              rx={7}
              ry={4.5}
              fill="#E0F2FE"
              stroke="#38BDF8"
              strokeWidth={1.2}
            />
            <ellipse
              cx={0}
              cy={0}
              rx={15}
              ry={11}
              fill="#FACC15"
              stroke="#0F172A"
              strokeWidth={1.6}
            />
            <line x1={-4} y1={-10} x2={-4} y2={10} stroke="#0F172A" strokeWidth={3} />
            <line x1={3} y1={-10} x2={3} y2={10} stroke="#0F172A" strokeWidth={3} />
            <circle cx={9} cy={-3} r={2} fill="#0F172A" />
            <circle cx={9} cy={3} r={2} fill="#0F172A" />
          </g>
        )}

        {frame.penDown && (
          <circle
            cx={0}
            cy={0}
            r={3.5}
            fill={frame.penColor}
            stroke="#FFFFFF"
            strokeWidth={1.2}
          />
        )}
      </g>

      {frame.speech && (
        <g
          transform={`translate(${
            frame.x > SCRATCH_STAGE_WIDTH - 130
              ? -115
              : frame.x < 90
              ? 18
              : -52
          }, ${frame.y < 68 ? 22 : -46})`}
        >
          <rect
            x={0}
            y={0}
            width={Math.min(205, Math.max(92, frame.speech.length * 6.5 + 22))}
            height={24}
            rx={10}
            fill="#FFFFFF"
            stroke="#7C3AED"
            strokeWidth={1.8}
          />
          <text
            x={
              Math.min(205, Math.max(92, frame.speech.length * 6.5 + 22)) / 2
            }
            y={15}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight="700"
            fill="#3B0764"
          >
            {frame.speech.length > 30
              ? `${frame.speech.slice(0, 29)}…`
              : frame.speech}
          </text>
        </g>
      )}
    </g>
  );
};

export const MiniScratchStudio: React.FC<MiniScratchStudioProps> = ({
  blocks,
  onChangeBlocks,
  stageConfig,
  allowedBlockTypes,
  sayPresets = SCRATCH_SAY_PRESETS,
  onProgramExecuted,
  programTitle = 'Khu vực lắp ghép chương trình',
  enableVariables = false,
  variablesList,
  onChangeVariablesList,
  suggestedVariableNames = ['Điểm', 'Số bước', 'Tổng'],
  allowedSensors,
  allowCompareCondition = false,
  defaultConditionKind = 'sensor',
  enableProductExport = false,
  productTitle = 'San_pham_Scratch_Lop5',
  onProductExported,
}) => {
  const [insertTarget, setInsertTarget] = useState<InsertTarget>(null);
  const [frameIndex, setFrameIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMode, setSpeedMode] = useState<'normal' | 'fast'>('normal');
  const [newVarInput, setNewVarInput] = useState<string>('');
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [localVars, setLocalVars] = useState<string[]>(() =>
    Object.keys(stageConfig.initialVariables || {})
  );
  const [sensorValues, setSensorValues] = useState<
    Partial<Record<ScratchSensorKey, boolean>>
  >(() => {
    const init: Partial<Record<ScratchSensorKey, boolean>> = {};
    for (const ctrl of stageConfig.sensorControls || []) {
      init[ctrl.key] = ctrl.defaultValue;
    }
    return init;
  });
  const [dragState, setDragState] = useState<{
    source: 'palette' | 'block';
    blockType?: ScratchBlockType;
    blockId?: string;
  } | null>(null);

  const stageSvgRef = useRef<SVGSVGElement | null>(null);
  const timerRef = useRef<number | null>(null);

  // Đồng bộ sensor defaults khi đổi nhiệm vụ
  useEffect(() => {
    const init: Partial<Record<ScratchSensorKey, boolean>> = {};
    for (const ctrl of stageConfig.sensorControls || []) {
      init[ctrl.key] = ctrl.defaultValue;
    }
    setSensorValues(init);
    setExportNotice(null);
  }, [stageConfig]);

  const activeVariablesList = useMemo(() => {
    const base = variablesList !== undefined ? variablesList : localVars;
    const set = new Set<string>(base);
    Object.keys(stageConfig.initialVariables || {}).forEach((k) => set.add(k));
    return Array.from(set);
  }, [variablesList, localVars, stageConfig.initialVariables]);

  const effectiveVarOptions = useMemo(() => {
    if (activeVariablesList.length > 0) return activeVariablesList;
    return suggestedVariableNames.length > 0
      ? [suggestedVariableNames[0]]
      : ['Điểm'];
  }, [activeVariablesList, suggestedVariableNames]);

  const sensorChoices = useMemo<ScratchSensorKey[]>(() => {
    if (allowedSensors && allowedSensors.length > 0) return allowedSensors;
    if (stageConfig.sensorControls && stageConfig.sensorControls.length > 0) {
      return stageConfig.sensorControls.map((c) => c.key);
    }
    return ['weather_rain', 'traffic_red', 'touching_flag', 'homework_done'];
  }, [allowedSensors, stageConfig.sensorControls]);

  const summary = useMemo(() => {
    const initVars: Record<string, number> = {};
    activeVariablesList.forEach((v) => {
      initVars[v] = stageConfig.initialVariables?.[v] ?? 0;
    });
    return simulateScratchProgram(blocks, stageConfig, {
      initialVariables: initVars,
      sensors: sensorValues,
    });
  }, [blocks, stageConfig, sensorValues, activeVariablesList]);

  useEffect(() => {
    if (insertTarget && !findBlockById(blocks, insertTarget.blockId)) {
      setInsertTarget(null);
    }
  }, [blocks, insertTarget]);

  useEffect(() => {
    setIsPlaying(false);
    setFrameIndex(0);
  }, [blocks, sensorValues]);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    if (frameIndex >= summary.frames.length - 1) {
      setIsPlaying(false);
      onProgramExecuted?.();
      return;
    }

    const delayMs = speedMode === 'fast' ? 190 : 480;
    timerRef.current = window.setTimeout(() => {
      const nextIdx = frameIndex + 1;
      const nextFrame = summary.frames[nextIdx];
      if (nextFrame?.soundPlayed) {
        playGentleWebTone(nextFrame.soundPlayed);
      }
      setFrameIndex(nextIdx);
    }, delayMs);

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying, frameIndex, summary.frames, speedMode, onProgramExecuted]);

  const currentFrame =
    summary.frames[Math.min(frameIndex, summary.frames.length - 1)] ||
    summary.frames[0];

  const paletteItems = useMemo(() => {
    if (!allowedBlockTypes || allowedBlockTypes.length === 0) {
      return SCRATCH_BLOCK_CATALOG.filter((item) =>
        [
          'move_steps',
          'turn_right',
          'turn_left',
          'jump',
          'say',
          'change_costume',
          'play_sound',
          'pen_down',
          'pen_up',
          'set_pen_color',
          'wait',
          'repeat',
        ].includes(item.type)
      );
    }
    return SCRATCH_BLOCK_CATALOG.filter((item) =>
      allowedBlockTypes.includes(item.type)
    );
  }, [allowedBlockTypes]);

  function makeConfiguredBlock(type: ScratchBlockType): ScratchBlock {
    const firstVar = effectiveVarOptions[0] || 'Điểm';
    const overrides: Partial<Omit<ScratchBlock, 'id' | 'type'>> = {};
    if (type === 'say' && sayPresets.length > 0) {
      overrides.text = sayPresets[0];
    } else if (type === 'set_var') {
      overrides.varName = firstVar;
      overrides.varValue = 0;
    } else if (type === 'change_var') {
      overrides.varName = firstVar;
      overrides.delta = 1;
    } else if (type === 'say_var') {
      overrides.varName = firstVar;
      overrides.sayPrefix = `${firstVar}: `;
    } else if (type === 'set_var_expr') {
      overrides.varName =
        activeVariablesList.find((v) => v !== firstVar) || firstVar;
      overrides.exprLeft = firstVar;
      overrides.exprOp = '+';
      overrides.exprRight = '5';
    } else if (type === 'if_then' || type === 'if_then_else') {
      if (defaultConditionKind === 'compare' && allowCompareCondition) {
        overrides.condition = {
          kind: 'compare',
          left: firstVar,
          op: '>=',
          right: '10',
        };
      } else {
        overrides.condition = {
          kind: 'sensor',
          sensor: sensorChoices[0] || 'weather_rain',
        };
      }
    }
    return createScratchBlock(type, overrides);
  }

  function handleAddVariable(rawName?: string) {
    const name = (rawName ?? newVarInput).trim();
    if (!name) return;
    if (activeVariablesList.includes(name)) {
      setNewVarInput('');
      return;
    }
    const next = [...activeVariablesList, name];
    if (onChangeVariablesList) {
      onChangeVariablesList(next);
    } else {
      setLocalVars(next);
    }
    setNewVarInput('');
  }

  function handleAddBlockFromPalette(
    type: ScratchBlockType,
    overrideTarget?: InsertTarget
  ) {
    const newBlock = makeConfiguredBlock(type);
    const activeTarget =
      overrideTarget !== undefined ? overrideTarget : insertTarget;

    if (activeTarget) {
      const depth = getBlockDepth(blocks, activeTarget.blockId);
      // Giới hạn tối đa 1 tầng lồng container (vd: Lặp chứa Nếu, tránh lồng sâu gây rối lớp 5)
      if (isContainerBlockType(type) && depth >= 1) {
        const next = [...blocks, newBlock];
        onChangeBlocks(next);
        setInsertTarget({ blockId: newBlock.id, slot: 'children' });
        return;
      }
      if (type === 'repeat') {
        const next = [...blocks, newBlock];
        onChangeBlocks(next);
        setInsertTarget({ blockId: newBlock.id, slot: 'children' });
        return;
      }
      const next = appendToSlotRecursive(
        blocks,
        activeTarget.blockId,
        activeTarget.slot,
        newBlock
      );
      onChangeBlocks(next);
      if (isContainerBlockType(type)) {
        setInsertTarget({ blockId: newBlock.id, slot: 'children' });
      }
      return;
    }

    const next = [...blocks, newBlock];
    onChangeBlocks(next);
    if (isContainerBlockType(type)) {
      setInsertTarget({ blockId: newBlock.id, slot: 'children' });
    }
  }

  function handleUpdateBlock(blockId: string, patch: Partial<ScratchBlock>) {
    onChangeBlocks(updateBlockRecursive(blocks, blockId, patch));
  }

  function handleRemoveBlock(blockId: string) {
    onChangeBlocks(removeBlockRecursive(blocks, blockId));
  }

  function handleMoveTopBlock(index: number, delta: -1 | 1) {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= blocks.length) return;
    const copy = [...blocks];
    const [moved] = copy.splice(index, 1);
    copy.splice(nextIdx, 0, moved);
    onChangeBlocks(copy);
  }

  function handleDuplicateTopBlock(index: number) {
    const src = blocks[index];
    if (!src) return;
    const dup = createScratchBlock(src.type, {
      ...src,
      children: src.children ? src.children.map(cloneScratchBlock) : undefined,
      elseChildren: src.elseChildren
        ? src.elseChildren.map(cloneScratchBlock)
        : undefined,
    });
    const copy = [...blocks];
    copy.splice(index + 1, 0, dup);
    onChangeBlocks(copy);
  }

  function handleDropOnTopZone(targetIndex?: number) {
    if (!dragState) return;
    if (dragState.source === 'palette' && dragState.blockType) {
      const created = makeConfiguredBlock(dragState.blockType);
      const copy = [...blocks];
      if (typeof targetIndex === 'number') {
        copy.splice(targetIndex, 0, created);
      } else {
        copy.push(created);
      }
      onChangeBlocks(copy);
      if (isContainerBlockType(created.type)) {
        setInsertTarget({ blockId: created.id, slot: 'children' });
      }
    } else if (dragState.source === 'block' && dragState.blockId) {
      const dragged = findBlockById(blocks, dragState.blockId);
      if (!dragged) {
        setDragState(null);
        return;
      }
      const fromTopIdx = blocks.findIndex((b) => b.id === dragState.blockId);
      const stripped = removeBlockRecursive(blocks, dragState.blockId);
      const dest =
        typeof targetIndex === 'number'
          ? fromTopIdx >= 0 && targetIndex > fromTopIdx
            ? targetIndex - 1
            : targetIndex
          : stripped.length;
      stripped.splice(dest, 0, cloneScratchBlock(dragged));
      onChangeBlocks(stripped);
    }
    setDragState(null);
  }

  function handleDropIntoSlot(
    targetBlockId: string,
    slot: 'children' | 'elseChildren'
  ) {
    if (!dragState) return;
    if (dragState.source === 'palette' && dragState.blockType) {
      if (dragState.blockType === 'repeat') {
        setDragState(null);
        return;
      }
      handleAddBlockFromPalette(dragState.blockType, {
        blockId: targetBlockId,
        slot,
      });
    } else if (dragState.source === 'block' && dragState.blockId) {
      if (dragState.blockId === targetBlockId) {
        setDragState(null);
        return;
      }
      const moving = findBlockById(blocks, dragState.blockId);
      if (!moving || moving.type === 'repeat') {
        setDragState(null);
        return;
      }
      // Tránh kéo khối cha vào chính con của nó
      if (findBlockById(moving.children || [], targetBlockId) || findBlockById(moving.elseChildren || [], targetBlockId)) {
        setDragState(null);
        return;
      }
      const stripped = removeBlockRecursive(blocks, dragState.blockId);
      const next = appendToSlotRecursive(
        stripped,
        targetBlockId,
        slot,
        cloneScratchBlock(moving)
      );
      onChangeBlocks(next);
    }
    setDragState(null);
  }

  function handleRunProgram() {
    if (summary.frames.length <= 1) {
      setFrameIndex(0);
      onProgramExecuted?.();
      return;
    }
    setFrameIndex(0);
    setIsPlaying(true);
  }

  function handleStopProgram() {
    setIsPlaying(false);
  }

  function handleStepForward() {
    setIsPlaying(false);
    if (frameIndex < summary.frames.length - 1) {
      const nextIdx = frameIndex + 1;
      const nextFrame = summary.frames[nextIdx];
      if (nextFrame?.soundPlayed) playGentleWebTone(nextFrame.soundPlayed);
      setFrameIndex(nextIdx);
      if (nextIdx === summary.frames.length - 1) {
        onProgramExecuted?.();
      }
    } else {
      setFrameIndex(0);
    }
  }

  function handleResetStage() {
    setIsPlaying(false);
    setFrameIndex(0);
  }

  function handleExportProductJson() {
    const safeName = `${productTitle.replace(/[^a-zA-Z0-9_-]/g, '_')}_${Date.now()
      .toString()
      .slice(-5)}.json`;
    const payload = {
      app: 'TIN HOC 5 - EM LAM CHU CONG NGHE',
      exportedAt: new Date().toISOString(),
      productTitle,
      stageConfig: {
        backdrop: stageConfig.backdrop,
        character: stageConfig.character,
      },
      variables: activeVariablesList,
      finalVariables: summary.finalVariables,
      totalBlocksCount: summary.totalBlocksCount,
      speechHistory: summary.speechHistory,
      blocks,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    triggerFileDownload(blob, safeName);
    setExportNotice(`Đã tải tệp chương trình minh chứng "${safeName}".`);
    onProductExported?.('json', safeName);
  }

  function handleExportStageSvg() {
    if (!stageSvgRef.current) return;
    const safeName = `${productTitle.replace(/[^a-zA-Z0-9_-]/g, '_')}_${Date.now()
      .toString()
      .slice(-5)}.svg`;
    const serializer = new XMLSerializer();
    const rawSvg = serializer.serializeToString(stageSvgRef.current);
    const blob = new Blob([rawSvg], { type: 'image/svg+xml;charset=utf-8' });
    triggerFileDownload(blob, safeName);
    setExportNotice(`Đã tải ảnh sân khấu minh chứng "${safeName}".`);
    onProductExported?.('svg', safeName);
  }

  function renderConditionEditor(
    cond: ScratchCondition,
    onUpdateCondition: (nextCond: ScratchCondition) => void
  ) {
    const canCompare = allowCompareCondition;
    const canSensor = sensorChoices.length > 0;
    const currentKind =
      cond.kind === 'compare' && canCompare
        ? 'compare'
        : canSensor
        ? 'sensor'
        : 'compare';

    return (
      <div className="flex flex-wrap items-center gap-1 bg-emerald-700/90 text-white px-2 py-1 rounded-lg border border-emerald-400/70 text-[11px] font-bold">
        {canCompare && canSensor && (
          <select
            aria-label="Loại điều kiện"
            value={currentKind}
            onChange={(e) => {
              if (e.target.value === 'compare') {
                onUpdateCondition({
                  kind: 'compare',
                  left: effectiveVarOptions[0] || 'Điểm',
                  op: '>=',
                  right: '10',
                });
              } else {
                onUpdateCondition({
                  kind: 'sensor',
                  sensor: sensorChoices[0] || 'weather_rain',
                });
              }
            }}
            className="px-1 py-0.5 rounded bg-emerald-900/70 text-white text-[10px] font-bold cursor-pointer"
          >
            <option value="sensor">Tình huống</option>
            <option value="compare">So sánh</option>
          </select>
        )}

        {currentKind === 'sensor' ? (
          <select
            aria-label="Chọn điều kiện tình huống"
            value={cond.sensor || sensorChoices[0] || 'weather_rain'}
            onChange={(e) =>
              onUpdateCondition({
                kind: 'sensor',
                sensor: e.target.value as ScratchSensorKey,
              })
            }
            className="px-1.5 py-0.5 rounded bg-white text-slate-900 font-extrabold text-[11px] cursor-pointer"
          >
            {sensorChoices.map((sk) => (
              <option key={sk} value={sk}>
                {SCRATCH_SENSOR_LABELS[sk]}
              </option>
            ))}
          </select>
        ) : (
          <div className="flex flex-wrap items-center gap-1">
            <select
              aria-label="Vế trái so sánh"
              value={
                effectiveVarOptions.includes(cond.left || '')
                  ? cond.left
                  : '__custom__'
              }
              onChange={(e) => {
                if (e.target.value !== '__custom__') {
                  onUpdateCondition({
                    ...cond,
                    kind: 'compare',
                    left: e.target.value,
                  });
                }
              }}
              className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-950 font-extrabold text-[11px] cursor-pointer"
            >
              {effectiveVarOptions.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
              {!effectiveVarOptions.includes(cond.left || '') && (
                <option value="__custom__">{cond.left || '0'}</option>
              )}
            </select>

            <select
              aria-label="Phép so sánh"
              value={cond.op || '>='}
              onChange={(e) =>
                onUpdateCondition({
                  ...cond,
                  kind: 'compare',
                  op: e.target.value as ScratchCompareOp,
                })
              }
              className="px-1.5 py-0.5 rounded bg-white text-slate-900 font-extrabold text-[11px] cursor-pointer"
            >
              {SCRATCH_COMPARE_OPS.map((op) => (
                <option key={op.value} value={op.value}>
                  {op.label}
                </option>
              ))}
            </select>

            <input
              type="text"
              aria-label="Vế phải so sánh"
              value={cond.right ?? '10'}
              onChange={(e) =>
                onUpdateCondition({
                  ...cond,
                  kind: 'compare',
                  right: e.target.value,
                })
              }
              className="w-12 px-1.5 py-0.5 rounded bg-white text-slate-900 font-extrabold text-[11px] text-center"
            />
          </div>
        )}
      </div>
    );
  }

  function renderOperandInput(
    ariaLabel: string,
    value: string | undefined,
    onChange: (nextVal: string) => void
  ) {
    const val = value ?? '0';
    return (
      <div className="inline-flex items-center gap-0.5">
        {effectiveVarOptions.length > 0 && enableVariables && (
          <select
            aria-label={`${ariaLabel} (chọn biến)`}
            value={effectiveVarOptions.includes(val) ? val : '__num__'}
            onChange={(e) => {
              if (e.target.value !== '__num__') {
                onChange(e.target.value);
              }
            }}
            className="px-1 py-0.5 rounded bg-amber-100 text-amber-950 font-bold text-[10px] cursor-pointer max-w-[78px]"
            title="Chọn nhanh tên biến"
          >
            <option value="__num__">Số</option>
            {effectiveVarOptions.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        )}
        <input
          type="text"
          aria-label={ariaLabel}
          value={val}
          onChange={(e) => onChange(e.target.value)}
          className="w-14 px-1.5 py-0.5 rounded bg-white text-slate-900 font-extrabold text-xs text-center"
        />
      </div>
    );
  }

  function renderBlockFields(
    blk: ScratchBlock,
    onPatch: (patch: Partial<ScratchBlock>) => void
  ) {
    switch (blk.type) {
      case 'move_steps':
        return (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <span>Di chuyển</span>
            <select
              aria-label="Số bước di chuyển"
              value={blk.steps ?? 60}
              onChange={(e) => onPatch({ steps: Number(e.target.value) })}
              className="px-2 py-0.5 rounded-lg bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
            >
              {SCRATCH_STEP_OPTIONS.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
            <span>bước</span>
          </div>
        );
      case 'turn_right':
        return (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <span>Xoay phải ↻</span>
            <select
              aria-label="Góc xoay phải"
              value={blk.degrees ?? 90}
              onChange={(e) => onPatch({ degrees: Number(e.target.value) })}
              className="px-2 py-0.5 rounded-lg bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
            >
              {SCRATCH_DEGREE_OPTIONS.map((v) => (
                <option key={v} value={v}>
                  {v}°
                </option>
              ))}
            </select>
          </div>
        );
      case 'turn_left':
        return (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <span>Xoay trái ↺</span>
            <select
              aria-label="Góc xoay trái"
              value={blk.degrees ?? 90}
              onChange={(e) => onPatch({ degrees: Number(e.target.value) })}
              className="px-2 py-0.5 rounded-lg bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
            >
              {SCRATCH_DEGREE_OPTIONS.map((v) => (
                <option key={v} value={v}>
                  {v}°
                </option>
              ))}
            </select>
          </div>
        );
      case 'jump':
        return <span className="text-xs font-bold">Nhảy lên cao</span>;
      case 'say':
        return (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <span>Nói</span>
            <select
              aria-label="Chọn câu nói mẫu"
              value={
                sayPresets.includes(blk.text || '') ? blk.text : '__custom__'
              }
              onChange={(e) => {
                if (e.target.value !== '__custom__') {
                  onPatch({ text: e.target.value });
                }
              }}
              className="px-1.5 py-0.5 rounded-lg bg-white text-slate-900 font-bold text-xs max-w-[165px] cursor-pointer"
            >
              {sayPresets.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
              {!sayPresets.includes(blk.text || '') && (
                <option value="__custom__">{blk.text || 'Tự nhập...'}</option>
              )}
            </select>
            <input
              type="text"
              aria-label="Nội dung câu nói"
              value={blk.text ?? ''}
              onChange={(e) => onPatch({ text: e.target.value })}
              placeholder="Gõ lời nói..."
              className="px-2 py-0.5 rounded-lg bg-white/95 text-slate-900 font-semibold text-xs w-32"
            />
          </div>
        );
      case 'say_var':
        return (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <span>Nói</span>
            <input
              type="text"
              aria-label="Lời dẫn trước biến"
              value={blk.sayPrefix ?? 'Giá trị = '}
              onChange={(e) => onPatch({ sayPrefix: e.target.value })}
              className="px-1.5 py-0.5 rounded-lg bg-white/95 text-slate-900 font-semibold text-xs w-24"
            />
            <span>+ biến</span>
            <select
              aria-label="Chọn biến cần nói"
              value={blk.varName || effectiveVarOptions[0] || 'Điểm'}
              onChange={(e) => onPatch({ varName: e.target.value })}
              className="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-950 font-extrabold text-xs cursor-pointer"
            >
              {effectiveVarOptions.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
              {blk.varName && !effectiveVarOptions.includes(blk.varName) && (
                <option value={blk.varName}>{blk.varName}</option>
              )}
            </select>
          </div>
        );
      case 'say_expr':
        return (
          <div className="flex flex-wrap items-center gap-1 text-xs font-bold">
            <span>Nói</span>
            <input
              type="text"
              aria-label="Tiền tố kết quả biểu thức"
              value={blk.sayPrefix ?? 'Kết quả = '}
              onChange={(e) => onPatch({ sayPrefix: e.target.value })}
              className="px-1.5 py-0.5 rounded bg-white/95 text-slate-900 font-semibold text-xs w-20"
            />
            <span>(</span>
            {renderOperandInput('Số hạng trái', blk.exprLeft, (v) =>
              onPatch({ exprLeft: v })
            )}
            <select
              aria-label="Phép toán"
              value={blk.exprOp || '+'}
              onChange={(e) =>
                onPatch({ exprOp: e.target.value as ScratchArithmeticOp })
              }
              className="px-1.5 py-0.5 rounded bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
            >
              {SCRATCH_ARITHMETIC_OPS.map((op) => (
                <option key={op.value} value={op.value}>
                  {op.label}
                </option>
              ))}
            </select>
            {renderOperandInput('Số hạng phải', blk.exprRight, (v) =>
              onPatch({ exprRight: v })
            )}
            <span>)</span>
          </div>
        );
      case 'change_costume':
        return <span className="text-xs font-bold">Đổi biểu cảm</span>;
      case 'play_sound':
        return (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <Volume2 size={13} />
            <span>Phát âm thanh</span>
            <select
              aria-label="Chọn âm thanh"
              value={blk.sound || 'Vỗ tay'}
              onChange={(e) => onPatch({ sound: e.target.value })}
              className="px-2 py-0.5 rounded-lg bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
            >
              {SCRATCH_SOUND_OPTIONS.map((snd) => (
                <option key={snd} value={snd}>
                  {snd}
                </option>
              ))}
            </select>
          </div>
        );
      case 'pen_down':
        return <span className="text-xs font-bold">Đặt bút vẽ</span>;
      case 'pen_up':
        return <span className="text-xs font-bold">Nhấc bút lên</span>;
      case 'set_pen_color':
        return (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <span>Chọn màu bút</span>
            <select
              aria-label="Chọn màu bút vẽ"
              value={blk.color || '#2563EB'}
              onChange={(e) => onPatch({ color: e.target.value })}
              className="px-2 py-0.5 rounded-lg bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
            >
              {SCRATCH_PEN_COLORS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        );
      case 'wait':
        return (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <span>Đợi</span>
            <select
              aria-label="Thời gian đợi"
              value={blk.seconds ?? 0.5}
              onChange={(e) => onPatch({ seconds: Number(e.target.value) })}
              className="px-2 py-0.5 rounded-lg bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
            >
              {SCRATCH_WAIT_OPTIONS.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
            <span>giây</span>
          </div>
        );
      case 'set_var':
        return (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <span>Đặt biến</span>
            <select
              aria-label="Tên biến cần đặt"
              value={blk.varName || effectiveVarOptions[0] || 'Điểm'}
              onChange={(e) => onPatch({ varName: e.target.value })}
              className="px-2 py-0.5 rounded-lg bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
            >
              {effectiveVarOptions.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
              {blk.varName && !effectiveVarOptions.includes(blk.varName) && (
                <option value={blk.varName}>{blk.varName}</option>
              )}
            </select>
            <span>thành</span>
            <input
              type="number"
              aria-label="Giá trị biến"
              value={blk.varValue ?? 0}
              onChange={(e) => onPatch({ varValue: Number(e.target.value) })}
              className="w-16 px-2 py-0.5 rounded-lg bg-white text-slate-900 font-extrabold text-xs text-center"
            />
          </div>
        );
      case 'change_var':
        return (
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <span>Thay đổi</span>
            <select
              aria-label="Tên biến cần thay đổi"
              value={blk.varName || effectiveVarOptions[0] || 'Điểm'}
              onChange={(e) => onPatch({ varName: e.target.value })}
              className="px-2 py-0.5 rounded-lg bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
            >
              {effectiveVarOptions.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
              {blk.varName && !effectiveVarOptions.includes(blk.varName) && (
                <option value={blk.varName}>{blk.varName}</option>
              )}
            </select>
            <span>lượng</span>
            <input
              type="number"
              aria-label="Lượng thay đổi"
              value={blk.delta ?? 1}
              onChange={(e) => onPatch({ delta: Number(e.target.value) })}
              className="w-16 px-2 py-0.5 rounded-lg bg-white text-slate-900 font-extrabold text-xs text-center"
            />
          </div>
        );
      case 'set_var_expr':
        return (
          <div className="flex flex-wrap items-center gap-1 text-xs font-bold">
            <span>Đặt</span>
            <select
              aria-label="Biến nhận kết quả"
              value={blk.varName || effectiveVarOptions[0] || 'Kết quả'}
              onChange={(e) => onPatch({ varName: e.target.value })}
              className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-950 font-extrabold text-xs cursor-pointer"
            >
              {effectiveVarOptions.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
              {blk.varName && !effectiveVarOptions.includes(blk.varName) && (
                <option value={blk.varName}>{blk.varName}</option>
              )}
            </select>
            <span>=</span>
            {renderOperandInput('Toán hạng trái', blk.exprLeft, (v) =>
              onPatch({ exprLeft: v })
            )}
            <select
              aria-label="Phép toán gán biến"
              value={blk.exprOp || '+'}
              onChange={(e) =>
                onPatch({ exprOp: e.target.value as ScratchArithmeticOp })
              }
              className="px-1.5 py-0.5 rounded bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
            >
              {SCRATCH_ARITHMETIC_OPS.map((op) => (
                <option key={op.value} value={op.value}>
                  {op.label}
                </option>
              ))}
            </select>
            {renderOperandInput('Toán hạng phải', blk.exprRight, (v) =>
              onPatch({ exprRight: v })
            )}
          </div>
        );
      default:
        return null;
    }
  }

  function renderSlotChildren(
    parentId: string,
    slot: 'children' | 'elseChildren',
    children: ScratchBlock[],
    emptyPrompt: string
  ) {
    const isThisSlotTarget =
      insertTarget?.blockId === parentId && insertTarget.slot === slot;
    return (
      <div
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleDropIntoSlot(parentId, slot);
        }}
        className={`ml-3 pl-2.5 border-l-4 space-y-1.5 min-h-[42px] ${
          isThisSlotTarget ? 'border-orange-600' : 'border-orange-400'
        }`}
      >
        {children.length === 0 ? (
          <button
            type="button"
            onClick={() => setInsertTarget({ blockId: parentId, slot })}
            className="w-full py-2 px-2.5 rounded-xl border border-dashed border-orange-300 bg-white/80 text-xs text-orange-800 font-semibold hover:bg-orange-50 cursor-pointer text-left"
          >
            {emptyPrompt}
          </button>
        ) : (
          children.map((child, cIdx) =>
            renderBlockCard(child, cIdx, children.length, {
              parentId,
              slot,
            })
          )
        )}
      </div>
    );
  }

  function renderBlockCard(
    blk: ScratchBlock,
    idx: number,
    siblingCount: number,
    parentInfo?: { parentId: string; slot: 'children' | 'elseChildren' }
  ) {
    const cat = SCRATCH_CATEGORY_META[getBlockCategory(blk.type)];
    const isRunningThis = isPlaying && currentFrame.sourceBlockId === blk.id;
    const isTop = !parentInfo;

    const handleMove = (delta: -1 | 1) => {
      if (isTop) {
        handleMoveTopBlock(idx, delta);
      } else if (parentInfo) {
        onChangeBlocks(
          moveInSlotRecursive(
            blocks,
            parentInfo.parentId,
            parentInfo.slot,
            idx,
            delta
          )
        );
      }
    };

    if (blk.type === 'repeat') {
      const isTarget =
        insertTarget?.blockId === blk.id && insertTarget.slot === 'children';
      const children = blk.children || [];
      return (
        <div
          key={blk.id}
          draggable
          onDragStart={(e) => {
            e.stopPropagation();
            setDragState({ source: 'block', blockId: blk.id });
          }}
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          onDrop={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleDropIntoSlot(blk.id, 'children');
          }}
          className={`rounded-2xl border-2 p-2.5 space-y-2 transition-all ${
            isTarget
              ? 'bg-orange-100 border-orange-500 ring-2 ring-orange-300'
              : 'bg-orange-50 border-orange-400'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 bg-orange-500 text-white px-3 py-2 rounded-xl border-b-2 border-orange-600">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-extrabold">
              <span>Lặp lại</span>
              <select
                aria-label="Số lần lặp"
                value={blk.times ?? 4}
                onChange={(e) =>
                  handleUpdateBlock(blk.id, { times: Number(e.target.value) })
                }
                className="px-2 py-0.5 rounded-lg bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <span>lần</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setInsertTarget(
                    isTarget ? null : { blockId: blk.id, slot: 'children' }
                  )
                }
                className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                  isTarget
                    ? 'bg-amber-200 text-orange-950'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {isTarget ? 'Đang chọn chèn vào' : '+ Thêm vào lặp'}
              </button>
              <button
                type="button"
                aria-label="Chuyển lên"
                onClick={() => handleMove(-1)}
                disabled={idx === 0}
                className="p-1 rounded-lg bg-white/20 hover:bg-white/30 disabled:opacity-40 cursor-pointer"
              >
                <ArrowUp size={13} />
              </button>
              <button
                type="button"
                aria-label="Chuyển xuống"
                onClick={() => handleMove(1)}
                disabled={idx === siblingCount - 1}
                className="p-1 rounded-lg bg-white/20 hover:bg-white/30 disabled:opacity-40 cursor-pointer"
              >
                <ArrowDown size={13} />
              </button>
              <button
                type="button"
                aria-label="Xóa khối lặp"
                onClick={() => handleRemoveBlock(blk.id)}
                className="p-1 rounded-lg bg-rose-600 hover:bg-rose-700 cursor-pointer"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>

          {renderSlotChildren(
            blk.id,
            'children',
            children,
            'Kéo khối lệnh vào đây hoặc bấm khung này rồi chọn khối bên trái...'
          )}

          <div className="bg-orange-500 text-white text-[11px] font-bold px-3 py-1 rounded-lg inline-block">
            ↺ Hết 1 vòng lặp
          </div>
        </div>
      );
    }

    if (blk.type === 'if_then' || blk.type === 'if_then_else') {
      const isThenTarget =
        insertTarget?.blockId === blk.id && insertTarget.slot === 'children';
      const isElseTarget =
        insertTarget?.blockId === blk.id &&
        insertTarget.slot === 'elseChildren';
      const cond: ScratchCondition = blk.condition || {
        kind: 'sensor',
        sensor: sensorChoices[0] || 'weather_rain',
      };

      return (
        <div
          key={blk.id}
          draggable
          onDragStart={(e) => {
            e.stopPropagation();
            setDragState({ source: 'block', blockId: blk.id });
          }}
          className={`rounded-2xl border-2 p-2.5 space-y-2 transition-all ${
            isThenTarget || isElseTarget
              ? 'bg-orange-100 border-orange-500 ring-2 ring-orange-300'
              : 'bg-orange-50 border-orange-400'
          } ${isRunningThis ? 'ring-4 ring-amber-300' : ''}`}
        >
          {/* Thanh tiêu đề Nếu <điều kiện> thì */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-orange-500 text-white px-3 py-2 rounded-xl border-b-2 border-orange-600">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-extrabold">
              <span>Nếu</span>
              {renderConditionEditor(cond, (nextCond) =>
                handleUpdateBlock(blk.id, { condition: nextCond })
              )}
              <span>thì</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setInsertTarget(
                    isThenTarget ? null : { blockId: blk.id, slot: 'children' }
                  )
                }
                className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                  isThenTarget
                    ? 'bg-amber-200 text-orange-950'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {isThenTarget ? 'Đang chèn nhánh Thì' : '+ Nhánh Thì'}
              </button>
              <button
                type="button"
                aria-label="Chuyển lên"
                onClick={() => handleMove(-1)}
                disabled={idx === 0}
                className="p-1 rounded-lg bg-white/20 hover:bg-white/30 disabled:opacity-40 cursor-pointer"
              >
                <ArrowUp size={13} />
              </button>
              <button
                type="button"
                aria-label="Chuyển xuống"
                onClick={() => handleMove(1)}
                disabled={idx === siblingCount - 1}
                className="p-1 rounded-lg bg-white/20 hover:bg-white/30 disabled:opacity-40 cursor-pointer"
              >
                <ArrowDown size={13} />
              </button>
              <button
                type="button"
                aria-label="Xóa khối điều kiện"
                onClick={() => handleRemoveBlock(blk.id)}
                className="p-1 rounded-lg bg-rose-600 hover:bg-rose-700 cursor-pointer"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>

          {/* Nhánh ĐÚNG (Thì) */}
          {renderSlotChildren(
            blk.id,
            'children',
            blk.children || [],
            'Khi điều kiện ĐÚNG → bấm vào đây rồi chọn khối lệnh bên trái...'
          )}

          {/* Nhánh SAI (Nếu không) */}
          {blk.type === 'if_then_else' && (
            <>
              <div className="flex items-center justify-between gap-2 bg-orange-500 text-white px-3 py-1.5 rounded-xl">
                <span className="text-xs font-extrabold">
                  Nếu không (khi điều kiện SAI) thì
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setInsertTarget(
                      isElseTarget
                        ? null
                        : { blockId: blk.id, slot: 'elseChildren' }
                    )
                  }
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    isElseTarget
                      ? 'bg-amber-200 text-orange-950'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  {isElseTarget
                    ? 'Đang chèn Nếu không'
                    : '+ Nhánh Nếu không'}
                </button>
              </div>
              {renderSlotChildren(
                blk.id,
                'elseChildren',
                blk.elseChildren || [],
                'Khi điều kiện SAI → bấm vào đây rồi chọn khối lệnh bên trái...'
              )}
            </>
          )}

          <div className="bg-orange-500 text-white text-[11px] font-bold px-3 py-1 rounded-lg inline-block">
            ◆ Kết thúc Nếu
          </div>
        </div>
      );
    }

    return (
      <div
        key={blk.id}
        draggable
        onDragStart={(e) => {
          e.stopPropagation();
          setDragState({ source: 'block', blockId: blk.id });
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onDrop={(e) => {
          if (!isTop) return;
          e.preventDefault();
          e.stopPropagation();
          handleDropOnTopZone(idx);
        }}
        className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border-b-4 transition-all cursor-grab ${
          cat.blockClass
        } ${isRunningThis ? 'ring-4 ring-amber-300 scale-[1.01]' : ''}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {isTop && (
            <span className="text-[10px] font-extrabold bg-black/20 px-1.5 py-0.5 rounded-md tabular-nums">
              {idx + 1}
            </span>
          )}
          {renderBlockFields(blk, (patch) => handleUpdateBlock(blk.id, patch))}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            aria-label="Chuyển lên"
            onClick={() => handleMove(-1)}
            disabled={idx === 0}
            className="p-1 rounded-lg bg-white/20 hover:bg-white/30 disabled:opacity-40 cursor-pointer"
          >
            <ArrowUp size={12} />
          </button>
          <button
            type="button"
            aria-label="Chuyển xuống"
            onClick={() => handleMove(1)}
            disabled={idx === siblingCount - 1}
            className="p-1 rounded-lg bg-white/20 hover:bg-white/30 disabled:opacity-40 cursor-pointer"
          >
            <ArrowDown size={12} />
          </button>
          {isTop && (
            <button
              type="button"
              aria-label="Nhân bản khối"
              onClick={() => handleDuplicateTopBlock(idx)}
              className="p-1 rounded-lg bg-white/20 hover:bg-white/30 cursor-pointer"
            >
              <Copy size={12} />
            </button>
          )}
          <button
            type="button"
            aria-label="Xóa khối"
            onClick={() => handleRemoveBlock(blk.id)}
            className="p-1 rounded-lg bg-black/20 hover:bg-rose-600 cursor-pointer"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>
    );
  }

  const stageVarEntries = Object.entries(currentFrame.variables || {});

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-4">
      {/* Thanh Tạo & Quản lí Biến số (khi bật enableVariables cho Bài 14–16) */}
      {enableVariables && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Variable size={16} className="text-amber-700" />
              <span className="text-xs sm:text-sm font-extrabold text-amber-950">
                Quản lí Biến số của chương trình
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <input
                type="text"
                value={newVarInput}
                onChange={(e) => setNewVarInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddVariable();
                  }
                }}
                placeholder="Gõ tên biến mới..."
                className="px-2.5 py-1 rounded-lg border border-amber-300 bg-white text-xs font-bold text-slate-800 w-36"
              />
              <button
                type="button"
                onClick={() => handleAddVariable()}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-extrabold hover:bg-amber-700 cursor-pointer"
              >
                <Plus size={13} />
                <span>Tạo biến</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-amber-900">Biến hiện có:</span>
            {activeVariablesList.length === 0 ? (
              <span className="text-amber-800 italic">
                Chưa tạo biến nào — em bấm chọn tên gợi ý hoặc gõ tên rồi bấm "Tạo biến" nhé!
              </span>
            ) : (
              activeVariablesList.map((v) => (
                <span
                  key={v}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-600 text-white font-extrabold"
                >
                  <span>{v}</span>
                  <span className="bg-white/25 px-1.5 py-0.2 rounded text-[11px] tabular-nums">
                    = {currentFrame.variables?.[v] ?? 0}
                  </span>
                </span>
              ))
            )}
          </div>

          {suggestedVariableNames.some((s) => !activeVariablesList.includes(s)) && (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="font-semibold text-amber-900">
                Tạo nhanh theo gợi ý:
              </span>
              {suggestedVariableNames
                .filter((s) => !activeVariablesList.includes(s))
                .map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleAddVariable(s)}
                    className="px-2 py-0.5 rounded-lg bg-white border border-amber-300 text-amber-900 font-bold hover:bg-amber-100 cursor-pointer"
                  >
                    + {s}
                  </button>
                ))}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* CỘT 1: KHO KHỐI LỆNH */}
        <div className="xl:col-span-3 bg-white border border-slate-200 rounded-2xl p-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-slate-900">
              Kho khối lệnh
            </h3>
            <span className="text-[11px] font-semibold text-slate-500">
              Nhấp hoặc kéo
            </span>
          </div>

          {insertTarget && (
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-2.5 text-xs text-orange-950 flex items-center justify-between gap-2">
              <span>
                Đang chèn vào{' '}
                <strong>
                  {insertTarget.slot === 'elseChildren'
                    ? 'nhánh Nếu không'
                    : 'bên trong khối điều khiển'}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setInsertTarget(null)}
                className="px-2 py-1 rounded-lg bg-white border border-orange-300 text-[11px] font-bold text-orange-800 hover:bg-orange-100 cursor-pointer shrink-0"
              >
                Ra ngoài
              </button>
            </div>
          )}

          <div className="space-y-2 max-h-[450px] overflow-y-auto pr-1">
            {paletteItems.map((meta) => {
              const cat = SCRATCH_CATEGORY_META[meta.category];
              return (
                <button
                  key={meta.type}
                  type="button"
                  draggable
                  onDragStart={() =>
                    setDragState({ source: 'palette', blockType: meta.type })
                  }
                  onDragEnd={() => setDragState(null)}
                  onClick={() => handleAddBlockFromPalette(meta.type)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border-b-4 transition-transform active:scale-[0.98] cursor-pointer flex items-center justify-between gap-2 ${cat.blockClass}`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold leading-snug">
                      {meta.label}
                    </div>
                    <div className="text-[10px] opacity-90 truncate">
                      {meta.shortDesc}
                    </div>
                  </div>
                  <Plus size={15} className="shrink-0" />
                </button>
              );
            })}
          </div>
        </div>

        {/* CỘT 2: KHU VỰC LẮP GHÉP CHƯƠNG TRÌNH */}
        <div
          className="xl:col-span-5 bg-white border border-slate-200 rounded-2xl p-3.5 space-y-3 min-h-[390px]"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleDropOnTopZone();
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-slate-900">
              {programTitle}
            </h3>
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-slate-600 tabular-nums">
                Tổng: {summary.totalBlocksCount} khối
              </span>
              {blocks.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onChangeBlocks([]);
                    setInsertTarget(null);
                  }}
                  className="px-2 py-1 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 text-[11px] font-bold hover:bg-rose-100 cursor-pointer"
                >
                  Xóa hết khối
                </button>
              )}
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-t-2xl rounded-b-lg bg-amber-500 border-b-4 border-amber-600 text-white text-xs sm:text-sm font-extrabold shadow-2xs">
            <Flag size={15} className="fill-emerald-300 text-emerald-100" />
            <span>Khi bấm vào Cờ xanh (Chạy)</span>
          </div>

          <div className="space-y-1.5 pl-1">
            {blocks.length === 0 ? (
              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center text-xs sm:text-sm text-slate-500">
                Nhấp vào các khối lệnh ở cột <strong>Kho khối lệnh</strong> (hoặc kéo thả vào đây) để lắp ghép chương trình!
              </div>
            ) : (
              blocks.map((blk, idx) =>
                renderBlockCard(blk, idx, blocks.length)
              )
            )}
          </div>
        </div>

        {/* CỘT 3: SÂN KHẤU HIỂN THỊ & ĐIỀU KHIỂN THỰC THI */}
        <div className="xl:col-span-4 bg-white border border-slate-200 rounded-2xl p-3.5 space-y-3">
          {/* Công tắc thử nghiệm tình huống Đúng / Sai (cho Bài 13, 15, 16) */}
          {stageConfig.sensorControls && stageConfig.sensorControls.length > 0 && (
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-2.5 space-y-2">
              <div className="text-[11px] font-extrabold text-indigo-900">
                Thử nghiệm điều kiện trên sân khấu (Đúng / Sai):
              </div>
              {stageConfig.sensorControls.map((ctrl) => {
                const isOn = Boolean(sensorValues[ctrl.key]);
                return (
                  <div
                    key={ctrl.key}
                    className="flex flex-wrap items-center justify-between gap-2 bg-white border border-indigo-200 rounded-lg px-2.5 py-1.5 text-xs"
                  >
                    <span className="font-bold text-slate-800">
                      {ctrl.label}:
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setSensorValues((prev) => ({
                            ...prev,
                            [ctrl.key]: true,
                          }))
                        }
                        className={`px-2 py-1 rounded-md text-[11px] font-extrabold cursor-pointer ${
                          isOn
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        ĐÚNG ({ctrl.trueLabel})
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSensorValues((prev) => ({
                            ...prev,
                            [ctrl.key]: false,
                          }))
                        }
                        className={`px-2 py-1 rounded-md text-[11px] font-extrabold cursor-pointer ${
                          !isOn
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        SAI ({ctrl.falseLabel})
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Nút điều khiển Chạy / Dừng / Từng bước / Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleRunProgram}
                disabled={blocks.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 disabled:opacity-45 cursor-pointer"
              >
                <Play size={14} className="fill-white" />
                <span>Chạy</span>
              </button>

              <button
                type="button"
                onClick={handleStopProgram}
                disabled={!isPlaying}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-40 cursor-pointer"
              >
                <Square size={13} className="fill-white" />
                <span>Dừng</span>
              </button>

              <button
                type="button"
                onClick={handleStepForward}
                disabled={summary.frames.length <= 1}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                title="Thực hiện từng bước một"
              >
                <StepForward size={14} />
                <span>Từng bước</span>
              </button>

              <button
                type="button"
                onClick={handleResetStage}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                title="Đưa nhân vật về vị trí ban đầu"
              >
                <RotateCcw size={13} />
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setSpeedMode((prev) => (prev === 'normal' ? 'fast' : 'normal'))
              }
              className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold hover:bg-slate-200 cursor-pointer"
            >
              Tốc độ: {speedMode === 'fast' ? 'Nhanh' : 'Vừa'}
            </button>
          </div>

          {/* Sân khấu SVG + Hộp hiển thị giá trị biến trực tiếp */}
          <div className="border-2 border-slate-200 rounded-2xl overflow-hidden bg-slate-50 relative">
            <svg
              ref={stageSvgRef}
              xmlns="http://www.w3.org/2000/svg"
              viewBox={`0 0 ${SCRATCH_STAGE_WIDTH} ${SCRATCH_STAGE_HEIGHT}`}
              className="w-full h-auto block"
              role="img"
              aria-label="Sân khấu thực thi chương trình Scratch mô phỏng"
            >
              {stageConfig.backdrop === 'grid' && (
                <g>
                  <rect
                    width={SCRATCH_STAGE_WIDTH}
                    height={SCRATCH_STAGE_HEIGHT}
                    fill="#FFFFFF"
                  />
                  {Array.from({ length: 22 }).map((_, i) => (
                    <line
                      key={`vx-${i}`}
                      x1={i * 20}
                      y1={0}
                      x2={i * 20}
                      y2={SCRATCH_STAGE_HEIGHT}
                      stroke="#E2E8F0"
                      strokeWidth={1}
                    />
                  ))}
                  {Array.from({ length: 14 }).map((_, i) => (
                    <line
                      key={`hy-${i}`}
                      x1={0}
                      y1={i * 20}
                      x2={SCRATCH_STAGE_WIDTH}
                      y2={i * 20}
                      stroke="#E2E8F0"
                      strokeWidth={1}
                    />
                  ))}
                </g>
              )}

              {stageConfig.backdrop === 'school' && (
                <g>
                  <rect
                    width={SCRATCH_STAGE_WIDTH}
                    height={195}
                    fill={sensorValues.weather_rain ? '#CBD5E1' : '#EFF6FF'}
                  />
                  <rect
                    y={195}
                    width={SCRATCH_STAGE_WIDTH}
                    height={85}
                    fill="#FEF3C7"
                  />
                  <line
                    x1={0}
                    y1={195}
                    x2={SCRATCH_STAGE_WIDTH}
                    y2={195}
                    stroke="#FDE68A"
                    strokeWidth={3}
                  />
                  {sensorValues.weather_rain ? (
                    <g opacity={0.7}>
                      <ellipse cx={350} cy={40} rx={36} ry={16} fill="#64748B" />
                      <line x1={330} y1={60} x2={324} y2={78} stroke="#2563EB" strokeWidth={2} />
                      <line x1={350} y1={60} x2={344} y2={78} stroke="#2563EB" strokeWidth={2} />
                      <line x1={370} y1={60} x2={364} y2={78} stroke="#2563EB" strokeWidth={2} />
                    </g>
                  ) : (
                    <circle cx={390} cy={42} r={20} fill="#FDE047" />
                  )}
                </g>
              )}

              {stageConfig.backdrop === 'park' && (
                <g>
                  <rect
                    width={SCRATCH_STAGE_WIDTH}
                    height={180}
                    fill={sensorValues.weather_rain ? '#CBD5E1' : '#E0F2FE'}
                  />
                  <rect
                    y={180}
                    width={SCRATCH_STAGE_WIDTH}
                    height={100}
                    fill="#DCFCE7"
                  />
                  {sensorValues.traffic_red !== undefined && (
                    <g transform="translate(388, 34)">
                      <rect
                        x={-14}
                        y={-14}
                        width={28}
                        height={54}
                        rx={6}
                        fill="#1E293B"
                      />
                      <circle
                        cx={0}
                        cy={0}
                        r={8}
                        fill={sensorValues.traffic_red ? '#EF4444' : '#475569'}
                      />
                      <circle
                        cx={0}
                        cy={24}
                        r={8}
                        fill={!sensorValues.traffic_red ? '#22C55E' : '#475569'}
                      />
                    </g>
                  )}
                  <circle cx={52} cy={44} r={18} fill="#FDE047" />
                </g>
              )}

              {stageConfig.backdrop === 'garden' && (
                <g>
                  <rect
                    width={SCRATCH_STAGE_WIDTH}
                    height={SCRATCH_STAGE_HEIGHT}
                    fill="#F0FDF4"
                  />
                  <rect
                    x={28}
                    y={120}
                    width={384}
                    height={50}
                    rx={20}
                    fill="#FEF9C3"
                    opacity={0.75}
                  />
                </g>
              )}

              {stageConfig.guidePath && stageConfig.guidePath.length >= 2 && (
                <polyline
                  points={stageConfig.guidePath
                    .map((p) => `${p.x},${p.y}`)
                    .join(' ')}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth={2}
                  strokeDasharray="6 5"
                />
              )}

              {stageConfig.guidePolygon &&
                stageConfig.guidePolygon.points.length >= 3 && (
                  <g>
                    <polygon
                      points={stageConfig.guidePolygon.points
                        .map((p) => `${p.x},${p.y}`)
                        .join(' ')}
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth={2}
                      strokeDasharray="6 4"
                    />
                    {stageConfig.guidePolygon.label && (
                      <text
                        x={SCRATCH_STAGE_WIDTH - 12}
                        y={20}
                        textAnchor="end"
                        fontSize={10}
                        fontWeight="700"
                        fill="#64748B"
                      >
                        {stageConfig.guidePolygon.label}
                      </text>
                    )}
                  </g>
                )}

              {currentFrame.segments.map((seg, sIdx) => (
                <line
                  key={`seg-${sIdx}`}
                  x1={seg.x1}
                  y1={seg.y1}
                  x2={seg.x2}
                  y2={seg.y2}
                  stroke={seg.color}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
              ))}

              {(stageConfig.landmarks || []).map((lm) => (
                <StageLandmarkSvg
                  key={lm.id}
                  landmark={lm}
                  visited={currentFrame.visitedLandmarks.includes(lm.id)}
                />
              ))}

              <StageSpriteSvg
                character={stageConfig.character}
                frame={currentFrame}
              />

              {/* Hộp giám sát giá trị Biến trực tiếp trên sân khấu (kiểu Scratch) */}
              {stageVarEntries.length > 0 && (
                <g transform="translate(10, 10)">
                  {stageVarEntries.slice(0, 4).map(([vName, vVal], i) => (
                    <g key={vName} transform={`translate(0, ${i * 26})`}>
                      <rect
                        x={0}
                        y={0}
                        width={Math.min(185, Math.max(105, vName.length * 7 + 58))}
                        height={22}
                        rx={6}
                        fill="#FFF7ED"
                        stroke="#EA580C"
                        strokeWidth={1.5}
                      />
                      <text
                        x={8}
                        y={14.5}
                        fontSize={10.5}
                        fontWeight="700"
                        fill="#9A3412"
                      >
                        {vName}
                      </text>
                      <rect
                        x={
                          Math.min(185, Math.max(105, vName.length * 7 + 58)) -
                          44
                        }
                        y={3}
                        width={40}
                        height={16}
                        rx={4}
                        fill="#EA580C"
                      />
                      <text
                        x={
                          Math.min(185, Math.max(105, vName.length * 7 + 58)) -
                          24
                        }
                        y={14}
                        textAnchor="middle"
                        fontSize={10}
                        fontWeight="800"
                        fill="#FFFFFF"
                      >
                        {vVal}
                      </text>
                    </g>
                  ))}
                </g>
              )}
            </svg>
          </div>

          {/* Nút lưu & tải minh chứng sản phẩm lập trình (Bài 16) */}
          {enableProductExport && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 space-y-2">
              <div className="text-xs font-extrabold text-emerald-900">
                Lưu & tải sản phẩm lập trình làm minh chứng học tập:
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportProductJson}
                  disabled={blocks.length === 0}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 disabled:opacity-45 cursor-pointer"
                >
                  <Download size={14} />
                  <span>Lưu chương trình (.json)</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportStageSvg}
                  disabled={blocks.length === 0}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-800 text-xs font-extrabold hover:bg-emerald-100 disabled:opacity-45 cursor-pointer"
                >
                  <ImageIcon size={14} />
                  <span>Tải ảnh sân khấu (.svg)</span>
                </button>
              </div>
              {exportNotice && (
                <div className="text-[11px] font-bold text-emerald-800">
                  ✓ {exportNotice}
                </div>
              )}
            </div>
          )}

          {/* Thông số sân khấu & nhật ký thực thi */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-600 tabular-nums">
              <span>
                Vị trí: ({Math.round(currentFrame.x)},{' '}
                {Math.round(currentFrame.y)})
              </span>
              <span>Hướng: {((currentFrame.angle % 360) + 360) % 360}°</span>
              <span>
                Bước: {frameIndex}/{Math.max(0, summary.frames.length - 1)}
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-slate-800 font-semibold flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-blue-600 shrink-0" />
              <span className="truncate">{currentFrame.logText}</span>
            </div>

            {summary.geometry.drawnSegmentCount > 0 && (
              <div className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5">
                Nét bút vẽ: {summary.geometry.drawnSegmentCount} đoạn ·{' '}
                {summary.geometry.shapeDetected === 'square'
                  ? 'Nhận diện: Hình vuông khép kín'
                  : summary.geometry.shapeDetected === 'triangle'
                  ? 'Nhận diện: Hình tam giác đều khép kín'
                  : summary.geometry.shapeDetected === 'hexagon'
                  ? 'Nhận diện: Hình lục giác đều khép kín'
                  : summary.geometry.shapeDetected === 'rectangle'
                  ? 'Nhận diện: Hình chữ nhật khép kín'
                  : summary.geometry.isClosedLoop
                  ? 'Hình khép kín'
                  : 'Chưa khép kín'}
              </div>
            )}

            {summary.diagnostics.length > 0 && blocks.length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 text-[11px] text-amber-950 font-semibold flex items-start gap-1.5">
                <AlertTriangle
                  size={13}
                  className="text-amber-600 shrink-0 mt-0.5"
                />
                <span>{summary.diagnostics[0]}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
