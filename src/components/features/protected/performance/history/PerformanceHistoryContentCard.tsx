"use client";

import React from "react";
import CurrencyToCryptoPairConverter from "@/components/features/CurrencyToCryptoPairConverter";
import { Text16 } from "@/components/ui/typography";

export default function PerformanceHistoryContentCard() {
  return (
    <div className="flex flex-col items-start gap-2.5 shadow-subtle">
      <div className="flex items-center gap-2.5">
        <CurrencyToCryptoPairConverter currency="BTC/USD" />
        <Text16>BTC/USD</Text16>
      </div>
    </div>
  );
}
