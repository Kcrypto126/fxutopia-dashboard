import React from "react";

import TradesStatus from "./status/TradesStatus";

export default function TradesMetrics() {
  return (
    <div className="flex flex-col items-start gap-10 self-stretch">
      <TradesStatus />
    </div>
  );
}
