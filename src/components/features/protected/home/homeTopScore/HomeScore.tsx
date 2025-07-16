import React from "react";

import ProtectedCardContainer from "@/components/features/protected/ProtectedCardContainer";
import HomeScorePie from "@/components/features/protected/home/homeTopScore/HomeScorePie";
import { Text18 } from "@/components/ui/typography";

export default function HomeScore() {
  return (
    <ProtectedCardContainer className="bg-card-main-gradient max-w-[397px] h-[471px] flex flex-col items-center">
      <div className="flex flex-col self-stretch gap-2">
        <Text18>Consistency Score</Text18>
      </div>
      <HomeScorePie score={77} />
    </ProtectedCardContainer>
  );
}
