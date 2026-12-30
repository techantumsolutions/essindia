'use client';

import * as React from 'react';
import { detectMediaKind, type MediaKind } from '@/lib/cms/media';
import { cn } from '@/lib/utils';

export interface UniversalMediaRendererProps {
  src?: string | null;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  mimeType?: string | null;
  poster?: string | null;
  fill?: boolean;
  width?: number | string;
  height?: number | string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  variant?: 'content' | 'background';
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  priority?: boolean;
  sizes?: string;
  unoptimized?: boolean;
  fallbackSrc?: string;
  loading?: 'lazy' | 'eager';
  onError?: (event: React.SyntheticEvent) => void;
}

export function UniversalMediaRenderer({
  src,
  alt = '',
  className,
  style,
  mimeType,
  poster,
  fill,
  width,
  height,
  objectFit,
  variant = 'content',
  controls,
  autoPlay,
  loop,
  muted,
  playsInline = true,
  fallbackSrc,
  loading,
  onError,
}: UniversalMediaRendererProps) {
  const [failed, setFailed] = React.useState(false);
  const [currentSrc, setCurrentSrc] = React.useState(src);
  const mediaRef = React.useRef<HTMLImageElement | HTMLVideoElement | null>(null);
  const kind: MediaKind = detectMediaKind(currentSrc, mimeType);
  const fitClass = objectFit ? `object-${objectFit}` : undefined;
  const mediaClass = cn(fill && 'absolute inset-0 h-full w-full', fitClass, className);

  const handleError = React.useCallback((event?: React.SyntheticEvent) => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
    if (event) onError?.(event);
  }, [fallbackSrc, currentSrc, onError]);

  const srcRef = React.useRef(src);
  React.useEffect(() => {
    if (srcRef.current !== src) {
      srcRef.current = src;
      setFailed(false);
      setCurrentSrc(src);
    }
  }, [src]);

  React.useEffect(() => {
    const node = mediaRef.current;
    if (!node) return;
    const syncFailure = () => {
      if (node instanceof HTMLVideoElement) {
        const unsupported =
          Boolean(node.error) ||
          (node.readyState >= 1 && node.videoWidth === 0 && node.videoHeight === 0 && !Number.isNaN(node.duration));
        if (unsupported) {
          handleError(new Event('error') as unknown as React.SyntheticEvent);
        }
      }
      if (node instanceof HTMLImageElement && node.complete && node.naturalWidth === 0) {
        handleError(new Event('error') as unknown as React.SyntheticEvent);
      }
    };
    node.addEventListener('error', syncFailure);
    node.addEventListener('loadedmetadata', syncFailure);
    node.addEventListener('loadeddata', syncFailure);
    syncFailure();
    return () => {
      node.removeEventListener('error', syncFailure);
      node.removeEventListener('loadedmetadata', syncFailure);
      node.removeEventListener('loadeddata', syncFailure);
    };
  }, [currentSrc, kind, handleError]);

  if (!currentSrc || failed) {
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-slate-100 text-[10px] font-medium text-slate-400',
          fill && 'absolute inset-0 h-full w-full',
          className
        )}
        style={style}
        role="img"
        aria-label={alt || 'Media unavailable'}
      >
        Media unavailable
      </div>
    );
  }

  if (kind === 'video') {
    const isBackground = variant === 'background';
    return (
      <video
        ref={(node) => {
          mediaRef.current = node;
        }}
        src={currentSrc}
        poster={poster || undefined}
        className={mediaClass}
        style={style}
        controls={controls ?? !isBackground}
        autoPlay={autoPlay ?? isBackground}
        loop={loop ?? isBackground}
        muted={muted ?? isBackground}
        playsInline={playsInline}
        preload="metadata"
        onError={(event) => handleError(event)}
        onLoadedMetadata={(event) => {
          const video = event.currentTarget;
          if (video.error || (video.videoWidth === 0 && video.videoHeight === 0)) {
            handleError(event);
          }
        }}
      />
    );
  }

  return (
    <img
      ref={(node) => {
        mediaRef.current = node;
      }}
      src={currentSrc}
      alt={alt}
      className={mediaClass}
      style={style}
      width={typeof width === 'number' ? width : undefined}
      height={typeof height === 'number' ? height : undefined}
      loading={loading}
      onError={handleError}
    />
  );
}

export function MediaBackground({
  src,
  mimeType,
  poster,
  className,
  overlayClassName,
}: {
  src?: string | null;
  mimeType?: string | null;
  poster?: string | null;
  className?: string;
  overlayClassName?: string;
}) {
  if (!src) return null;
  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      <UniversalMediaRenderer
        src={src}
        mimeType={mimeType}
        poster={poster}
        variant="background"
        fill
        objectFit="cover"
        className="h-full w-full"
      />
      {overlayClassName ? <div className={cn('absolute inset-0', overlayClassName)} /> : null}
    </div>
  );
}
