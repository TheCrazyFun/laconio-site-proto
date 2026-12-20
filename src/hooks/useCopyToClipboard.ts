import { useCallback, useEffect, useRef, useState } from 'react';
import { useToast } from '@/context/ToastContext';

interface CopyOptions {
  toastTitle?: string;
  toastDescription?: string;
  silent?: boolean;
  resetAfterMs?: number;
}

export function useCopyToClipboard() {
  const { pushToast } = useToast();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = useCallback(
    async (text: string, options?: CopyOptions): Promise<boolean> => {
      let success = false;

      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          success = true;
        } catch {
          success = false;
        }
      }

      if (!success && typeof document !== 'undefined') {
        const textarea = document.createElement('textarea');
        try {
          textarea.value = text;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.top = '0';
          textarea.style.left = '0';
          textarea.style.width = '1px';
          textarea.style.height = '1px';
          textarea.style.padding = '0';
          textarea.style.border = 'none';
          textarea.style.outline = 'none';
          textarea.style.opacity = '0';
          textarea.style.pointerEvents = 'none';
          document.body.appendChild(textarea);
          textarea.focus({ preventScroll: true });
          textarea.select();
          textarea.setSelectionRange(0, text.length);
          success = document.execCommand('copy');
        } catch {
          success = false;
        } finally {
          if (textarea.parentNode) {
            textarea.parentNode.removeChild(textarea);
          }
        }
      }

      if (success) {
        setCopied(true);
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => {
          setCopied(false);
          timerRef.current = null;
        }, options?.resetAfterMs ?? 2000);

        if (!options?.silent) {
          pushToast({
            title: options?.toastTitle ?? 'Скопировано',
            description: options?.toastDescription ?? text,
            tone: 'success',
          });
        }
      } else if (!options?.silent) {
        pushToast({
          title: 'Не удалось скопировать',
          description: text,
          tone: 'warning',
        });
      }

      return success;
    },
    [pushToast],
  );

  return { copied, copy };
}
