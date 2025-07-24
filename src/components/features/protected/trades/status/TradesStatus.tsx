import React from "react";

import TradesStatusOT from "./TradesStatusOT";
import TradesStatusUP from "./TradesStatusUP";
import TradesStatusRE from "./TradesStatusRE";

export default function TradesStatus() {
  return (
    <div className="flex items-center gap-5 self-stretch">
      <TradesStatusOT />
      <TradesStatusUP />
      <TradesStatusRE />
    </div>
  );
}
