import React from "react";

import TradesDetailFilter from "./TradesDetailFilter";
import { Tabs } from "@/components/ui/tabs";
import TradesDetailContent from "./TradesDetailContent";

export default function TradesDetail() {
  return (
    <Tabs
      className="flex flex-col items-start gap-7.5 self-stretch"
      defaultValue="all"
    >
      <TradesDetailFilter />
      <TradesDetailContent />
    </Tabs>
  );
}
