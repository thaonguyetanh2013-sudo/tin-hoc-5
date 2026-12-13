import React, { useEffect, useState } from 'react';
import {
  ExternalLink,
  PlayCircle,
  QrCode,
  Video,
} from 'lucide-react';
import { LessonPpctMeta } from '../types/curriculum';
import {
  generateQrPngDataUrl,
  getEmbeddableVideoInfo,
  normalizeSafeExternalUrl,
} from '../utils/qrHelper';

interface LessonVideoQrCardProps {
  lessonLabel: string;
  meta: LessonPpctMeta;
  compact?: boolean;
}

export const LessonVideoQrCard: React.FC<LessonVideoQrCardProps> = ({
  lessonLabel,
  meta,
  compact = false,
}) => {
  const videoInfo = getEmbeddableVideoInfo(meta.selfStudyVideoUrl);
  const safeQrTarget =
    normalizeSafeExternalUrl(meta.qrTargetUrl) || videoInfo?.safeUrl || null;
  const uploadedQrImage =
    meta.qrImageDataUrl && meta.qrImageDataUrl.startsWith('data:image/')
      ? meta.qrImageDataUrl
      : '';

  const [generatedQrDataUrl, setGeneratedQrDataUrl] = useState<string>('');
  const [showInlineVideo, setShowInlineVideo] = useState(false);

  useEffect(() => {
    let active = true;
    if (!uploadedQrImage && safeQrTarget) {
      generateQrPngDataUrl(safeQrTarget)
        .then((url) => {
          if (active) setGeneratedQrDataUrl(url);
        })
        .catch(() => {
          if (active) setGeneratedQrDataUrl('');
        });
    } else {
      setGeneratedQrDataUrl('');
    }
    return () => {
      active = false;
    };
  }, [uploadedQrImage, safeQrTarget]);

  const effectiveQrImage = uploadedQrImage || generatedQrDataUrl;
  const hasAnyMedia = Boolean(videoInfo || safeQrTarget || uploadedQrImage);

  return (
    <section
      aria-label="Video hướng dẫn tự học và mã QR"
      className={`bg-slate-50 border border-slate-200 rounded-2xl ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      } space-y-4`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
            <Video size={18} />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Video hướng dẫn tự học & Mã QR
            </h3>
            <p className="text-xs text-slate-600">
              Học liệu hỗ trợ tự học do giáo viên gắn riêng cho {lessonLabel}
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold text-slate-600">
          {hasAnyMedia ? 'Đã gắn học liệu tự học' : 'Chưa gắn liên kết'}
        </span>
      </div>

      {!hasAnyMedia ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-white border border-dashed border-slate-300 rounded-xl p-4">
          <div className="md:col-span-8 space-y-1.5">
            <div className="text-sm font-bold text-slate-800">
              Vị trí dành cho đường dẫn Video hướng dẫn tự học
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Giáo viên chưa gắn đường dẫn video cho bài học này. Hệ thống không tự tạo đường dẫn giả. Khi cô Đinh Thị Nguyệt nhập liên kết video trong mục{' '}
              <strong>Giáo viên → Đối chiếu PPCT</strong>, nút mở video và mã QR sẽ hiển thị tự động tại đây.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
            <QrCode size={42} className="text-slate-400" />
            <span className="text-xs font-semibold text-slate-500 mt-2">
              Khung mã QR chờ gắn liên kết
            </span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <div className="md:col-span-8 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3">
            <div className="space-y-2">
              <div className="text-xs font-bold text-blue-700">
                Đường dẫn video hướng dẫn tự học
              </div>
              {videoInfo ? (
                <>
                  <div className="text-base font-extrabold text-slate-900">
                    {meta.selfStudyVideoTitle?.trim() ||
                      `Video hướng dẫn ${lessonLabel}`}
                  </div>
                  <div className="text-xs font-mono text-slate-600 break-all bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
                    {videoInfo.safeUrl}
                  </div>
                </>
              ) : (
                <p className="text-xs sm:text-sm text-slate-600">
                  Bài học hiện có mã QR học liệu đính kèm bên cạnh để em quét trên điện thoại hoặc máy tính bảng.
                </p>
              )}
            </div>

            {videoInfo && (
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {videoInfo.embedUrl && (
                  <button
                    type="button"
                    onClick={() => setShowInlineVideo((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-bold hover:bg-blue-700 cursor-pointer whitespace-nowrap shrink-0 min-h-[42px]"
                  >
                    <PlayCircle size={16} />
                    <span>
                      {showInlineVideo ? 'Ẩn trình phát video' : 'Xem video ngay'}
                    </span>
                  </button>
                )}
                <a
                  href={videoInfo.safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs sm:text-sm font-bold hover:bg-slate-50 whitespace-nowrap shrink-0 min-h-[42px]"
                >
                  <ExternalLink size={15} />
                  <span>Mở liên kết video ({videoInfo.providerLabel})</span>
                </a>
              </div>
            )}

            {showInlineVideo && videoInfo?.embedUrl && (
              <div className="pt-2">
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                  <iframe
                    src={videoInfo.embedUrl}
                    title={
                      meta.selfStudyVideoTitle?.trim() ||
                      `Video tự học ${lessonLabel}`
                    }
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>

          <div className="md:col-span-4 bg-white border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2">
            {effectiveQrImage ? (
              <>
                <img
                  src={effectiveQrImage}
                  alt={`Mã QR tự học ${lessonLabel}`}
                  referrerPolicy="no-referrer"
                  className="w-32 h-32 object-contain border border-slate-200 rounded-lg p-1 bg-white"
                />
                <div className="text-xs font-bold text-slate-800">
                  {meta.qrCaption?.trim() || 'Quét mã QR để xem hướng dẫn tự học'}
                </div>
                {safeQrTarget && (
                  <div className="text-[11px] font-mono text-slate-500 break-all line-clamp-2">
                    {safeQrTarget}
                  </div>
                )}
              </>
            ) : (
              <>
                <QrCode size={40} className="text-slate-400" />
                <div className="text-xs text-slate-600">
                  Chưa có mã QR cho liên kết này.
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
