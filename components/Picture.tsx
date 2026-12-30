import { PICTURES, type PictureSlot } from '@/data/pictures';

type Props = {
  slot: PictureSlot;
  className?: string; // shape, e.g. media--43
  reveal?: boolean;
};

/** A page picture from data/pictures.ts. Renders nothing while the slot is still waiting for its file. */
export function Picture({ slot, className = 'media--43', reveal }: Props) {
  const { file, alt }: { file?: string; alt: string } = PICTURES[slot];
  if (!file) return null;
  return (
    <div className={`media ${className}`} data-reveal={reveal ? 'up' : undefined}>
      <img src={`/assets/images/pages/${file}.webp`} alt={alt} loading="lazy" />
    </div>
  );
}
