import React from "react";

import DashboardStatusCardTE from "@/components/features/protected/dashboard/dashboardStatus/dashboardStatusCards/DashboardStatusCardTE";
import DashboardStatusCardPT from "@/components/features/protected/dashboard/dashboardStatus/dashboardStatusCards/DashboardStatusCardPT";
import DashboardStatusCardWP from "@/components/features/protected/dashboard/dashboardStatus/dashboardStatusCards/DashboardStatusCardWP";
import DashboardStatusCardMV from "@/components/features/protected/dashboard/dashboardStatus/dashboardStatusCards/DashboardStatusCardMV";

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
