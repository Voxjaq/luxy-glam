import { studioImageUrl, type StudioImage } from '@/constants/studioImages';
import { cn } from '@/utils/cn';

interface StudioPictureProps {
  name: StudioImage;
  /** How wide it appears, in the browser's `sizes` format. */
  sizes: string;
  className?: string;
}

/** Decorative still life. Phones get the small file. */
export function StudioPicture({ name, sizes, className }: StudioPictureProps) {
  return (
    <img
      src={studioImageUrl(name, 768)}
      srcSet={`${studioImageUrl(name, 400)} 400w, ${studioImageUrl(name, 768)} 768w`}
      sizes={sizes}
      width={768}
      height={1024}
      alt=""
      loading="lazy"
      decoding="async"
      className={cn('object-cover', className)}
    />
  );
}
