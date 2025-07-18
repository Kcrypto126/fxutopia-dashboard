import React from "react";

import DashboardStatusDetailPT from "./DashboardStatusDetailPT";
import DashboardStatusDetailTA from "./DashboardStatusDetailTA";

export default function DashboardStatusDetail() {
  return (
    <div className="flex items-start gap-3.5 self-stretch">
      <DashboardStatusDetailPT />
      <DashboardStatusDetailTA />
    </div>
  );
}
