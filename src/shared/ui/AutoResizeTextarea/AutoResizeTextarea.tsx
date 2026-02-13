import { FC, useEffect, useRef, TextareaHTMLAttributes } from "react";
import styles from "./AutoResizeTextarea.module.scss";
import clsx from "clsx";

interface AutoResizeTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}

export const AutoResizeTextarea: FC<AutoResizeTextareaProps> = ({
  className,
  value,
  onChange,
  ...props
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [value]);

  return (
    <textarea
      ref={textareaRef}
      className={clsx(styles.autoResizeTextarea, className)}
      value={value}
      onChange={onChange}
      rows={1}
      {...props}
    />
  );
};