// src/components/ui/HorizontalScroll.tsx

import { ReactNode } from "react";

type HorizontalScrollProps = {
  children: ReactNode;
  minWidth?: string;
};

export function HorizontalScroll({
  children,
  minWidth = "1100px",
}: HorizontalScrollProps) {
  return (
    <div className="w-full overflow-x-auto pb-3 elevate-scrollbar">
      <div style={{ minWidth }} className="w-full">
        {children}
      </div>
    </div>
  );
}
