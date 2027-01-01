
import {
  forwardRef,
  useEffect,
  useState,
  type CSSProperties,
  type ImgHTMLAttributes,
  type ReactNode,
} from "react";

import "./Image.css";

export type ImageFit =
  | "cover"
  | "contain"
  | "fill"
  | "none"
  | "scale-down";

export type ImageRadius = "none" | "sm" | "md" | "lg" | "xl" | "full";

export interface ImageProps
  extends Omit<
    ImgHTMLAttributes<HTMLImageElement>,
    "width" | "height"
  > {
  aspectRatio?: number | string;
  fit?: ImageFit;
  radius?: ImageRadius | number | string;
  fallback?: ReactNode;
  placeholder?: ReactNode;
  showLoading?: boolean;
  wrapperClassName?: string;
  wrapperStyle?: CSSProperties;
}

export const Image = forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      aspectRatio,
      fit = "cover",
      radius = "md",
      fallback,
      placeholder,
      showLoading = true,
      wrapperClassName,
      wrapperStyle,
      className,
      style,
      src,
      alt = "",
      onLoad,
      onError,
      loading = "lazy",
      ...props
    },
    ref
  ) => {
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
      setLoaded(false);
      setFailed(false);
    }, [src]);

    const radiusValue =
      typeof radius === "number"
        ? `${radius}px`
        : radius === "none"
          ? "0"
          : radius === "sm"
            ? "4px"
            : radius === "md"
              ? "8px"
              : radius === "lg"
                ? "12px"
                : radius === "xl"
                  ? "16px"
                  : radius === "full"
                    ? "9999px"
                    : radius;

    const containerStyle: CSSProperties = {
      ...wrapperStyle,
      ...(aspectRatio !== undefined
        ? { aspectRatio: String(aspectRatio) }
        : {}),
      "--infinity-image-radius": radiusValue,
    } as CSSProperties;

    const imageClasses = [
      "infinity-image__element",
      `infinity-image__element--${fit}`,
      loaded ? "infinity-image__element--loaded" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const containerClasses = [
      "infinity-image",
      failed ? "infinity-image--failed" : "",
      wrapperClassName ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const handleLoad: React.ReactEventHandler<HTMLImageElement> = (event) => {
      setLoaded(true);
      onLoad?.(event);
    };

    const handleError: React.ReactEventHandler<HTMLImageElement> = (event) => {
      setFailed(true);
      onError?.(event);
    };

    return (
      <div
        className={containerClasses}
        style={containerStyle}
        data-loaded={loaded}
        data-failed={failed}
      >
        {!loaded && !failed && showLoading && (
          <div className="infinity-image__placeholder" aria-hidden="true">
            {placeholder ?? (
              <span className="infinity-image__skeleton" />
            )}
          </div>
        )}

        {failed ? (
          <div
            className="infinity-image__fallback"
            role="img"
            aria-label={alt || "Image unavailable"}
          >
            {fallback ?? (
              <>
                <svg
                  className="infinity-image__fallback-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
                <span>Image unavailable</span>
              </>
            )}
          </div>
        ) : (
          <img
            {...props}
            ref={ref}
            src={src}
            alt={alt}
            loading={loading}
            className={imageClasses}
            style={style}
            onLoad={handleLoad}
            onError={handleError}
          />
        )}
      </div>
    );
  }
);

Image.displayName = "Image";

export default Image;
