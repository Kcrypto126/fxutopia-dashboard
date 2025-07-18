import React from "react";

import DashboardStatusCardTE from "@/components/features/protected/dashboard/status/statusCards/DashboardStatusCardTE";
import DashboardStatusCardPT from "@/components/features/protected/dashboard/status/statusCards/DashboardStatusCardPT";
import DashboardStatusCardWP from "@/components/features/protected/dashboard/status/statusCards/DashboardStatusCardWP";
import DashboardStatusCardMV from "@/components/features/protected/dashboard/status/statusCards/DashboardStatusCardMV";

export default function DashboardStatusCards() {
  return (
    <div className="flex items-center gap-3.5 self-stretch">
      <DashboardStatusCardTE />
      <DashboardStatusCardPT />
      <DashboardStatusCardWP />
      <DashboardStatusCardMV />
    </div>
  );
}
