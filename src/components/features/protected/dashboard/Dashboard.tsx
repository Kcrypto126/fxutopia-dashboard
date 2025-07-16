import React from "react";

import ProtectedContentContainer from "@/components/features/protected/ProtectedContentContainer";
import DashboardStatus from "@/components/features/protected/dashboard/dashboardStatus/DashboardStatus";

export default function Dashboard() {
  return (
    <ProtectedContentContainer className="sm:gap-10">
      <DashboardStatus />
    </ProtectedContentContainer>
  );
}
