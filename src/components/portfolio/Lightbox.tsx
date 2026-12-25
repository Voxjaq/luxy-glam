import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { portfolioImageUrl } from '@/lib/publicApi';
import type { PortfolioItem } from '@/lib/types';

interface LightboxProps {
  items: PortfolioItem[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const control =
  'flex h-11 w-11 items-center justify-center rounded-full bg-espresso/70 text-ivory transition-colors hover:bg-espresso';

/** Full-screen photo view. The browser's <dialog> handles Escape and keyboard focus. */
export function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const item = items[index];
  const step = (by: number) => onChange((index + by + items.length) % items.length);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = '';
    };
  }, []);

  if (!item) return null;

  return (
    <dialog
      ref={ref}
      aria-label={item.title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-espresso text-ivory backdrop:bg-espresso"
    >
      <figure className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img
          key={item.id}
          src={portfolioImageUrl(item.image_path, 'full')}
          alt={`${item.title}, ${item.category} makeup by Luxy Glam`}
          className="min-h-0 w-full flex-1 object-contain"
        />
        <figcaption className="px-4 py-5 text-center">
          <p className="font-heading text-h4">{item.title}</p>
          <p className="mt-1 text-sm text-ivory/70">{item.description || item.category}</p>
        </figcaption>
      </figure>

      <button type="button" onClick={onClose} aria-label="Close" className={`${control} absolute right-3 top-3`}>
        <X className="h-5 w-5" />
      </button>
      {items.length > 1 && (
        <>
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${control} absolute left-3 top-1/2`}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${control} absolute right-3 top-1/2`}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </dialog>
  );
}
