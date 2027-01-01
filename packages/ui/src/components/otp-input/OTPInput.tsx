
import {
  forwardRef,
  useRef,
  useState,
  useEffect,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ClipboardEvent,
} from "react";

import "./OTPInput.css";

export type OTPInputSize = "sm" | "md" | "lg";
export type OTPInputType = "numeric" | "alphanumeric";

export interface OTPInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  | "value"
  | "defaultValue"
  | "onChange"
  | "size"
  | "maxLength"
  | "type"
> {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  size?: OTPInputSize;
  inputType?: OTPInputType;
  mask?: boolean;
  separator?: number;
  containerClassName?: string;
}

export const OTPInput = forwardRef<
  HTMLInputElement,
  OTPInputProps
>(function OTPInput(
  {
    length = 6,
    value,
    defaultValue = "",
    onValueChange,
    onComplete,
    size = "md",
    inputType = "numeric",
    mask = false,
    separator,
    containerClassName,
    disabled,
    readOnly,
    autoFocus = false,
    className,
    id,
    onBlur,
    onFocus,
    ...inputProps
  },
  forwardedRef,
) {
  const safeLength = Math.max(1, Math.floor(length));

  const [internalValue, setInternalValue] = useState(
    defaultValue.slice(0, safeLength),
  );

  const currentValue = value !== undefined
    ? value.slice(0, safeLength)
    : internalValue;

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const normalizedValue =
    inputType === "numeric"
      ? currentValue.replace(/\D/g, "")
      : currentValue.replace(/[^a-zA-Z0-9]/g, "");

  const characters = Array.from(
    { length: safeLength },
    (_, index) => normalizedValue[index] ?? "",
  );
useEffect(() => {
  if (autoFocus && !disabled) {
    inputRefs.current[0]?.focus();
  }
}, [autoFocus, disabled]);
  const updateValue = (nextValue: string) => {
    const sanitized =
      inputType === "numeric"
        ? nextValue.replace(/\D/g, "").slice(0, safeLength)
        : nextValue
            .replace(/[^a-zA-Z0-9]/g, "")
            .slice(0, safeLength);

    if (value === undefined) {
      setInternalValue(sanitized);
    }

    onValueChange?.(sanitized);

    if (sanitized.length === safeLength) {
      onComplete?.(sanitized);
    }
  };

  const focusInput = (index: number) => {
    const safeIndex = Math.max(
      0,
      Math.min(index, safeLength - 1),
    );

    inputRefs.current[safeIndex]?.focus();
    inputRefs.current[safeIndex]?.select();
  };

  const handleChange = (
    index: number,
    input: string,
  ) => {
    if (disabled || readOnly) return;

    const sanitized =
      inputType === "numeric"
        ? input.replace(/\D/g, "")
        : input.replace(/[^a-zA-Z0-9]/g, "");

    if (!sanitized) {
      const nextCharacters = [...characters];
      nextCharacters[index] = "";
      updateValue(nextCharacters.join(""));
      return;
    }

    const nextCharacters = [...characters];

    const insertedCharacters = Array.from(sanitized);

    insertedCharacters.forEach((character, offset) => {
      const targetIndex = index + offset;

      if (targetIndex < safeLength) {
        nextCharacters[targetIndex] = character;
      }
    });

    const nextValue = nextCharacters.join("");

    updateValue(nextValue);

    const nextIndex = Math.min(
      index + insertedCharacters.length,
      safeLength - 1,
    );

    if (index + insertedCharacters.length < safeLength) {
      focusInput(nextIndex);
    }
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (disabled || readOnly) return;

    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        focusInput(index - 1);
        break;

      case "ArrowRight":
        event.preventDefault();
        focusInput(index + 1);
        break;

      case "Backspace": {
        event.preventDefault();

        const nextCharacters = [...characters];

        if (nextCharacters[index]) {
          nextCharacters[index] = "";
          updateValue(nextCharacters.join(""));
        } else if (index > 0) {
          nextCharacters[index - 1] = "";
          updateValue(nextCharacters.join(""));
          focusInput(index - 1);
        }

        break;
      }

      case "Delete": {
        event.preventDefault();

        const nextCharacters = [...characters];
        nextCharacters[index] = "";
        updateValue(nextCharacters.join(""));
        break;
      }

      default:
        break;
    }
  };

  const handlePaste = (
    event: ClipboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (disabled || readOnly) return;

    event.preventDefault();

    const pastedText = event.clipboardData.getData("text");

    const sanitized =
      inputType === "numeric"
        ? pastedText.replace(/\D/g, "")
        : pastedText.replace(/[^a-zA-Z0-9]/g, "");

    if (!sanitized) return;

    const nextCharacters = [...characters];

    Array.from(sanitized)
      .slice(0, safeLength - index)
      .forEach((character, offset) => {
        nextCharacters[index + offset] = character;
      });

    updateValue(nextCharacters.join(""));

    const nextIndex = Math.min(
      index + sanitized.length,
      safeLength - 1,
    );

    focusInput(nextIndex);
  };

  const rootClassName = [
    "infinity-otp-input",
    `infinity-otp-input--${size}`,
    disabled ? "infinity-otp-input--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={[
        "infinity-otp-input__container",
        containerClassName ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      role="group"
      aria-label="One-time password"
    >
      <div className={rootClassName}>
        {characters.map((character, index) => (
          <input
            {...inputProps}
            key={index}
            ref={(element) => {
            inputRefs.current[index] = element;

            if (index === 0) {
                if (typeof forwardedRef === "function") {
                forwardedRef(element);
                } else if (forwardedRef) {
                forwardedRef.current = element;
                }
            }
            }}
            id={id ? `${id}-${index + 1}` : undefined}
            className="infinity-otp-input__field"
            type={mask ? "password" : "text"}
            inputMode={
              inputType === "numeric" ? "numeric" : "text"
            }
            autoComplete={index === 0 ? "one-time-code" : "off"}
            aria-label={`Code character ${index + 1} of ${safeLength}`}
            value={character}
            disabled={disabled}
            readOnly={readOnly}
            maxLength={1}
            onChange={(event) =>
              handleChange(index, event.target.value)
            }
            onKeyDown={(event) =>
              handleKeyDown(event, index)
            }
            onPaste={(event) =>
              handlePaste(event, index)
            }
            onFocus={onFocus}
            onBlur={onBlur}
          />
        ))}
      </div>

      {separator !== undefined && separator > 0 && (
        <span className="infinity-otp-input__separator">
          {characters.length} characters
        </span>
      )}
    </div>
  );
});

OTPInput.displayName = "OTPInput";

export default OTPInput;
