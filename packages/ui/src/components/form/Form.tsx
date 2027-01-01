import {
  forwardRef,
  type FormHTMLAttributes,
} from "react";

import "./Form.css";

export type FormSpacing = "sm" | "md" | "lg";

export interface FormProps
  extends FormHTMLAttributes<HTMLFormElement> {
  spacing?: FormSpacing;
}

export const Form = forwardRef<HTMLFormElement, FormProps>(
  function Form(
    {
      spacing = "md",
      className,
      children,
      ...props
    },
    ref,
  ) {
    const classes = [
      "ds-form",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <form
        ref={ref}
        className={classes}
        data-spacing={spacing}
        {...props}
      >
        {children}
      </form>
    );
  },
);

Form.displayName = "Form";

export default Form;