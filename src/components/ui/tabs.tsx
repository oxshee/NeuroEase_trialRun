import React, { createContext, useContext } from "react";

/* ------------------ Context ------------------ */

interface TabsContextType {
  value: string;
  onValueChange: (value: string) => void;
}

const TabsContext = createContext<TabsContextType | null>(null);

function useTabs() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("Tabs components must be used inside <Tabs>");
  }
  return context;
}

/* ------------------ Tabs Root ------------------ */

interface TabsProps {
  value: string;
  onValueChange: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  value,
  onValueChange,
  children,
  className = "",
}) => {
  return (
    <TabsContext.Provider value={{ value, onValueChange }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
};

/* ------------------ TabsList ------------------ */

interface TabsListProps {
  children: React.ReactNode;
  className?: string;
}

export const TabsList: React.FC<TabsListProps> = ({
  children,
  className = "",
}) => {
  return <div className={className}>{children}</div>;
};

/* ------------------ TabsTrigger ------------------ */

interface TabsTriggerProps {
  value: string;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export const TabsTrigger: React.FC<TabsTriggerProps> = ({
  value,
  children,
  className = "",
  disabled = false,
}) => {
  const { value: activeValue, onValueChange } = useTabs();

  const isActive = activeValue === value;

  return (
    <button
      onClick={() => !disabled && onValueChange(value)}
      disabled={disabled}
      className={`
        px-3 py-2 text-sm rounded-md transition
        ${isActive ? "bg-blue-500 text-white" : "bg-transparent text-muted-foreground"}
        ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

/* ------------------ TabsContent ------------------ */

interface TabsContentProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export const TabsContent: React.FC<TabsContentProps> = ({
  value,
  children,
  className = "",
}) => {
  const { value: activeValue } = useTabs();

  if (activeValue !== value) return null;

  return <div className={className}>{children}</div>;
};