import React from "react";

import PerformanceHistoryContentCard from "./PerformanceHistoryContentCard";
import { TabsContent } from "@/components/ui/tabs";

export default function PerformanceHistoryContent() {
  return (
    <TabsContent
      value="all"
      className="grid grid-cols-3 items-start gap-[20px_40px] self-stretch"
    >
      <PerformanceHistoryContentCard />
    </TabsContent>
  );
}
