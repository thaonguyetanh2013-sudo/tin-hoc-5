import QRCode from 'qrcode';

export function normalizeSafeExternalUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getEmbeddableVideoInfo(rawUrl?: string): {
  safeUrl: string;
  embedUrl: string | null;
  providerLabel: string;
} | null {
  const safeUrl = normalizeSafeExternalUrl(rawUrl);
  if (!safeUrl) return null;
  try {
    const parsed = new URL(safeUrl);
    const host = parsed.hostname.toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\/+/, '').split('/')[0];
      if (id) {
        return {
          safeUrl,
          embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(id)}`,
          providerLabel: 'YouTube',
        };
      }
    }

    if (host === 'youtube.com' || host === 'www.youtube.com' || host === 'm.youtube.com') {
      const v = parsed.searchParams.get('v');
      if (v) {
        return {
          safeUrl,
          embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(v)}`,
          providerLabel: 'YouTube',
        };
      }
      const embedMatch = parsed.pathname.match(/^\/embed\/([^/?#]+)/);
      if (embedMatch?.[1]) {
        return {
          safeUrl,
          embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(embedMatch[1])}`,
          providerLabel: 'YouTube',
        };
      }
    }

    return {
      safeUrl,
      embedUrl: null,
      providerLabel: host,
    };
  } catch {
    return null;
  }
}

export async function generateQrSvgMarkup(content: string): Promise<string> {
  const trimmed = content.trim();
  if (!trimmed) return '';
  return QRCode.toString(trimmed, {
    type: 'svg',
    errorCorrectionLevel: 'M',
    margin: 2,
    width: 200,
    color: {
      dark: '#0f172a',
      light: '#ffffff',
    },
  });
}

export async function generateQrPngDataUrl(content: string): Promise<string> {
  const trimmed = content.trim();
  if (!trimmed) return '';
  return QRCode.toDataURL(trimmed, {
    errorCorrectionLevel: 'M',
    margin: 2,
    width: 320,
    color: {
      dark: '#0f172a',
      light: '#ffffff',
    },
  });
}

export async function downloadQrCodePng(
  targetTextOrDataUrl: string,
  fileName: string
): Promise<boolean> {
  if (!targetTextOrDataUrl.trim()) return false;
  const dataUrl = targetTextOrDataUrl.startsWith('data:image/')
    ? targetTextOrDataUrl
    : await generateQrPngDataUrl(targetTextOrDataUrl);
  if (!dataUrl) return false;

  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = fileName.endsWith('.png') ? fileName : `${fileName}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
