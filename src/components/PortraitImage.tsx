import { siteConfig } from '../config/siteConfig';

interface PortraitImageProps {
  variant?: 'hero' | 'editorial';
}

export function PortraitImage({ variant = 'hero' }: PortraitImageProps) {
  const isLight = variant === 'editorial';

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-sm border ${
        isLight
          ? 'border-[#D6D4CC] bg-[#EBEAE4]'
          : 'border-[#262624] bg-[#121212]'
      }`}
    >
      <img
        src={siteConfig.portraitImagePath}
        alt={`${siteConfig.fullName}, Growth and Performance Marketing Professional`}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}
