import React from "react";

import { cn } from "@/lib/utils";

export default function ProtectedCardContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-5 p-5 flex-[1_0_0] rounded-[16px] border border-white/5 overflow-hidden",
        className
      )}
    >
      {children}
    </div>
  );
}
