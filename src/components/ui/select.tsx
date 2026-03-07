import React from "react";

interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export function Select({ children, ...props }: SelectProps) {
  return (
    <select
      {...props}
      className={`border rounded-md px-3 py-2 bg-background ${props.className || ""}`}
    >
      {children}
    </select>
  );
}