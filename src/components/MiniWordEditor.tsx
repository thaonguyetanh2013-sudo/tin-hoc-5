import React, { useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Image as ImageIcon,
  Italic,
  List,
  Palette,
  Save,
  Trash2,
  Type,
  Underline,
} from 'lucide-react';
import {
  DOC_COLOR_OPTIONS,
  DOC_FONT_OPTIONS,
  DOC_FONT_SIZES,
  DOC_IMAGE_SIZE_OPTIONS,
  DOC_WRAP_OPTIONS,
  DocAlign,
  DocColorHex,
  DocDocumentState,
  DocFontFamily,
  DocImageSize,
  DocImageWrap,
  DocTargetBlock,
  DocTextStyle,
} from '../data/lesson6';
import { Lesson7ImageTheme } from '../data/lesson7';

// =====================================================================
// HỖ TRỢ CLASS TAILWIND CHO TRÌNH SOẠN THẢO MÔ PHỎNG (KHÔNG INLINE STYLE)
// =====================================================================
export function getFontClass(font: DocFontFamily): string {
  if (font === 'Times New Roman') return 'font-serif';
  if (font === 'Tahoma') return 'font-sans tracking-wide';
  return 'font-sans';
}

export function getFontSizeClass(size: number): string {
  switch (size) {
    case 12:
      return 'text-xs';
    case 14:
      return 'text-sm';
    case 16:
      return 'text-base';
    case 20:
      return 'text-xl';
    case 24:
      return 'text-2xl';
    default:
      return 'text-sm';
  }
}

export function getColorTextClass(hex: DocColorHex): string {
  switch (hex) {
    case '#1d4ed8':
      return 'text-blue-700';
    case '#be123c':
      return 'text-rose-700';
    case '#15803d':
      return 'text-emerald-700';
    case '#0f172a':
    default:
      return 'text-slate-900';
  }
}

export function getColorSwatchClass(hex: DocColorHex): string {
  switch (hex) {
    case '#1d4ed8':
      return 'bg-blue-700';
    case '#be123c':
      return 'bg-rose-700';
    case '#15803d':
      return 'bg-emerald-700';
    case '#0f172a':
    default:
      return 'bg-slate-900';
  }
}

export function getAlignClass(align: DocAlign): string {
  if (align === 'center') return 'text-center';
  if (align === 'right') return 'text-right';
  return 'text-left';
}

export function buildTextStyleClasses(st: DocTextStyle): string {
  return [
    getFontClass(st.fontFamily),
    getFontSizeClass(st.fontSize),
    getColorTextClass(st.color),
    getAlignClass(st.align),
    st.bold ? 'font-bold' : 'font-normal',
    st.italic ? 'italic' : 'not-italic',
    st.underline ? 'underline underline-offset-4' : 'no-underline',
  ].join(' ');
}

function getImageSizeClass(size: DocImageSize): string {
  if (size === 'small') return 'w-28';
  if (size === 'large') return 'w-60 max-w-full';
  return 'w-40';
}

function getImageWrapClass(wrap: DocImageWrap): string {
  switch (wrap) {
    case 'square-left':
      return 'float-left mr-4 mb-2';
    case 'square-right':
      return 'float-right ml-4 mb-2';
    case 'top-bottom':
      return 'block mx-auto my-3';
    case 'inline':
    default:
      return 'inline-block align-bottom mr-2 my-1';
  }
}

// Hình minh họa SVG gọn đẹp dùng chung cho Bài 6 và Bài 7 (không cần tải mạng)
export const DocIllustrationFigure: React.FC<{
  theme: Lesson7ImageTheme;
  label: string;
  size: DocImageSize;
  wrap: DocImageWrap;
  selected: boolean;
  onSelect: () => void;
}> = ({ theme, label, size, wrap, selected, onSelect }) => {
  const palette =
    theme === 'phoenix' || theme === 'card'
      ? {
          bg: 'bg-rose-50',
          border: 'border-rose-300',
          caption: 'text-rose-900',
        }
      : theme === 'green'
      ? {
          bg: 'bg-emerald-50',
          border: 'border-emerald-300',
          caption: 'text-emerald-900',
        }
      : theme === 'traffic'
      ? {
          bg: 'bg-amber-50',
          border: 'border-amber-300',
          caption: 'text-amber-900',
        }
      : {
          bg: 'bg-blue-50',
          border: 'border-blue-300',
          caption: 'text-blue-900',
        };

  return (
    <figure
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      className={`${getImageWrapClass(wrap)} ${getImageSizeClass(
        size
      )} rounded-xl border-2 p-2 cursor-pointer transition-all select-none ${
        palette.bg
      } ${
        selected
          ? 'border-blue-600 ring-2 ring-blue-300'
          : `${palette.border} hover:border-blue-400`
      }`}
    >
      <svg
        viewBox="0 0 160 100"
        className="w-full h-auto rounded-lg bg-white/80"
        role="img"
        aria-label={label}
      >
        {theme === 'phoenix' && (
          <>
            <rect width="160" height="100" fill="#e0f2fe" />
            <rect y="74" width="160" height="26" fill="#bbf7d0" />
            <circle cx="132" cy="22" r="11" fill="#facc15" />
            <rect x="74" y="48" width="12" height="34" rx="3" fill="#78350f" />
            <circle cx="80" cy="36" r="24" fill="#e11d48" />
            <circle cx="58" cy="44" r="16" fill="#f43f5e" />
            <circle cx="102" cy="44" r="16" fill="#fb7185" />
            <circle cx="80" cy="24" r="13" fill="#be123c" />
          </>
        )}
        {theme === 'green' && (
          <>
            <rect width="160" height="100" fill="#ecfdf5" />
            <rect y="76" width="160" height="24" fill="#86efac" />
            <circle cx="28" cy="22" r="10" fill="#fde047" />
            <rect x="46" y="54" width="8" height="26" rx="2" fill="#854d0e" />
            <circle cx="50" cy="42" r="18" fill="#16a34a" />
            <rect x="104" y="50" width="10" height="30" rx="2" fill="#78350f" />
            <circle cx="109" cy="36" r="22" fill="#15803d" />
            <circle cx="95" cy="42" r="14" fill="#22c55e" />
          </>
        )}
        {theme === 'books' && (
          <>
            <rect width="160" height="100" fill="#eff6ff" />
            <rect x="24" y="58" width="112" height="18" rx="4" fill="#2563eb" />
            <rect x="34" y="40" width="92" height="16" rx="4" fill="#f59e0b" />
            <rect x="46" y="22" width="68" height="16" rx="4" fill="#10b981" />
            <rect x="30" y="64" width="44" height="4" rx="2" fill="#bfdbfe" />
            <rect x="42" y="46" width="38" height="4" rx="2" fill="#fef3c7" />
            <rect x="54" y="28" width="32" height="4" rx="2" fill="#d1fae5" />
          </>
        )}
        {theme === 'card' && (
          <>
            <rect width="160" height="100" fill="#fff1f2" />
            <rect
              x="22"
              y="18"
              width="116"
              height="66"
              rx="8"
              fill="#ffffff"
              stroke="#fb7185"
              strokeWidth="3"
            />
            <polyline
              points="24,22 80,58 136,22"
              fill="none"
              stroke="#e11d48"
              strokeWidth="3"
            />
            <polygon
              points="80,28 84,38 95,38 86,44 89,54 80,48 71,54 74,44 65,38 76,38"
              fill="#facc15"
            />
            <circle cx="38" cy="70" r="5" fill="#fda4af" />
            <circle cx="122" cy="70" r="5" fill="#93c5fd" />
          </>
        )}
        {theme === 'traffic' && (
          <>
            <rect width="160" height="100" fill="#fefce8" />
            <rect y="70" width="160" height="30" fill="#64748b" />
            <rect x="16" y="82" width="24" height="5" fill="#ffffff" />
            <rect x="64" y="82" width="24" height="5" fill="#ffffff" />
            <rect x="114" y="82" width="24" height="5" fill="#ffffff" />
            <rect x="74" y="50" width="12" height="24" fill="#334155" />
            <rect x="64" y="10" width="32" height="46" rx="6" fill="#1e293b" />
            <circle cx="80" cy="21" r="5.5" fill="#ef4444" />
            <circle cx="80" cy="33" r="5.5" fill="#facc15" />
            <circle cx="80" cy="45" r="5.5" fill="#22c55e" />
            <polygon
              points="26,56 42,26 58,56"
              fill="#fef08a"
              stroke="#dc2626"
              strokeWidth="3"
            />
            <rect x="40" y="37" width="4" height="10" fill="#0f172a" />
            <circle cx="42" cy="51" r="2" fill="#0f172a" />
          </>
        )}
        {theme === 'lab' && (
          <>
            <rect width="160" height="100" fill="#eff6ff" />
            <rect x="16" y="72" width="128" height="14" rx="3" fill="#cbd5e1" />
            <rect
              x="44"
              y="18"
              width="72"
              height="44"
              rx="5"
              fill="#1e3a8a"
              stroke="#3b82f6"
              strokeWidth="3"
            />
            <rect x="50" y="24" width="60" height="32" rx="2" fill="#93c5fd" />
            <rect x="72" y="62" width="16" height="10" fill="#64748b" />
            <rect x="56" y="75" width="48" height="5" rx="2" fill="#475569" />
            <circle cx="118" cy="77" r="4" fill="#2563eb" />
          </>
        )}
      </svg>
      <figcaption
        className={`text-[10px] font-bold text-center mt-1 leading-tight ${palette.caption}`}
      >
        {label}
      </figcaption>
    </figure>
  );
};

// =====================================================================
// TRÌNH SOẠN THẢO VĂN BẢN MÔ PHỎNG DÙNG CHUNG (BÀI 6 & BÀI 7)
// =====================================================================
export interface MiniWordPasteSnippet {
  id: string;
  label: string;
  text: string;
}

export interface MiniWordImageGalleryItem {
  id: Lesson7ImageTheme;
  label: string;
  shortName: string;
}

export interface MiniWordEditorProps {
  doc: DocDocumentState;
  content: {
    docTitle: string;
    docParagraphs: string[];
    docFooter: string;
    imageLabel: string;
    imageTheme: Lesson7ImageTheme;
  };
  windowTitle?: string;
  allowImageTools?: boolean;
  onChangeDoc: (updater: (prev: DocDocumentState) => DocDocumentState) => void;
  // Các tính năng mở rộng cho Bài 7 (Thực hành tạo sản phẩm văn bản)
  editableText?: {
    title: string;
    body: string;
    footer: string;
    onChangeTitle: (value: string) => void;
    onChangeBody: (value: string) => void;
    onChangeFooter: (value: string) => void;
  };
  bulletList?: {
    enabled: boolean;
    onToggle: () => void;
  };
  imageGallery?: {
    items: MiniWordImageGalleryItem[];
    selectedTheme: Lesson7ImageTheme;
    onSelectTheme: (theme: Lesson7ImageTheme, label: string) => void;
  };
  pasteSnippets?: {
    items: MiniWordPasteSnippet[];
    pastedIds: string[];
    onPasteSnippet: (snippet: MiniWordPasteSnippet) => void;
  };
  fileSave?: {
    fileName: string;
    saved: boolean;
    onChangeFileName: (name: string) => void;
    onSave: () => void;
  };
}

export const MiniWordEditor: React.FC<MiniWordEditorProps> = ({
  doc,
  content,
  windowTitle = 'Trình soạn thảo văn bản mô phỏng — Bài 6',
  allowImageTools = true,
  onChangeDoc,
  editableText,
  bulletList,
  imageGallery,
  pasteSnippets,
  fileSave,
}) => {
  const [selectedBlock, setSelectedBlock] = useState<DocTargetBlock>('title');
  const [copiedSnippet, setCopiedSnippet] =
    useState<MiniWordPasteSnippet | null>(null);

  const activeTextStyle: DocTextStyle =
    selectedBlock === 'body'
      ? doc.bodyStyle
      : selectedBlock === 'footer'
      ? doc.footerStyle
      : doc.titleStyle;

  const isTextSelected = selectedBlock !== 'image';

  function updateSelectedTextStyle(patch: Partial<DocTextStyle>) {
    const target: 'title' | 'body' | 'footer' =
      selectedBlock === 'image' ? 'title' : selectedBlock;
    onChangeDoc((prev) => {
      if (target === 'title') {
        return { ...prev, titleStyle: { ...prev.titleStyle, ...patch } };
      }
      if (target === 'body') {
        return { ...prev, bodyStyle: { ...prev.bodyStyle, ...patch } };
      }
      return { ...prev, footerStyle: { ...prev.footerStyle, ...patch } };
    });
  }

  const displayParagraphs = editableText
    ? editableText.body
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
    : content.docParagraphs;

  const activeTheme = imageGallery
    ? imageGallery.selectedTheme
    : content.imageTheme;

  const renderParagraphLine = (line: string, idx: number) => {
    if (bulletList?.enabled) {
      return (
        <div key={idx} className="flex items-start gap-2">
          <span className="font-extrabold text-blue-700 select-none">•</span>
          <span>{line}</span>
        </div>
      );
    }
    return (
      <p key={idx} className={idx > 0 ? 'mt-2' : ''}>
        {line}
      </p>
    );
  };

  return (
    <div className="rounded-2xl border-2 border-slate-300 bg-slate-100 overflow-hidden shadow-xs">
      {/* Thanh tiêu đề cửa sổ phần mềm soạn thảo */}
      <div className="bg-blue-700 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
          <Type size={16} className="text-amber-300" />
          <span>{windowTitle}</span>
        </div>
        <div className="text-[11px] font-semibold text-blue-100">
          Đang chọn:{' '}
          <strong className="text-amber-300">
            {selectedBlock === 'title'
              ? 'Vùng Tiêu đề'
              : selectedBlock === 'body'
              ? 'Đoạn nội dung'
              : selectedBlock === 'footer'
              ? 'Chú thích / Tác giả'
              : 'Hình ảnh minh họa'}
          </strong>
        </div>
      </div>

      {/* Thanh chọn nhanh đối tượng trên trang */}
      <div className="bg-slate-200/80 px-3 py-2 border-b border-slate-300 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold text-slate-600 mr-1">
          Chọn vùng cần sửa:
        </span>
        {(
          [
            { id: 'title', label: '1. Tiêu đề' },
            { id: 'body', label: '2. Đoạn nội dung' },
            { id: 'footer', label: '3. Tác giả / Chú thích' },
          ] as const
        ).map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setSelectedBlock(b.id)}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              selectedBlock === b.id
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-blue-50'
            }`}
          >
            {b.label}
          </button>
        ))}
        {allowImageTools && doc.imageInserted && (
          <button
            type="button"
            onClick={() => setSelectedBlock('image')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              selectedBlock === 'image'
                ? 'bg-emerald-600 text-white'
                : 'bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-50'
            }`}
          >
            4. Hình ảnh
          </button>
        )}
      </div>

      {/* Ribbon 1: Định dạng kí tự, Căn lề & Gạch đầu dòng */}
      <div className="bg-white px-3 py-2.5 border-b border-slate-200 flex flex-wrap items-center gap-2">
        <select
          aria-label="Chọn phông chữ"
          disabled={!isTextSelected}
          value={activeTextStyle.fontFamily}
          onChange={(e) =>
            updateSelectedTextStyle({
              fontFamily: e.target.value as DocFontFamily,
            })
          }
          className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800 disabled:opacity-45 cursor-pointer"
        >
          {DOC_FONT_OPTIONS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>

        <select
          aria-label="Chọn cỡ chữ"
          disabled={!isTextSelected}
          value={activeTextStyle.fontSize}
          onChange={(e) =>
            updateSelectedTextStyle({ fontSize: Number(e.target.value) })
          }
          className="px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800 tabular-nums disabled:opacity-45 cursor-pointer"
        >
          {DOC_FONT_SIZES.map((sz) => (
            <option key={sz} value={sz}>
              Cỡ {sz}
            </option>
          ))}
        </select>

        <div className="w-px h-6 bg-slate-200" />

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={!isTextSelected}
            onClick={() =>
              updateSelectedTextStyle({ bold: !activeTextStyle.bold })
            }
            title="In đậm (B)"
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 ${
              activeTextStyle.bold && isTextSelected
                ? 'bg-blue-600 border-blue-700 text-white'
                : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-blue-50'
            }`}
          >
            <Bold size={15} />
          </button>
          <button
            type="button"
            disabled={!isTextSelected}
            onClick={() =>
              updateSelectedTextStyle({ italic: !activeTextStyle.italic })
            }
            title="In nghiêng (I)"
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 ${
              activeTextStyle.italic && isTextSelected
                ? 'bg-blue-600 border-blue-700 text-white'
                : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-blue-50'
            }`}
          >
            <Italic size={15} />
          </button>
          <button
            type="button"
            disabled={!isTextSelected}
            onClick={() =>
              updateSelectedTextStyle({ underline: !activeTextStyle.underline })
            }
            title="Gạch chân (U)"
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 ${
              activeTextStyle.underline && isTextSelected
                ? 'bg-blue-600 border-blue-700 text-white'
                : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-blue-50'
            }`}
          >
            <Underline size={15} />
          </button>
        </div>

        <div className="w-px h-6 bg-slate-200" />

        <div className="flex items-center gap-1.5">
          <Palette size={14} className="text-slate-500" />
          {DOC_COLOR_OPTIONS.map((c) => {
            const active = activeTextStyle.color === c.hex && isTextSelected;
            return (
              <button
                key={c.hex}
                type="button"
                disabled={!isTextSelected}
                onClick={() => updateSelectedTextStyle({ color: c.hex })}
                title={`Màu chữ: ${c.label}`}
                aria-label={`Màu chữ ${c.label}`}
                className={`w-6 h-6 rounded-full ${getColorSwatchClass(
                  c.hex
                )} transition-transform cursor-pointer disabled:opacity-40 ${
                  active
                    ? 'ring-2 ring-offset-2 ring-amber-400 scale-110'
                    : 'hover:scale-105'
                }`}
              />
            );
          })}
        </div>

        <div className="w-px h-6 bg-slate-200" />

        <div className="flex items-center gap-1">
          {(
            [
              { id: 'left' as const, label: 'Căn trái', icon: AlignLeft },
              { id: 'center' as const, label: 'Căn giữa', icon: AlignCenter },
              { id: 'right' as const, label: 'Căn phải', icon: AlignRight },
            ] as const
          ).map((al) => {
            const Icon = al.icon;
            const active = activeTextStyle.align === al.id && isTextSelected;
            return (
              <button
                key={al.id}
                type="button"
                disabled={!isTextSelected}
                onClick={() => updateSelectedTextStyle({ align: al.id })}
                title={al.label}
                aria-label={al.label}
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 ${
                  active
                    ? 'bg-blue-600 border-blue-700 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-blue-50'
                }`}
              >
                <Icon size={15} />
              </button>
            );
          })}
        </div>

        {bulletList && (
          <>
            <div className="w-px h-6 bg-slate-200" />
            <button
              type="button"
              onClick={bulletList.onToggle}
              title="Bật/tắt danh sách gạch đầu dòng (Bullets)"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                bulletList.enabled
                  ? 'bg-blue-600 border-blue-700 text-white'
                  : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-blue-50'
              }`}
            >
              <List size={14} />
              <span>Gạch đầu dòng</span>
            </button>
          </>
        )}
      </div>

      {/* Ribbon 2: Chèn, Chọn chủ đề & Bố trí hình ảnh */}
      {allowImageTools && (
        <div className="bg-emerald-50/70 px-3 py-2.5 border-b border-emerald-200 flex flex-wrap items-center gap-2.5">
          {imageGallery && (
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-emerald-900">
                Kho ảnh:
              </span>
              <select
                aria-label="Chọn hình ảnh theo chủ đề"
                value={imageGallery.selectedTheme}
                onChange={(e) => {
                  const chosen = imageGallery.items.find(
                    (it) => it.id === e.target.value
                  );
                  if (chosen) {
                    imageGallery.onSelectTheme(chosen.id, chosen.label);
                  }
                }}
                className="px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs font-bold text-slate-800 cursor-pointer"
              >
                {imageGallery.items.map((it) => (
                  <option key={it.id} value={it.id}>
                    {it.shortName}
                  </option>
                ))}
              </select>
            </div>
          )}

          {!doc.imageInserted ? (
            <button
              type="button"
              onClick={() => {
                onChangeDoc((prev) => ({ ...prev, imageInserted: true }));
                setSelectedBlock('image');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 cursor-pointer"
            >
              <ImageIcon size={14} />
              <span>Chèn ảnh minh họa</span>
            </button>
          ) : (
            <>
              <span className="text-xs font-bold text-emerald-900 inline-flex items-center gap-1">
                <ImageIcon size={14} />
                <span>Wrap Text:</span>
              </span>
              <select
                aria-label="Chọn kiểu bố trí hình ảnh Wrap Text"
                value={doc.imageWrap}
                onChange={(e) =>
                  onChangeDoc((prev) => ({
                    ...prev,
                    imageWrap: e.target.value as DocImageWrap,
                  }))
                }
                className="px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs font-bold text-slate-800 cursor-pointer"
              >
                {DOC_WRAP_OPTIONS.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.label}
                  </option>
                ))}
              </select>

              <span className="text-xs font-bold text-emerald-900">
                Cỡ ảnh:
              </span>
              <div className="flex items-center gap-1">
                {DOC_IMAGE_SIZE_OPTIONS.map((sz) => (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() =>
                      onChangeDoc((prev) => ({ ...prev, imageSize: sz.id }))
                    }
                    className={`px-2.5 py-1 rounded-lg border text-xs font-bold cursor-pointer ${
                      doc.imageSize === sz.id
                        ? 'bg-emerald-600 border-emerald-700 text-white'
                        : 'bg-white border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  onChangeDoc((prev) => ({ ...prev, imageInserted: false }));
                  setSelectedBlock('title');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-300 bg-white text-rose-700 text-xs font-bold hover:bg-rose-50 cursor-pointer ml-auto"
              >
                <Trash2 size={13} />
                <span>Xóa ảnh</span>
              </button>
            </>
          )}
        </div>
      )}

      {/* Ribbon 3 (Bài 7): Bảng tư liệu Sao chép (Copy) – Dán (Paste) */}
      {pasteSnippets && pasteSnippets.items.length > 0 && (
        <div className="bg-amber-50/80 px-3 py-2.5 border-b border-amber-200 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-amber-950 inline-flex items-center gap-1.5">
              <Copy size={13} />
              <span>Bảng tư liệu Sao chép (Ctrl+C) → Dán (Ctrl+V):</span>
            </span>
            {copiedSnippet && (
              <button
                type="button"
                onClick={() => {
                  pasteSnippets.onPasteSnippet(copiedSnippet);
                  setCopiedSnippet(null);
                  setSelectedBlock('body');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-extrabold hover:bg-blue-700 cursor-pointer"
              >
                <ClipboardCheck size={14} />
                <span>Dán vào cuối đoạn nội dung (Ctrl+V)</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {pasteSnippets.items.map((sn) => {
              const alreadyPasted = pasteSnippets.pastedIds.includes(sn.id);
              const isCopied = copiedSnippet?.id === sn.id;
              return (
                <div
                  key={sn.id}
                  className={`p-2.5 rounded-xl border text-xs flex flex-col justify-between gap-2 ${
                    alreadyPasted
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : isCopied
                      ? 'bg-blue-50 border-blue-400 text-blue-950'
                      : 'bg-white border-amber-200 text-slate-800'
                  }`}
                >
                  <div>
                    <div className="font-extrabold">{sn.label}</div>
                    <p className="text-[11px] text-slate-600 mt-0.5 italic">
                      {sn.text}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCopiedSnippet(sn)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-slate-800 font-bold hover:bg-slate-50 cursor-pointer"
                    >
                      <Copy size={12} />
                      <span>{isCopied ? 'Đã sao chép!' : '1. Sao chép'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={alreadyPasted}
                      onClick={() => {
                        pasteSnippets.onPasteSnippet(sn);
                        setCopiedSnippet(null);
                        setSelectedBlock('body');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-900 font-extrabold hover:bg-amber-300 disabled:opacity-50 cursor-pointer"
                    >
                      <ClipboardCheck size={12} />
                      <span>
                        {alreadyPasted ? 'Đã dán vào bài' : '2. Dán ngay'}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Khung gõ / sửa nội dung trực tiếp cho Bài 7 */}
      {editableText && (
        <div className="bg-blue-50/50 px-3.5 py-3 border-b border-blue-200 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-blue-950">
              Ô soạn thảo & chỉnh sửa chữ (
              {selectedBlock === 'body'
                ? 'Đang sửa Đoạn nội dung — mỗi dòng Enter là 1 ý'
                : selectedBlock === 'footer'
                ? 'Đang sửa Chú thích / Người gửi'
                : 'Đang sửa Tiêu đề văn bản'}
              ):
            </span>
          </div>
          {selectedBlock === 'body' ? (
            <textarea
              rows={4}
              value={editableText.body}
              onChange={(e) => editableText.onChangeBody(e.target.value)}
              placeholder="Gõ hoặc chỉnh sửa nội dung văn bản tại đây..."
              className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ) : selectedBlock === 'footer' ? (
            <input
              type="text"
              value={editableText.footer}
              onChange={(e) => editableText.onChangeFooter(e.target.value)}
              placeholder="Gõ dòng chú thích hoặc tên lớp/người gửi..."
              className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <input
              type="text"
              value={editableText.title}
              onChange={(e) => editableText.onChangeTitle(e.target.value)}
              placeholder="Gõ tiêu đề văn bản tại đây..."
              className="w-full px-3 py-2 rounded-xl border border-blue-300 bg-white text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}
        </div>
      )}

      {/* Trang giấy A4 mô phỏng */}
      <div className="p-4 sm:p-6 bg-slate-200/70">
        <div className="bg-white border border-slate-300 rounded-xl shadow-xs p-5 sm:p-7 space-y-4 min-h-[280px]">
          {/* Vùng 1: Tiêu đề */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setSelectedBlock('title')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setSelectedBlock('title');
            }}
            className={`p-2 rounded-lg border-2 transition-colors cursor-pointer ${
              selectedBlock === 'title'
                ? 'border-blue-500 bg-blue-50/30'
                : 'border-transparent hover:border-slate-200'
            }`}
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-1">
              Vùng Tiêu đề (Nhấp để chọn)
            </div>
            <div
              className={`leading-snug ${buildTextStyleClasses(
                doc.titleStyle
              )}`}
            >
              {editableText ? editableText.title : content.docTitle}
            </div>
          </div>

          {/* Vùng 2: Đoạn nội dung + Hình ảnh */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setSelectedBlock('body')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setSelectedBlock('body');
            }}
            className={`p-2.5 rounded-lg border-2 transition-colors cursor-pointer overflow-hidden ${
              selectedBlock === 'body'
                ? 'border-blue-500 bg-blue-50/30'
                : 'border-transparent hover:border-slate-200'
            }`}
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-1.5">
              Đoạn nội dung (Nhấp để chọn)
            </div>

            <div
              className={`leading-relaxed space-y-2 ${buildTextStyleClasses(
                doc.bodyStyle
              )}`}
            >
              {doc.imageInserted && doc.imageWrap === 'top-bottom' ? (
                <>
                  {displayParagraphs[0] &&
                    renderParagraphLine(displayParagraphs[0], 0)}
                  <DocIllustrationFigure
                    theme={activeTheme}
                    label={content.imageLabel}
                    size={doc.imageSize}
                    wrap={doc.imageWrap}
                    selected={selectedBlock === 'image'}
                    onSelect={() => setSelectedBlock('image')}
                  />
                  {displayParagraphs
                    .slice(1)
                    .map((p, idx) => renderParagraphLine(p, idx + 1))}
                </>
              ) : doc.imageInserted && doc.imageWrap === 'inline' ? (
                <>
                  <div>
                    <DocIllustrationFigure
                      theme={activeTheme}
                      label={content.imageLabel}
                      size={doc.imageSize}
                      wrap={doc.imageWrap}
                      selected={selectedBlock === 'image'}
                      onSelect={() => setSelectedBlock('image')}
                    />
                    <span>{displayParagraphs[0] || ''}</span>
                  </div>
                  {displayParagraphs
                    .slice(1)
                    .map((p, idx) => renderParagraphLine(p, idx + 1))}
                </>
              ) : (
                <div className="flow-root">
                  {doc.imageInserted && (
                    <DocIllustrationFigure
                      theme={activeTheme}
                      label={content.imageLabel}
                      size={doc.imageSize}
                      wrap={doc.imageWrap}
                      selected={selectedBlock === 'image'}
                      onSelect={() => setSelectedBlock('image')}
                    />
                  )}
                  {displayParagraphs.map((p, idx) =>
                    renderParagraphLine(p, idx)
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Vùng 3: Tác giả / Chú thích */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setSelectedBlock('footer')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ')
                setSelectedBlock('footer');
            }}
            className={`p-2 rounded-lg border-2 transition-colors cursor-pointer ${
              selectedBlock === 'footer'
                ? 'border-blue-500 bg-blue-50/30'
                : 'border-transparent hover:border-slate-200'
            }`}
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-1">
              Tác giả / Chú thích cuối trang (Nhấp để chọn)
            </div>
            <div className={buildTextStyleClasses(doc.footerStyle)}>
              {editableText ? editableText.footer : content.docFooter}
            </div>
          </div>
        </div>
      </div>

      {/* Thanh Lưu tệp (Bài 7) */}
      {fileSave && (
        <div className="bg-white px-4 py-3 border-t border-slate-300 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[220px]">
            <label
              htmlFor="mini-word-filename"
              className="text-xs font-extrabold text-slate-700 shrink-0"
            >
              Tên tệp lưu:
            </label>
            <input
              id="mini-word-filename"
              type="text"
              value={fileSave.fileName}
              onChange={(e) => fileSave.onChangeFileName(e.target.value)}
              placeholder="vd: Thiep_moi_lop_5.docx"
              className="flex-1 min-w-[180px] max-w-xs px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            {fileSave.saved && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 size={14} />
                <span>Đã lưu tệp</span>
              </span>
            )}
            <button
              type="button"
              onClick={fileSave.onSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <Save size={14} />
              <span>Lưu tệp (Ctrl+S)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
