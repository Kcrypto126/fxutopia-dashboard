import React from "react";

import SidebarContent from "@/components/features/protected/sidebar/SidebarContent";
import SidebarHeader from "@/components/features/protected/sidebar/SidebarHeader";

export default function Sidebar() {
  return (
    <div className="w-[250px] h-full">
      <div className="flex flex-col items-start self-stretch shrink-0 select-none fixed h-full">
        <SidebarHeader />
        <SidebarContent />
      </div>
    </div>
  );
}
