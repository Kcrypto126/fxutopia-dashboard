import React from "react";

import SidebarContent from "@/components/features/protected/sidebar/SidebarContent";
import SidebarHeader from "@/components/features/protected/sidebar/SidebarHeader";

export default function Sidebar() {
  return (
    <div className="flex flex-col items-start self-stretch shrink-0 w-[250px] select-none">
      <SidebarHeader />
      <SidebarContent />
    </div>
  );
}
