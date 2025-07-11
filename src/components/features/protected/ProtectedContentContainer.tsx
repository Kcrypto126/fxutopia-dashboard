import React from "react";

export default function ProtectedContentContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-5 self-stretch overflow-x-hidden">
      {children}
    </div>
  );
}
