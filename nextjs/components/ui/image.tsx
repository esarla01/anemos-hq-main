import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

/**
 * Lightweight image wrapper mirroring the API of the original Wix <Image>
 * component (src / alt / width / height / className). Renders a plain <img>
 * so it works with both local assets and arbitrary remote URLs.
 */
export function Image({ src, alt, width, height, className, ...props }: ImageProps) {
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      className={cn(className)}
      {...props}
    />
  );
}

export default Image;
