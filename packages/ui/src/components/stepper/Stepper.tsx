

import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Stepper.css";

export type StepperOrientation = "horizontal" | "vertical";
export type StepperVariant = "default" | "circles" | "compact";
export type StepperColor = "primary" | "success";

export interface StepperStep {
  label: ReactNode;
  description?: ReactNode;
  optional?: boolean;
  disabled?: boolean;
  status?: "error";
}

export interface StepperProps extends HTMLAttributes<HTMLDivElement> {
  steps: StepperStep[];
  currentStep?: number;
  defaultStep?: number;
  onStepChange?: (step: number) => void;
  orientation?: StepperOrientation;
  variant?: StepperVariant;
  color?: StepperColor;
  clickable?: boolean;
  showDescriptions?: boolean;
  showStepNumbers?: boolean;
}

export const Stepper = forwardRef<HTMLDivElement, StepperProps>(
  (
    {
      steps,
      currentStep,
      defaultStep = 0,
      onStepChange,
      orientation = "horizontal",
      variant = "default",
      color = "primary",
      clickable = false,
      showDescriptions = true,
      showStepNumbers = true,
      className = "",
      ...props
    },
    ref
  ) => {
    const isControlled = currentStep !== undefined;

    const [internalStep, setInternalStep] = useState(defaultStep);

    const activeStep = isControlled ? currentStep : internalStep;

    const safeActiveStep = Math.min(
      Math.max(activeStep, 0),
      Math.max(steps.length - 1, 0)
    );

    const handleStepClick = (index: number) => {
      if (!clickable || steps[index]?.disabled) {
        return;
      }

      if (!isControlled) {
        setInternalStep(index);
      }

      onStepChange?.(index);
    };

    const getStepStatus = (index: number) => {
      if (steps[index]?.status === "error") {
        return "error";
      }

      if (index < safeActiveStep) {
        return "completed";
      }

      if (index === safeActiveStep) {
        return "current";
      }

      return "upcoming";
    };

    const rootClassName = [
      "infinity-stepper",
      `infinity-stepper--${orientation}`,
      `infinity-stepper--${variant}`,
      `infinity-stepper--${color}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={ref}
        className={rootClassName}
        {...props}
      >
        <ol className="infinity-stepper__list">
          {steps.map((step, index) => {
            const status = getStepStatus(index);
            const isLast = index === steps.length - 1;

            return (
              <li
                key={index}
                className={[
                  "infinity-stepper__item",
                  `infinity-stepper__item--${status}`,
                  step.disabled
                    ? "infinity-stepper__item--disabled"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <button
                  type="button"
                  className="infinity-stepper__button"
                  onClick={() => handleStepClick(index)}
                  disabled={!clickable || step.disabled}
                  aria-current={
                    status === "current" ? "step" : undefined
                  }
                  aria-label={`Step ${index + 1}: ${String(
                    step.label
                  )}, ${status}`}
                >
                  <span className="infinity-stepper__indicator">
                    {status === "completed" ? (
                      <span aria-hidden="true">✓</span>
                    ) : status === "error" ? (
                      <span aria-hidden="true">!</span>
                    ) : showStepNumbers ? (
                      index + 1
                    ) : (
                      <span aria-hidden="true" />
                    )}
                  </span>

                  <span className="infinity-stepper__content">
                    <span className="infinity-stepper__label">
                      {step.label}

                      {step.optional && (
                        <span className="infinity-stepper__optional">
                          Optional
                        </span>
                      )}
                    </span>

                    {showDescriptions && step.description && (
                      <span className="infinity-stepper__description">
                        {step.description}
                      </span>
                    )}

                    {status === "error" && (
                      <span className="infinity-stepper__error">
                        Needs attention
                      </span>
                    )}
                  </span>
                </button>

                {!isLast && (
                  <span
                    className="infinity-stepper__connector"
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    );
  }
);

Stepper.displayName = "Stepper";
