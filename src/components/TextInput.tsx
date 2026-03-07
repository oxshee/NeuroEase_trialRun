import React, { useRef, useEffect } from 'react';

interface TextInputProps {
  value?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const TextInput: React.FC<TextInputProps> = ({
  value = "",
  onChange,
  disabled
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize logic
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [value]);

  return (
    <textarea
      ref={textareaRef}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      placeholder="Paste or type your text here..."
      rows={6}
      className="
        w-full
        min-h-[180px]
        p-6
        text-lg
        leading-relaxed
        bg-muted/30
        border-none
        rounded-2xl
        shadow-sm
        focus:outline-none
        focus:ring-2
        focus:ring-primary
        resize-none
        overflow-hidden
        transition-all
        duration-200
      "
    />
  );
};

export default TextInput;