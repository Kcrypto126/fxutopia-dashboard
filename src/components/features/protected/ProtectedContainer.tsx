import React from "react";

import Navbar from "@/components/features/protected/navbar/Navbar";

export default function ProtectedContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start shrink-0 gap-5 self-stretch flex-[1_0_0] p-6 rounded-[20px] border border-white/4 bg-white/2 backdrop-blur-[7px] overflow-x-hidden">
      <Navbar />
      {children}
    </div>
  );
}
