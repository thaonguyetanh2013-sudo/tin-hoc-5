import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Circle,
  CopyPlus,
  Download,
  Eraser,
  Grid,
  Layers,
  Minus,
  MousePointer2,
  PaintBucket,
  Palette,
  Pencil,
  RotateCcw,
  Save,
  Square,
  Star,
  Trash2,
  Triangle,
  Type,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  GRAPHICS_BG_OPTIONS,
  GRAPHICS_PALETTE,
  GraphicsCanvasState,
  GraphicsShape,
  GraphicsShapeType,
  GraphicsStroke,
  GraphicsToolId,
} from '../data/lesson8a';

const CANVAS_W = 640;
const CANVAS_H = 380;

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function buildTrianglePoints(x: number, y: number, w: number, h: number): string {
  const topX = Math.round(x + w / 2);
  const topY = Math.round(y);
  const leftX = Math.round(x);
  const leftY = Math.round(y + h);
  const rightX = Math.round(x + w);
  const rightY = Math.round(y + h);
  return `${topX},${topY} ${leftX},${leftY} ${rightX},${rightY}`;
}

function buildStarPoints(x: number, y: number, w: number, h: number): string {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const rxOuter = w / 2;
  const ryOuter = h / 2;
  const rxInner = w * 0.22;
  const ryInner = h * 0.22;
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const rx = i % 2 === 0 ? rxOuter : rxInner;
    const ry = i % 2 === 0 ? ryOuter : ryInner;
    pts.push(
      `${Math.round(cx + Math.cos(angle) * rx)},${Math.round(
        cy + Math.sin(angle) * ry
      )}`
    );
  }
  return pts.join(' ');
}

function getShapeTypeLabel(type: GraphicsShapeType): string {
  switch (type) {
    case 'rect':
      return 'Hình chữ nhật';
    case 'circle':
      return 'Hình tròn';
    case 'triangle':
      return 'Hình tam giác';
    case 'star':
      return 'Ngôi sao';
    case 'line':
      return 'Đoạn thẳng';
    case 'text':
      return 'Hộp chữ';
  }
}

function buildExportSvgString(canvas: GraphicsCanvasState): string {
  const shapeTags = canvas.shapes
    .map((s) => {
      if (s.type === 'rect') {
        return `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="4" fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" />`;
      }
      if (s.type === 'circle') {
        return `<ellipse cx="${s.x + s.w / 2}" cy="${s.y + s.h / 2}" rx="${
          s.w / 2
        }" ry="${s.h / 2}" fill="${s.fill}" stroke="${
          s.stroke
        }" stroke-width="${s.strokeWidth}" />`;
      }
      if (s.type === 'triangle') {
        return `<polygon points="${buildTrianglePoints(
          s.x,
          s.y,
          s.w,
          s.h
        )}" fill="${s.fill}" stroke="${s.stroke}" stroke-width="${
          s.strokeWidth
        }" />`;
      }
      if (s.type === 'star') {
        return `<polygon points="${buildStarPoints(
          s.x,
          s.y,
          s.w,
          s.h
        )}" fill="${s.fill}" stroke="${s.stroke}" stroke-width="${
          s.strokeWidth
        }" />`;
      }
      if (s.type === 'line') {
        return `<line x1="${s.x}" y1="${s.y}" x2="${s.x + s.w}" y2="${
          s.y + s.h
        }" stroke="${s.stroke}" stroke-width="${Math.max(
          3,
          s.strokeWidth
        )}" stroke-linecap="round" />`;
      }
      const escaped = (s.text || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return `<text x="${s.x}" y="${s.y + (s.fontSize || 22)}" fill="${
        s.fill
      }" font-family="sans-serif" font-weight="700" font-size="${
        s.fontSize || 22
      }">${escaped}</text>`;
    })
    .join('\n  ');

  const strokeTags = canvas.strokes
    .map((st) => {
      const pts = st.points.map((p) => `${p.x},${p.y}`).join(' ');
      return `<polyline points="${pts}" fill="none" stroke="${st.color}" stroke-width="${st.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" />`;
    })
    .join('\n  ');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CANVAS_W} ${CANVAS_H}" width="${CANVAS_W}" height="${CANVAS_H}">
  <rect width="${CANVAS_W}" height="${CANVAS_H}" fill="${canvas.backgroundColor}" />
  ${shapeTags}
  ${strokeTags}
</svg>`;
}

export interface MiniGraphicsStudioProps {
  canvas: GraphicsCanvasState;
  onChangeCanvas: (
    updater: (prev: GraphicsCanvasState) => GraphicsCanvasState
  ) => void;
  windowTitle?: string;
  allowTextTool?: boolean;
  allowDuplicate?: boolean;
  allowExportSvg?: boolean;
  allowFileSave?: boolean;
  defaultTextPrompt?: string;
}

export const MiniGraphicsStudio: React.FC<MiniGraphicsStudioProps> = ({
  canvas,
  onChangeCanvas,
  windowTitle = 'Xưởng vẽ Đồ họa mô phỏng',
  allowTextTool = false,
  allowDuplicate = true,
  allowExportSvg = false,
  allowFileSave = true,
  defaultTextPrompt = 'Chúc mừng 20/11',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [activeTool, setActiveTool] = useState<GraphicsToolId>('rect');
  const [activeColor, setActiveColor] = useState<string>('#2563eb');
  const [strokeWidth, setStrokeWidth] = useState<number>(3);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [selectedShapeId, setSelectedShapeId] = useState<string | null>(null);
  const [textDraft, setTextDraft] = useState<string>(defaultTextPrompt);
  const [textSize, setTextSize] = useState<number>(22);
  const [history, setHistory] = useState<GraphicsCanvasState[]>([]);
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  // Trạng thái kéo vẽ / di chuyển trực tiếp
  const [dragState, setDragState] = useState<
    | null
    | {
        mode: 'draw-shape';
        tool: Exclude<GraphicsShapeType, 'text'>;
        startX: number;
        startY: number;
        currX: number;
        currY: number;
      }
    | {
        mode: 'draw-pencil';
        points: { x: number; y: number }[];
      }
    | {
        mode: 'move-shape';
        shapeId: string;
        originX: number;
        originY: number;
        startMouseX: number;
        startMouseY: number;
      }
  >(null);

  const selectedShape =
    canvas.shapes.find((s) => s.id === selectedShapeId) || null;

  function pushUndo(snapshot: GraphicsCanvasState) {
    setHistory((prev) => [...prev.slice(-19), snapshot]);
  }

  function mutateCanvas(
    updater: (prev: GraphicsCanvasState) => GraphicsCanvasState,
    toolToRecord?: GraphicsToolId,
    recordUndo = true
  ) {
    if (recordUndo) {
      pushUndo(canvas);
    }
    onChangeCanvas((prev) => {
      const updated = updater(prev);
      const nextUsed =
        toolToRecord && !updated.usedTools.includes(toolToRecord)
          ? [...updated.usedTools, toolToRecord]
          : updated.usedTools;
      return {
        ...updated,
        usedTools: nextUsed,
      };
    });
  }

  function handleUndo() {
    if (history.length === 0) return;
    const prevSnap = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    onChangeCanvas(() => prevSnap);
    setSelectedShapeId(null);
  }

  function getSvgCoords(e: React.PointerEvent<SVGSVGElement>): {
    x: number;
    y: number;
  } {
    const el = svgRef.current;
    if (!el) return { x: 0, y: 0 };
    const rect = el.getBoundingClientRect();
    const scaleX = CANVAS_W / Math.max(1, rect.width);
    const scaleY = CANVAS_H / Math.max(1, rect.height);
    return {
      x: Math.round(clamp((e.clientX - rect.left) * scaleX, 0, CANVAS_W)),
      y: Math.round(clamp((e.clientY - rect.top) * scaleY, 0, CANVAS_H)),
    };
  }

  function insertTextAt(x: number, y: number) {
    const clean = textDraft.trim();
    if (!clean) return;
    const approxW = Math.min(480, Math.max(110, clean.length * (textSize * 0.58)));
    const newShape: GraphicsShape = {
      id: makeId('txt'),
      type: 'text',
      x: clamp(x, 16, CANVAS_W - 140),
      y: clamp(y, 16, CANVAS_H - 40),
      w: Math.round(approxW),
      h: Math.round(textSize * 1.45),
      fill: activeColor,
      stroke: 'none',
      strokeWidth: 0,
      text: clean,
      fontSize: textSize,
    };
    mutateCanvas(
      (prev) => ({
        ...prev,
        shapes: [...prev.shapes, newShape],
        saved: false,
      }),
      'text'
    );
    setSelectedShapeId(newShape.id);
    setActiveTool('select');
  }

  function handleCanvasPointerDown(e: React.PointerEvent<SVGSVGElement>) {
    const pt = getSvgCoords(e);

    if (activeTool === 'select') {
      // Nhấp vùng trống sẽ bỏ chọn
      setSelectedShapeId(null);
      return;
    }

    if (activeTool === 'fill') {
      // Tô màu nền trang vẽ khi bấm ra vùng trống
      mutateCanvas(
        (prev) => ({
          ...prev,
          backgroundColor: activeColor,
          saved: false,
        }),
        'fill'
      );
      return;
    }

    if (activeTool === 'text' && allowTextTool) {
      insertTextAt(pt.x, pt.y);
      return;
    }

    if (activeTool === 'pencil') {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragState({
        mode: 'draw-pencil',
        points: [pt],
      });
      return;
    }

    if (
      activeTool === 'rect' ||
      activeTool === 'circle' ||
      activeTool === 'triangle' ||
      activeTool === 'star' ||
      activeTool === 'line'
    ) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragState({
        mode: 'draw-shape',
        tool: activeTool,
        startX: pt.x,
        startY: pt.y,
        currX: pt.x,
        currY: pt.y,
      });
    }
  }

  function handleCanvasPointerMove(e: React.PointerEvent<SVGSVGElement>) {
    if (!dragState) return;
    const pt = getSvgCoords(e);

    if (dragState.mode === 'draw-shape') {
      setDragState({ ...dragState, currX: pt.x, currY: pt.y });
      return;
    }

    if (dragState.mode === 'draw-pencil') {
      const last = dragState.points[dragState.points.length - 1];
      if (Math.hypot(pt.x - last.x, pt.y - last.y) >= 4) {
        setDragState({
          ...dragState,
          points: [...dragState.points, pt],
        });
      }
      return;
    }

    if (dragState.mode === 'move-shape') {
      const dx = pt.x - dragState.startMouseX;
      const dy = pt.y - dragState.startMouseY;
      onChangeCanvas((prev) => ({
        ...prev,
        shapes: prev.shapes.map((s) =>
          s.id === dragState.shapeId
            ? {
                ...s,
                x: Math.round(clamp(dragState.originX + dx, 4, CANVAS_W - 24)),
                y: Math.round(clamp(dragState.originY + dy, 4, CANVAS_H - 24)),
              }
            : s
        ),
        saved: false,
      }));
    }
  }

  function handleCanvasPointerUp() {
    if (!dragState) return;

    if (dragState.mode === 'draw-shape') {
      const rawW = dragState.currX - dragState.startX;
      const rawH = dragState.currY - dragState.startY;
      const draggedEnough = Math.hypot(rawW, rawH) > 14;

      let x = Math.min(dragState.startX, dragState.currX);
      let y = Math.min(dragState.startY, dragState.currY);
      let w = Math.abs(rawW);
      let h = Math.abs(rawH);

      if (dragState.tool === 'line') {
        if (!draggedEnough) {
          x = clamp(dragState.startX - 50, 12, CANVAS_W - 110);
          y = clamp(dragState.startY, 12, CANVAS_H - 12);
          w = 100;
          h = 0;
        } else {
          x = dragState.startX;
          y = dragState.startY;
          w = rawW;
          h = rawH;
        }
      } else if (!draggedEnough) {
        const defW =
          dragState.tool === 'circle'
            ? 78
            : dragState.tool === 'star'
            ? 74
            : 108;
        const defH =
          dragState.tool === 'circle'
            ? 78
            : dragState.tool === 'star'
            ? 74
            : 82;
        x = clamp(Math.round(dragState.startX - defW / 2), 8, CANVAS_W - defW - 8);
        y = clamp(Math.round(dragState.startY - defH / 2), 8, CANVAS_H - defH - 8);
        w = defW;
        h = defH;
      } else {
        w = Math.max(24, w);
        h = Math.max(24, h);
      }

      const newShape: GraphicsShape = {
        id: makeId(dragState.tool),
        type: dragState.tool,
        x,
        y,
        w,
        h,
        fill: dragState.tool === 'line' ? 'none' : activeColor,
        stroke: dragState.tool === 'line' ? activeColor : '#0f172a',
        strokeWidth: dragState.tool === 'line' ? Math.max(3, strokeWidth) : 2,
      };
      mutateCanvas(
        (prev) => ({
          ...prev,
          shapes: [...prev.shapes, newShape],
          saved: false,
        }),
        dragState.tool
      );
      setSelectedShapeId(newShape.id);
    }

    if (dragState.mode === 'draw-pencil') {
      const pts =
        dragState.points.length >= 2
          ? dragState.points
          : [
              dragState.points[0],
              {
                x: dragState.points[0].x + 12,
                y: dragState.points[0].y + 4,
              },
            ];
      const newStroke: GraphicsStroke = {
        id: makeId('stk'),
        points: pts,
        color: activeColor,
        strokeWidth,
      };
      mutateCanvas(
        (prev) => ({
          ...prev,
          strokes: [...prev.strokes, newStroke],
          saved: false,
        }),
        'pencil'
      );
    }

    if (dragState.mode === 'move-shape') {
      // Ghi nhận đã dùng công cụ select
      onChangeCanvas((prev) => ({
        ...prev,
        usedTools: prev.usedTools.includes('select')
          ? prev.usedTools
          : [...prev.usedTools, 'select'],
      }));
    }

    setDragState(null);
  }

  function handleShapePointerDown(
    e: React.PointerEvent<SVGElement>,
    shape: GraphicsShape
  ) {
    e.stopPropagation();

    if (activeTool === 'eraser') {
      mutateCanvas(
        (prev) => ({
          ...prev,
          shapes: prev.shapes.filter((s) => s.id !== shape.id),
          saved: false,
        }),
        'eraser'
      );
      if (selectedShapeId === shape.id) setSelectedShapeId(null);
      return;
    }

    if (activeTool === 'fill') {
      mutateCanvas(
        (prev) => ({
          ...prev,
          shapes: prev.shapes.map((s) =>
            s.id === shape.id
              ? s.type === 'line'
                ? { ...s, stroke: activeColor }
                : { ...s, fill: activeColor }
              : s
          ),
          saved: false,
        }),
        'fill'
      );
      setSelectedShapeId(shape.id);
      return;
    }

    if (activeTool === 'select') {
      setSelectedShapeId(shape.id);
      const el = svgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scaleX = CANVAS_W / Math.max(1, rect.width);
      const scaleY = CANVAS_H / Math.max(1, rect.height);
      const mx = Math.round(clamp((e.clientX - rect.left) * scaleX, 0, CANVAS_W));
      const my = Math.round(clamp((e.clientY - rect.top) * scaleY, 0, CANVAS_H));
      pushUndo(canvas);
      setDragState({
        mode: 'move-shape',
        shapeId: shape.id,
        originX: shape.x,
        originY: shape.y,
        startMouseX: mx,
        startMouseY: my,
      });
    }
  }

  function handleStrokeClick(e: React.PointerEvent<SVGPolylineElement>, strokeId: string) {
    if (activeTool !== 'eraser') return;
    e.stopPropagation();
    mutateCanvas(
      (prev) => ({
        ...prev,
        strokes: prev.strokes.filter((st) => st.id !== strokeId),
        saved: false,
      }),
      'eraser'
    );
  }

  function updateSelectedShape(
    patcher: (shape: GraphicsShape) => GraphicsShape,
    toolMark: GraphicsToolId = 'select'
  ) {
    if (!selectedShapeId) return;
    mutateCanvas(
      (prev) => ({
        ...prev,
        shapes: prev.shapes.map((s) =>
          s.id === selectedShapeId ? patcher(s) : s
        ),
        saved: false,
      }),
      toolMark
    );
  }

  function handleDuplicateSelected() {
    if (!selectedShape) return;
    const cloned: GraphicsShape = {
      ...selectedShape,
      id: makeId(selectedShape.type),
      tag: undefined,
      x: clamp(selectedShape.x + 26, 8, CANVAS_W - 50),
      y: clamp(selectedShape.y + 18, 8, CANVAS_H - 40),
    };
    mutateCanvas(
      (prev) => ({
        ...prev,
        shapes: [...prev.shapes, cloned],
        saved: false,
      }),
      'select'
    );
    setSelectedShapeId(cloned.id);
  }

  function handleMoveLayer(direction: 'up' | 'down') {
    if (!selectedShapeId) return;
    mutateCanvas((prev) => {
      const idx = prev.shapes.findIndex((s) => s.id === selectedShapeId);
      if (idx < 0) return prev;
      const target = direction === 'up' ? idx + 1 : idx - 1;
      if (target < 0 || target >= prev.shapes.length) return prev;
      const arr = [...prev.shapes];
      const [item] = arr.splice(idx, 1);
      arr.splice(target, 0, item);
      return { ...prev, shapes: arr, saved: false };
    }, 'select');
  }

  function handleDeleteSelected() {
    if (!selectedShapeId) return;
    mutateCanvas(
      (prev) => ({
        ...prev,
        shapes: prev.shapes.filter((s) => s.id !== selectedShapeId),
        saved: false,
      }),
      'eraser'
    );
    setSelectedShapeId(null);
  }

  function handleExportSvg() {
    const svgContent = buildExportSvgString(canvas);
    const blob = new Blob([svgContent], {
      type: 'image/svg+xml;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const baseName = (canvas.fileName || 'san_pham_do_hoa')
      .replace(/\.(png|jpg|svg)$/i, '')
      .trim();
    a.href = url;
    a.download = `${baseName || 'san_pham_do_hoa'}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setExportMessage(`Đã tải tệp ảnh "${baseName || 'san_pham_do_hoa'}.svg" về máy!`);
    window.setTimeout(() => setExportMessage(null), 4000);
  }

  const tools: {
    id: GraphicsToolId;
    label: string;
    icon: React.FC<{ size?: number; className?: string }>;
  }[] = [
    { id: 'select', label: 'Chọn / Di chuyển', icon: MousePointer2 },
    { id: 'rect', label: 'Chữ nhật', icon: Square },
    { id: 'circle', label: 'Hình tròn', icon: Circle },
    { id: 'triangle', label: 'Tam giác', icon: Triangle },
    { id: 'star', label: 'Ngôi sao', icon: Star },
    { id: 'line', label: 'Đoạn thẳng', icon: Minus },
    { id: 'pencil', label: 'Bút vẽ', icon: Pencil },
    ...(allowTextTool
      ? [{ id: 'text' as const, label: 'Chèn chữ', icon: Type }]
      : []),
    { id: 'fill', label: 'Tô màu', icon: PaintBucket },
    { id: 'eraser', label: 'Tẩy xóa', icon: Eraser },
  ];

  const activeColorName =
    GRAPHICS_PALETTE.find((c) => c.hex === activeColor)?.label || activeColor;

  return (
    <div className="rounded-2xl border-2 border-slate-300 bg-slate-100 overflow-hidden shadow-xs">
      {/* Thanh tiêu đề cửa sổ */}
      <div className="bg-blue-700 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
          <Palette size={16} className="text-amber-300" />
          <span>{windowTitle}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={history.length === 0}
            onClick={handleUndo}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 disabled:opacity-40 text-xs font-bold cursor-pointer"
          >
            <Undo2 size={13} />
            <span>Hoàn tác</span>
          </button>
          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
              showGrid
                ? 'bg-amber-400 text-slate-900'
                : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            <Grid size={13} />
            <span>Lưới</span>
          </button>
          <button
            type="button"
            onClick={() => {
              mutateCanvas((prev) => ({
                ...prev,
                shapes: [],
                strokes: [],
                backgroundColor: '#ffffff',
                saved: false,
              }));
              setSelectedShapeId(null);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-rose-500 text-xs font-bold cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Xóa hết</span>
          </button>
          {allowExportSvg && (
            <button
              type="button"
              onClick={handleExportSvg}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-extrabold cursor-pointer"
            >
              <Download size={13} />
              <span>Tải ảnh (.svg)</span>
            </button>
          )}
        </div>
      </div>

      {/* Thanh công cụ vẽ (Hộp công cụ) */}
      <div className="bg-white px-3 py-2.5 border-b border-slate-200 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wide mr-1">
          Công cụ:
        </span>
        {tools.map((t) => {
          const Icon = t.icon;
          const active = activeTool === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTool(t.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-blue-600 border-blue-700 text-white shadow-xs'
                  : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-blue-50 hover:border-blue-300'
              }`}
            >
              <Icon size={14} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bảng chọn màu vẽ, cỡ nét & màu nền tranh */}
      <div className="bg-slate-50 px-3 py-2 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-slate-600 mr-0.5">
            Màu vẽ ({activeColorName}):
          </span>
          {GRAPHICS_PALETTE.map((c) => {
            const active = activeColor === c.hex;
            return (
              <button
                key={c.hex}
                type="button"
                onClick={() => setActiveColor(c.hex)}
                title={`Màu ${c.label}`}
                aria-label={`Chọn màu ${c.label}`}
                className={`w-6 h-6 rounded-full ${c.swatchClass} transition-transform cursor-pointer ${
                  active
                    ? 'ring-2 ring-offset-2 ring-amber-400 scale-110'
                    : 'hover:scale-105'
                }`}
              />
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Độ dày nét */}
          <div className="flex items-center gap-1">
            <span className="text-[11px] font-bold text-slate-600">Nét:</span>
            {[
              { w: 2, label: 'Mảnh' },
              { w: 4, label: 'Vừa' },
              { w: 7, label: 'Dày' },
            ].map((st) => (
              <button
                key={st.w}
                type="button"
                onClick={() => setStrokeWidth(st.w)}
                className={`px-2 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                  strokeWidth === st.w
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Màu nền nhanh */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-600">
              Nền tranh:
            </span>
            {GRAPHICS_BG_OPTIONS.map((bg) => (
              <button
                key={bg.hex}
                type="button"
                title={`Đổi nền: ${bg.label}`}
                aria-label={`Đổi nền ${bg.label}`}
                onClick={() =>
                  mutateCanvas(
                    (prev) => ({
                      ...prev,
                      backgroundColor: bg.hex,
                      saved: false,
                    }),
                    'fill'
                  )
                }
                className={`w-6 h-6 rounded-lg border-2 ${bg.swatchClass} cursor-pointer ${
                  canvas.backgroundColor === bg.hex
                    ? 'border-blue-600 ring-2 ring-blue-300'
                    : 'border-slate-300 hover:border-slate-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Thanh nhập chữ khi đang chọn công cụ Chèn chữ (Bài 9A) */}
      {allowTextTool && activeTool === 'text' && (
        <div className="bg-amber-50 px-3.5 py-2.5 border-b border-amber-200 flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-amber-950">
            Nội dung chữ cần chèn:
          </span>
          <input
            type="text"
            value={textDraft}
            onChange={(e) => setTextDraft(e.target.value)}
            placeholder="Nhập lời chúc hoặc tiêu đề..."
            className="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            aria-label="Cỡ chữ đồ họa"
            value={textSize}
            onChange={(e) => setTextSize(Number(e.target.value))}
            className="px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white text-xs font-bold text-slate-800 cursor-pointer"
          >
            {[16, 20, 24, 28].map((sz) => (
              <option key={sz} value={sz}>
                Cỡ {sz}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => insertTextAt(180, 70)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-extrabold hover:bg-blue-700 cursor-pointer"
          >
            <Type size={13} />
            <span>Đặt chữ lên tranh</span>
          </button>
          <span className="text-[11px] text-amber-900">
            (Hoặc bấm trực tiếp lên vị trí muốn đặt chữ trên trang vẽ)
          </span>
        </div>
      )}

      {/* Thanh chỉnh sửa đối tượng đang chọn */}
      {selectedShape && (
        <div className="bg-blue-50 px-3.5 py-2 border-b border-blue-200 flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-blue-950">
            Đang chọn: {getShapeTypeLabel(selectedShape.type)}
          </span>

          {/* Di chuyển 4 hướng */}
          <div className="flex items-center gap-0.5 bg-white border border-blue-200 rounded-lg p-0.5">
            <button
              type="button"
              title="Sang trái"
              onClick={() =>
                updateSelectedShape((s) => ({
                  ...s,
                  x: clamp(s.x - 14, 4, CANVAS_W - 24),
                }))
              }
              className="p-1 rounded hover:bg-blue-100 text-slate-700 cursor-pointer"
            >
              <ArrowLeft size={13} />
            </button>
            <button
              type="button"
              title="Lên trên"
              onClick={() =>
                updateSelectedShape((s) => ({
                  ...s,
                  y: clamp(s.y - 14, 4, CANVAS_H - 24),
                }))
              }
              className="p-1 rounded hover:bg-blue-100 text-slate-700 cursor-pointer"
            >
              <ArrowUp size={13} />
            </button>
            <button
              type="button"
              title="Xuống dưới"
              onClick={() =>
                updateSelectedShape((s) => ({
                  ...s,
                  y: clamp(s.y + 14, 4, CANVAS_H - 24),
                }))
              }
              className="p-1 rounded hover:bg-blue-100 text-slate-700 cursor-pointer"
            >
              <ArrowDown size={13} />
            </button>
            <button
              type="button"
              title="Sang phải"
              onClick={() =>
                updateSelectedShape((s) => ({
                  ...s,
                  x: clamp(s.x + 14, 4, CANVAS_W - 24),
                }))
              }
              className="p-1 rounded hover:bg-blue-100 text-slate-700 cursor-pointer"
            >
              <ArrowRight size={13} />
            </button>
          </div>

          {/* Phóng to / Thu nhỏ */}
          {selectedShape.type !== 'text' ? (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  updateSelectedShape((s) => ({
                    ...s,
                    w: Math.max(20, Math.round(s.w * 0.85)),
                    h: Math.max(
                      s.type === 'line' ? 0 : 20,
                      Math.round(s.h * 0.85)
                    ),
                  }))
                }
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-blue-300 bg-white text-xs font-bold text-blue-900 hover:bg-blue-100 cursor-pointer"
              >
                <ZoomOut size={13} />
                <span>Thu nhỏ</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  updateSelectedShape((s) => ({
                    ...s,
                    w: Math.min(CANVAS_W - 20, Math.round(s.w * 1.18)),
                    h: Math.min(CANVAS_H - 20, Math.round(s.h * 1.18)),
                  }))
                }
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-blue-300 bg-white text-xs font-bold text-blue-900 hover:bg-blue-100 cursor-pointer"
              >
                <ZoomIn size={13} />
                <span>Phóng to</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5">
              <input
                type="text"
                value={selectedShape.text || ''}
                onChange={(e) =>
                  updateSelectedShape((s) => ({
                    ...s,
                    text: e.target.value,
                    w: Math.max(100, e.target.value.length * ((s.fontSize || 22) * 0.58)),
                  }))
                }
                className="px-2.5 py-1 rounded-lg border border-blue-300 bg-white text-xs font-bold text-slate-900"
              />
              <select
                aria-label="Cỡ chữ hộp văn bản"
                value={selectedShape.fontSize || 22}
                onChange={(e) =>
                  updateSelectedShape((s) => ({
                    ...s,
                    fontSize: Number(e.target.value),
                  }))
                }
                className="px-2 py-1 rounded-lg border border-blue-300 bg-white text-xs font-bold text-slate-800 cursor-pointer"
              >
                {[16, 20, 24, 28].map((sz) => (
                  <option key={sz} value={sz}>
                    Cỡ {sz}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Tô màu đang chọn */}
          <button
            type="button"
            onClick={() =>
              updateSelectedShape(
                (s) =>
                  s.type === 'line'
                    ? { ...s, stroke: activeColor }
                    : { ...s, fill: activeColor },
                'fill'
              )
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-blue-300 bg-white text-xs font-bold text-blue-900 hover:bg-blue-100 cursor-pointer"
          >
            <PaintBucket size={13} />
            <span>Tô màu {activeColorName}</span>
          </button>

          {/* Thứ tự lớp */}
          <button
            type="button"
            title="Đưa lên lớp trên"
            onClick={() => handleMoveLayer('up')}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Layers size={13} />
            <span>Lên trên</span>
          </button>
          <button
            type="button"
            title="Đưa xuống lớp dưới"
            onClick={() => handleMoveLayer('down')}
            className="px-2 py-1 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            Xuống dưới
          </button>

          {allowDuplicate && (
            <button
              type="button"
              onClick={handleDuplicateSelected}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
            >
              <CopyPlus size={13} />
              <span>Nhân bản</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleDeleteSelected}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-300 bg-white text-rose-700 text-xs font-bold hover:bg-rose-50 cursor-pointer ml-auto"
          >
            <Trash2 size={13} />
            <span>Xóa</span>
          </button>
        </div>
      )}

      {/* Vùng trang vẽ tương tác (SVG 640 x 380) */}
      <div className="p-3 sm:p-4 bg-slate-200/80">
        <div className="bg-white rounded-xl border-2 border-slate-300 overflow-hidden shadow-xs">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            onPointerDown={handleCanvasPointerDown}
            onPointerMove={handleCanvasPointerMove}
            onPointerUp={handleCanvasPointerUp}
            className={`w-full h-auto block select-none touch-none ${
              activeTool === 'select'
                ? 'cursor-default'
                : activeTool === 'eraser'
                ? 'cursor-not-allowed'
                : 'cursor-crosshair'
            }`}
            role="img"
            aria-label="Trang vẽ đồ họa mô phỏng"
          >
            {/* Nền tranh */}
            <rect
              x="0"
              y="0"
              width={CANVAS_W}
              height={CANVAS_H}
              fill={canvas.backgroundColor}
            />

            {/* Lưới căn chỉnh nhẹ */}
            {showGrid && (
              <g opacity="0.22" pointerEvents="none">
                {Array.from({ length: 15 }).map((_, i) => (
                  <line
                    key={`vx-${i}`}
                    x1={(i + 1) * 40}
                    y1="0"
                    x2={(i + 1) * 40}
                    y2={CANVAS_H}
                    stroke="#64748b"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                ))}
                {Array.from({ length: 9 }).map((_, i) => (
                  <line
                    key={`hy-${i}`}
                    x1="0"
                    y1={(i + 1) * 40}
                    x2={CANVAS_W}
                    y2={(i + 1) * 40}
                    stroke="#64748b"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                ))}
              </g>
            )}

            {/* Các hình đối tượng */}
            {canvas.shapes.map((shape) => {
              const isSelected = shape.id === selectedShapeId;
              const isDefect = shape.tag === 'defect';
              const commonHandlers = {
                onPointerDown: (e: React.PointerEvent<SVGElement>) =>
                  handleShapePointerDown(e, shape),
              };
              const cls =
                activeTool === 'select'
                  ? 'cursor-move'
                  : activeTool === 'fill' || activeTool === 'eraser'
                  ? 'cursor-pointer'
                  : '';

              return (
                <g key={shape.id} className={cls} {...commonHandlers}>
                  {shape.type === 'rect' && (
                    <rect
                      x={shape.x}
                      y={shape.y}
                      width={shape.w}
                      height={shape.h}
                      rx="4"
                      fill={shape.fill}
                      stroke={isDefect ? '#dc2626' : shape.stroke}
                      strokeWidth={isDefect ? 3 : shape.strokeWidth}
                      strokeDasharray={isDefect ? '6 4' : undefined}
                    />
                  )}
                  {shape.type === 'circle' && (
                    <ellipse
                      cx={shape.x + shape.w / 2}
                      cy={shape.y + shape.h / 2}
                      rx={shape.w / 2}
                      ry={shape.h / 2}
                      fill={shape.fill}
                      stroke={shape.stroke}
                      strokeWidth={shape.strokeWidth}
                    />
                  )}
                  {shape.type === 'triangle' && (
                    <polygon
                      points={buildTrianglePoints(
                        shape.x,
                        shape.y,
                        shape.w,
                        shape.h
                      )}
                      fill={shape.fill}
                      stroke={shape.stroke}
                      strokeWidth={shape.strokeWidth}
                    />
                  )}
                  {shape.type === 'star' && (
                    <polygon
                      points={buildStarPoints(
                        shape.x,
                        shape.y,
                        shape.w,
                        shape.h
                      )}
                      fill={shape.fill}
                      stroke={shape.stroke}
                      strokeWidth={shape.strokeWidth}
                    />
                  )}
                  {shape.type === 'line' && (
                    <line
                      x1={shape.x}
                      y1={shape.y}
                      x2={shape.x + shape.w}
                      y2={shape.y + shape.h}
                      stroke={shape.stroke}
                      strokeWidth={Math.max(4, shape.strokeWidth)}
                      strokeLinecap="round"
                    />
                  )}
                  {shape.type === 'text' && (
                    <text
                      x={shape.x}
                      y={shape.y + (shape.fontSize || 22)}
                      fill={shape.fill}
                      fontSize={shape.fontSize || 22}
                      fontWeight="700"
                      fontFamily="sans-serif"
                    >
                      {shape.text}
                    </text>
                  )}

                  {isDefect && (
                    <text
                      x={shape.x + shape.w / 2}
                      y={shape.y + shape.h / 2 + 4}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="11"
                      fontWeight="700"
                      pointerEvents="none"
                    >
                      Vẽ nhầm (Tẩy)
                    </text>
                  )}

                  {isSelected && shape.type !== 'line' && (
                    <rect
                      x={shape.x - 4}
                      y={shape.y - 4}
                      width={Math.max(30, shape.w) + 8}
                      height={Math.max(24, shape.h) + 8}
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="2"
                      strokeDasharray="5 3"
                      pointerEvents="none"
                    />
                  )}
                </g>
              );
            })}

            {/* Các nét vẽ tự do */}
            {canvas.strokes.map((st) => (
              <polyline
                key={st.id}
                points={st.points.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke={st.color}
                strokeWidth={st.strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                onPointerDown={(e) => handleStrokeClick(e, st.id)}
                className={activeTool === 'eraser' ? 'cursor-pointer' : ''}
              />
            ))}

            {/* Xem trước khi đang kéo chuột vẽ hình */}
            {dragState?.mode === 'draw-shape' && (
              <g opacity="0.65" pointerEvents="none">
                {dragState.tool === 'line' ? (
                  <line
                    x1={dragState.startX}
                    y1={dragState.startY}
                    x2={dragState.currX}
                    y2={dragState.currY}
                    stroke={activeColor}
                    strokeWidth={Math.max(3, strokeWidth)}
                    strokeDasharray="6 4"
                  />
                ) : (
                  <rect
                    x={Math.min(dragState.startX, dragState.currX)}
                    y={Math.min(dragState.startY, dragState.currY)}
                    width={Math.abs(dragState.currX - dragState.startX)}
                    height={Math.abs(dragState.currY - dragState.startY)}
                    fill={activeColor}
                    stroke="#1d4ed8"
                    strokeWidth="2"
                    strokeDasharray="5 3"
                  />
                )}
              </g>
            )}

            {/* Xem trước nét bút đang vẽ */}
            {dragState?.mode === 'draw-pencil' && dragState.points.length > 1 && (
              <polyline
                points={dragState.points.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke={activeColor}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                pointerEvents="none"
              />
            )}
          </svg>
        </div>

        {/* Ghi chú thao tác ngắn gọn phía dưới trang vẽ */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-600">
          <span>
            Mẹo: Nhấp hoặc kéo chuột trên trang vẽ để tạo hình • Dùng công cụ{' '}
            <strong>Chọn / Di chuyển</strong> để kéo vị trí, phóng to/thu nhỏ hoặc
            Nhân bản.
          </span>
          <span className="tabular-nums text-slate-700 font-bold">
            {canvas.shapes.length} hình · {canvas.strokes.length} nét bút
          </span>
        </div>

        {exportMessage && (
          <div className="mt-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-800">
            {exportMessage}
          </div>
        )}
      </div>

      {/* Thanh Lưu sản phẩm */}
      {allowFileSave && (
        <div className="bg-white px-4 py-3 border-t border-slate-300 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[220px]">
            <label
              htmlFor="mini-graphics-filename"
              className="text-xs font-extrabold text-slate-700 shrink-0"
            >
              Tên tệp sản phẩm:
            </label>
            <input
              id="mini-graphics-filename"
              type="text"
              value={canvas.fileName}
              onChange={(e) =>
                onChangeCanvas((prev) => ({
                  ...prev,
                  fileName: e.target.value,
                  saved: false,
                }))
              }
              placeholder="vd: Thiep_20_11.png"
              className="flex-1 min-w-[180px] max-w-xs px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            {canvas.saved && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 size={14} />
                <span>Đã lưu sản phẩm</span>
              </span>
            )}
            <button
              type="button"
              onClick={() =>
                onChangeCanvas((prev) => ({
                  ...prev,
                  saved: true,
                }))
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <Save size={14} />
              <span>Lưu sản phẩm</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
