
import { useState } from "react";
import { Lightbox, type LightboxImage } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const sampleImages: LightboxImage[] = [
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400",
    alt: "Mountain landscape beneath a dramatic sky",
    caption: "Mountain landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1400",
    alt: "Lake surrounded by mountains and trees",
    caption: "Peaceful mountain lake",
  },
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1400",
    alt: "Sunlight passing through a green forest",
    caption: "Forest sunlight",
  },
];

const singleImage: LightboxImage[] = [
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400",
    alt: "Mountain landscape beneath a dramatic sky",
    caption: "A beautiful mountain landscape.",
  },
];

const lightboxProps: DocsProp[] = [
  {
    name: "open",
    type: "boolean",
    defaultValue: "required",
    description: "Controls whether the lightbox is visible.",
  },
  {
    name: "images",
    type: "LightboxImage[]",
    defaultValue: "required",
    description: "Images displayed in the lightbox.",
  },
  {
    name: "onClose",
    type: "() => void",
    defaultValue: "required",
    description: "Called when the underlying Modal closes.",
  },
  {
    name: "initialIndex",
    type: "number",
    defaultValue: "0",
    description: "Initial image index. It is applied when the lightbox opens or when initialIndex or the image count changes.",
  },
  {
    name: "onIndexChange",
    type: "(index: number) => void",
    defaultValue: "undefined",
    description: "Called whenever the current image index changes through navigation.",
  },
  {
    name: "showControls",
    type: "boolean",
    defaultValue: "true",
    description: "Displays previous and next navigation buttons when multiple images exist.",
  },
  {
    name: "showCounter",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the current image position when multiple images exist.",
  },
  {
    name: "showCaption",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the current image caption when one is provided.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: '"Image lightbox"',
    description: "Accessible name passed to the underlying Modal.",
  },
];

const imageTypeProps: DocsProp[] = [
  {
    name: "src",
    type: "string",
    defaultValue: "required",
    description: "Image source URL.",
  },
  {
    name: "alt",
    type: "string",
    defaultValue: "required",
    description: "Alternative text describing the image.",
  },
  {
    name: "caption",
    type: "string",
    defaultValue: "undefined",
    description: "Optional caption displayed below the image.",
  },
];

function LightboxDocumentation() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [singleOpen, setSingleOpen] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [counterOpen, setCounterOpen] = useState(false);
  const [captionOpen, setCaptionOpen] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openAtIndex = (index: number) => {
    setSelectedIndex(index);
    setBasicOpen(true);
  };

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Feedback"
        title="Lightbox"
        description="An immersive image viewer that displays images in an overlay with optional navigation, captions, counters, and keyboard controls."
        metadata={["Image viewer", "Modal-based", "Keyboard navigation"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Open an image collection in a full-size overlay and navigate between images."
      >
        <DocsPreview
          title="Basic lightbox"
          description="Select an image to open the lightbox at that image's position."
        >
          <div className="infinity-doc-lightbox-gallery">
            {sampleImages.map((image, index) => (
              <button
                type="button"
                className="infinity-doc-lightbox-thumbnail"
                key={image.src}
                onClick={() => openAtIndex(index)}
                aria-label={`Open image ${index + 1}: ${image.alt}`}
              >
                <img src={image.src} alt={image.alt} />
                <span>{image.caption}</span>
              </button>
            ))}
          </div>

          <Lightbox
            open={basicOpen}
            onClose={() => setBasicOpen(false)}
            images={sampleImages}
            initialIndex={selectedIndex}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { useState } from "react";
import { Lightbox } from "@infinity/ui";

const images = [
  {
    src: "/images/mountain.jpg",
    alt: "Mountain landscape",
    caption: "Mountain landscape",
  },
  {
    src: "/images/lake.jpg",
    alt: "Mountain lake",
    caption: "Peaceful mountain lake",
  },
];

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>
        View images
      </button>

      <Lightbox
        open={open}
        onClose={() => setOpen(false)}
        images={images}
      />
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Single image"
        description="The lightbox also supports a collection containing only one image. Navigation controls and the counter are automatically omitted."
      >
        <DocsPreview
          title="Single image viewer"
          description="Open a single image without navigation controls or a counter."
        >
          <div className="infinity-doc-lightbox-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setSingleOpen(true)}
            >
              Open single image
            </button>
          </div>

          <Lightbox
            open={singleOpen}
            onClose={() => setSingleOpen(false)}
            images={singleImage}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Single image"
          code={`const images = [
  {
    src: "/images/landscape.jpg",
    alt: "Mountain landscape",
    caption: "Mountain landscape",
  },
];

<Lightbox
  open={open}
  onClose={handleClose}
  images={images}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Initial index"
        description="Use initialIndex to choose which image is displayed when the lightbox opens."
      >
        <DocsPreview
          title="Open at a selected image"
          description="Each button opens the collection at a different image."
        >
          <div className="infinity-doc-lightbox-button-row">
            {sampleImages.map((image, index) => (
              <button
                type="button"
                className="infinity-doc-demo-button"
                key={image.src}
                onClick={() => openAtIndex(index)}
              >
                Image {index + 1}
              </button>
            ))}
          </div>

          <Lightbox
            open={basicOpen}
            onClose={() => setBasicOpen(false)}
            images={sampleImages}
            initialIndex={selectedIndex}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Set initial index"
          code={`<Lightbox
  open={open}
  onClose={handleClose}
  images={images}
  initialIndex={2}
/>`}
        />

        <div className="infinity-doc-api-note">
          The initial index is bounded to the available image range.
          Navigation wraps around when moving beyond the first or last
          image.
        </div>
      </DocsSection>

      <DocsSection
        number="04"
        title="Navigation controls"
        description="Use showControls to show or hide the previous and next image buttons."
      >
        <DocsPreview
          title="Hide navigation buttons"
          description="Keyboard navigation remains available when multiple images exist."
        >
          <div className="infinity-doc-lightbox-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setControlsOpen(true)}
            >
              Open without controls
            </button>
          </div>

          <Lightbox
            open={controlsOpen}
            onClose={() => setControlsOpen(false)}
            images={sampleImages}
            showControls={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Hide navigation controls"
          code={`<Lightbox
  open={open}
  onClose={handleClose}
  images={images}
  showControls={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Image counter"
        description="The counter displays the current image position and total image count."
      >
        <DocsPreview
          title="Hide image counter"
          description="The navigation controls remain visible while the counter is hidden."
        >
          <div className="infinity-doc-lightbox-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setCounterOpen(true)}
            >
              Open without counter
            </button>
          </div>

          <Lightbox
            open={counterOpen}
            onClose={() => setCounterOpen(false)}
            images={sampleImages}
            showCounter={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Hide counter"
          code={`<Lightbox
  open={open}
  onClose={handleClose}
  images={images}
  showCounter={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Captions"
        description="Provide an optional caption for each image and control its visibility with showCaption."
      >
        <DocsPreview
          title="Hide image captions"
          description="The image remains visible without its caption."
        >
          <div className="infinity-doc-lightbox-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setCaptionOpen(true)}
            >
              Open without captions
            </button>
          </div>

          <Lightbox
            open={captionOpen}
            onClose={() => setCaptionOpen(false)}
            images={sampleImages}
            showCaption={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Image captions"
          code={`const images = [
  {
    src: "/images/forest.jpg",
    alt: "Sunlight through a forest",
    caption: "Sunlight passing through the trees",
  },
];

<Lightbox
  open={open}
  onClose={handleClose}
  images={images}
  showCaption={true}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Keyboard navigation"
        description="Use the keyboard to navigate between images while the lightbox is open."
      >
        <DocsPreview
          title="Keyboard controls"
          description="Open the viewer and use the left and right arrow keys."
        >
          <div className="infinity-doc-lightbox-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setKeyboardOpen(true)}
            >
              Open keyboard example
            </button>
          </div>

          <Lightbox
            open={keyboardOpen}
            onClose={() => setKeyboardOpen(false)}
            images={sampleImages}
          />

          <div className="infinity-doc-lightbox-keyboard-hints">
            <span>
              <kbd>←</kbd> Previous image
            </span>
            <span>
              <kbd>→</kbd> Next image
            </span>
            <span>
              <kbd>Esc</kbd> Close lightbox
            </span>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Keyboard behavior"
          code={`// Built-in keyboard controls:
//
// ArrowLeft  - Previous image
// ArrowRight - Next image
// Escape     - Close the lightbox`}
        />

        <div className="infinity-doc-api-note">
          Arrow-key navigation is registered whenever the lightbox is
          open and contains multiple images. It works independently of
          showControls.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Tracking image changes"
        description="Use onIndexChange to receive the index whenever the user navigates to another image."
      >
        <DocsPreview
          title="Index change callback"
          description="The current index is displayed below the image viewer."
        >
          <div className="infinity-doc-lightbox-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setSelectedIndex(0)}
            >
              Reset selected index
            </button>
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setKeyboardOpen(true)}
            >
              Open viewer
            </button>
          </div>

          <div className="infinity-doc-lightbox-index">
            Selected index: {selectedIndex}
          </div>

          <Lightbox
            open={keyboardOpen}
            onClose={() => setKeyboardOpen(false)}
            images={sampleImages}
            initialIndex={selectedIndex}
            onIndexChange={setSelectedIndex}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Index change callback"
          code={`const [currentIndex, setCurrentIndex] = useState(0);

<Lightbox
  open={open}
  onClose={handleClose}
  images={images}
  initialIndex={currentIndex}
  onIndexChange={setCurrentIndex}
/>`}
        />

        <div className="infinity-doc-api-note">
          onIndexChange is called when navigation changes the current
          image. Changing initialIndex also resets the internal index
          when the lightbox is open, but does not itself call
          onIndexChange.
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Image data structure"
        description="Each image must provide a source URL and alternative text. A caption is optional."
      >
        <DocsPropsTable props={imageTypeProps} />

        <DocsCodeBlock
          title="LightboxImage"
          code={`export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

const images: LightboxImage[] = [
  {
    src: "/images/mountain.jpg",
    alt: "Mountain landscape",
    caption: "Mountain landscape",
  },
  {
    src: "/images/lake.jpg",
    alt: "Lake surrounded by mountains",
  },
];`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="API reference"
        description="Complete list of supported Lightbox properties."
      >
        <DocsPropsTable props={lightboxProps} />

        <div className="infinity-doc-api-note">
          Lightbox uses the Modal component internally. Its full-screen
          modal size, Escape dismissal, and disabled backdrop dismissal
          are configured by the component itself.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage guidelines"
        description="Use the lightbox for image-focused experiences where users need a larger view of visual content."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Provide useful alternative text</strong>
            <p>
              Describe the important content of each image through its
              alt property.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use captions when they add context</strong>
            <p>
              Keep captions concise and relevant to the image.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keep image collections relevant</strong>
            <p>
              Group related images together instead of mixing unrelated
              content in one viewer.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use index callbacks when needed</strong>
            <p>
              Track the selected image when integrating the lightbox
              with galleries or other application state.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default LightboxDocumentation;
