import {
  useCallback,
  useEffect,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import { Modal } from "../modal";

import "./Lightbox.css";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface LightboxProps {
  open: boolean;
  images: LightboxImage[];
  onClose: () => void;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
  showControls?: boolean;
  showCounter?: boolean;
  showCaption?: boolean;
  ariaLabel?: string;
}

export function Lightbox({
  open,
  images,
  onClose,
  initialIndex = 0,
  onIndexChange,
  showControls = true,
  showCounter = true,
  showCaption = true,
  ariaLabel = "Image lightbox",
}: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const safeIndex = Math.min(
    Math.max(currentIndex, 0),
    Math.max(images.length - 1, 0),
  );

  const currentImage = images[safeIndex];
  const hasMultipleImages = images.length > 1;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (images.length === 0) {
        return;
      }

      const boundedIndex =
        ((nextIndex % images.length) + images.length) % images.length;

      setCurrentIndex(boundedIndex);
      onIndexChange?.(boundedIndex);
    },
    [images.length, onIndexChange],
  );

  const goToPrevious = useCallback(() => {
    goTo(safeIndex - 1);
  }, [goTo, safeIndex]);

  const goToNext = useCallback(() => {
    goTo(safeIndex + 1);
  }, [goTo, safeIndex]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const boundedIndex = Math.min(
      Math.max(initialIndex, 0),
      Math.max(images.length - 1, 0),
    );

    setCurrentIndex(boundedIndex);
  }, [open, initialIndex, images.length]);

  useEffect(() => {
    if (!open || !hasMultipleImages) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToPrevious();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, hasMultipleImages, goToPrevious, goToNext]);

  if (!currentImage) {
    return null;
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Image preview"
      size="full"
      ariaLabel={ariaLabel}
      closeOnEscape
      closeOnBackdrop={false}
      showCloseButton
    >
      <div className="ds-lightbox">
        {showCounter && hasMultipleImages ? (
          <div
            className="ds-lightbox__counter"
            aria-live="polite"
            aria-atomic="true"
          >
            {safeIndex + 1} / {images.length}
          </div>
        ) : null}

        <div className="ds-lightbox__stage">
          {showControls && hasMultipleImages ? (
            <button
              type="button"
              className="ds-lightbox__control ds-lightbox__control--previous"
              onClick={goToPrevious}
              aria-label="Previous image"
            >
              <span aria-hidden="true">‹</span>
            </button>
          ) : null}

          <figure className="ds-lightbox__figure">
            <img
              key={currentImage.src}
              className="ds-lightbox__image"
              src={currentImage.src}
              alt={currentImage.alt}
              draggable={false}
            />

            {showCaption && currentImage.caption ? (
              <figcaption className="ds-lightbox__caption">
                {currentImage.caption}
              </figcaption>
            ) : null}
          </figure>

          {showControls && hasMultipleImages ? (
            <button
              type="button"
              className="ds-lightbox__control ds-lightbox__control--next"
              onClick={goToNext}
              aria-label="Next image"
            >
              <span aria-hidden="true">›</span>
            </button>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}

export default Lightbox;