import type {
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/cn";

// A6. 48px tall, white fill, 4px radius, 1px navy border at 15%. Focus moves the border to
// accent AND keeps the global navy ring — the accent border alone is 2.42:1 and does not meet the
// 3:1 focus-indicator requirement (section 12).
const CONTROL =
  "w-full rounded border border-rule-field bg-card px-4 text-body-md text-ink transition-colors focus:border-accent-deep disabled:cursor-not-allowed disabled:bg-surface-container disabled:text-ink-muted";

type BaseProps = {
  label: string;
  name: string;
  /** Rendered under the control, and wired to the control via aria-describedby. */
  hint?: ReactNode;
  /** Rendered under the control in `error`, and sets aria-invalid. */
  error?: ReactNode;
  className?: string;
};

type InputProps = BaseProps & {
  as?: "input";
} & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "className" | "id">;

type TextareaProps = BaseProps & {
  as: "textarea";
} & Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    "name" | "className" | "id"
  >;

/**
 * A6: the label sits above the input as a real <label> element. There is no placeholder
 * standing in for a label — a placeholder disappears the moment someone starts typing, which
 * is exactly when a form of nine fields needs it most.
 */
export function FieldInput(props: InputProps | TextareaProps) {
  const { label, name, hint, error, className, required, ...rest } = props;
  const hintId = hint ? `${name}-hint` : undefined;
  const errorId = error ? `${name}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="block font-display text-label-caps uppercase text-ink"
      >
        {label}
        {required ? (
          <span className="text-error" aria-hidden="true">
            {" *"}
          </span>
        ) : null}
      </label>

      {props.as === "textarea" ? (
        <textarea
          id={name}
          name={name}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(CONTROL, "mt-2 min-h-32 py-3")}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={name}
          name={name}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(CONTROL, "mt-2 h-12")}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

      {hint ? (
        <p id={hintId} className="mt-2 text-body-md text-ink-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="mt-2 text-body-md text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
