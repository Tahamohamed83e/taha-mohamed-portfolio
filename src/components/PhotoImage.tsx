import { fullWidth, thumbWidth, type Photo } from '../content/photos';

type PhotoImageProps = {
  photo: Photo;
  sizes: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  onClick?: () => void;
};

export function PhotoImage({
  photo,
  sizes,
  className = '',
  imageClassName = '',
  priority = false,
  onClick,
}: PhotoImageProps) {
  return (
    <div
      className={`relative overflow-hidden bg-paper-deep ${className}`}
      style={{
        backgroundColor: photo.dominant,
        backgroundImage: `url(${photo.blur})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      onClick={onClick}
    >
      <img
        src={photo.thumb}
        srcSet={`${photo.thumb} ${thumbWidth(photo)}w, ${photo.full} ${fullWidth(photo)}w`}
        sizes={sizes}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        decoding="async"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        className={`h-full w-full object-cover ${imageClassName}`}
      />
    </div>
  );
}
