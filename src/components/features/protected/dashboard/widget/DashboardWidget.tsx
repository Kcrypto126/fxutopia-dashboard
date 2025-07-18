import React from "react";

import TradingViewWidget from "@/components/features/TradingViewWidget";

export default function DashboardWidget() {
  return (
    <div className="flex items-start gap-5 self-stretch">
      <TradingViewWidget />
    </div>
  );
}
