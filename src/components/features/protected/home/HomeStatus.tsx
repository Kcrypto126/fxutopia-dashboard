import React from "react";

import HomePortfolio from "@/components/features/protected/home/HomePortfolio";
import HomeTrades from "@/components/features/protected/home/HomeTrades";

export default function HomeStatus() {
  return (
    <div className="flex items-start gap-5 self-stretch">
      <HomePortfolio />
      <HomeTrades />
    </div>
  );
}
