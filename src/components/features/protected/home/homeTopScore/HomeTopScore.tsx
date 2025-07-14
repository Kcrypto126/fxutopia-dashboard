import React from "react";

import HomeTopPicks from "@/components/features/protected/home/homeTopScore/HomeTopPicks";

export default function HomeTopScore() {
  return (
    <div className="flex items-start gap-5 self-stretch">
      <HomeTopPicks />
    </div>
  );
}
