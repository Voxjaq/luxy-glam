import { useEffect, useRef } from 'react';

interface TurnstileApi {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let loading: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () =>
      window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile missing'));
    script.onerror = () => {
      script.remove();
      reject(new Error('Turnstile failed to load'));
    };
    document.head.append(script);
  }).catch((err: unknown) => {
    loading = null; // allow another try
    throw err;
  });
  return loading;
}

interface TurnstileProps {
  siteKey: string;
  /** Called with a token once the visitor passes, or null when it expires or fails. */
  onToken: (token: string | null) => void;
  onLoadError: () => void;
}

/** Cloudflare's "are you human" check. Change its `key` to get a fresh one. */
export function Turnstile({ siteKey, onToken, onLoadError }: TurnstileProps) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    loadTurnstile().then(
      (api) => {
        if (cancelled || !box.current) return;
        const id = api.render(box.current, {
          sitekey: siteKey,
          theme: 'light',
          size: 'flexible',
          callback: (token: string) => onToken(token),
          'expired-callback': () => onToken(null),
          'error-callback': () => onToken(null),
        });
        cleanup = () => api.remove(id);
      },
      () => !cancelled && onLoadError()
    );
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [siteKey, onToken, onLoadError]);

  return <div ref={box} className="min-h-[65px]" />;
}
