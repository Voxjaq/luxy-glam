import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { createWall, type Wall } from './curvedWall';

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The moving photo wall behind the hero text. Purely decorative. */
export function PhotoWall({ urls }: { urls: string[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wall = useRef<Wall | null>(null);
  const [playing, setPlaying] = useState(() => !prefersStill());
  const startPlaying = useRef(playing);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    if (!canvas.current || plain) return;
    const created = createWall(canvas.current, urls, startPlaying.current, () => setPlain(true));
    if (!created) {
      setPlain(true);
      return;
    }
    wall.current = created;
    return () => {
      wall.current = null;
      created.destroy();
    };
  }, [urls, plain]);

  const toggle = () => {
    const next = !playing;
    setPlaying(next);
    startPlaying.current = next;
    wall.current?.setPlaying(next);
  };

  if (plain) {
    // Very old browsers: the same photos in a flat grid.
    return (
      <div aria-hidden="true" className="absolute inset-0 grid grid-cols-3 gap-3 overflow-hidden md:grid-cols-5">
        {urls.map((url) => (
          <img key={url} src={url} alt="" className="aspect-3/4 w-full rounded-xl object-cover" />
        ))}
      </div>
    );
  }

  return (
    <>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause moving photos' : 'Play moving photos'}
        className="absolute bottom-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-ivory text-espresso shadow-sm hover:bg-nude"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
    </>
  );
}
