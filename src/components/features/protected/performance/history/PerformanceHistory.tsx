import React from "react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { IconFilter, IconSearch } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import PerformanceHistoryFilter from "./PerformanceHistoryFilter";

export default function PerformanceHistory() {
  return (
    <Tabs
      className="flex flex-col items-center gap-5 self-stretch p-5 rounded-[16px] border border-white/5 bg-card-dashboard-main-gradient"
      defaultValue="all"
    >
      <PerformanceHistoryFilter />
    </Tabs>
  );
}
