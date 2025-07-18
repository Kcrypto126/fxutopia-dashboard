import React from "react";

import ProtectedContentContainer from "@/components/features/protected/ProtectedContentContainer";
import DashboardStatus from "@/components/features/protected/dashboard/status/DashboardStatus";
import DashboardWidget from "@/components/features/protected/dashboard/widget/DashboardWidget";

export default function Dashboard() {
  return (
    <ProtectedContentContainer className="sm:gap-10">
      <DashboardWidget />
      <DashboardStatus />
    </ProtectedContentContainer>
  );
}
