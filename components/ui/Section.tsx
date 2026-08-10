import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  as?: "section" | "div" | "header" | "footer";
}

export default function Section({
  children,
  className,
  as: Component = "section",
  ...props
}: SectionProps) {
  return (
    <Component
      className={cn("py-12 md:py-20 lg:py-28 overflow-hidden relative", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
