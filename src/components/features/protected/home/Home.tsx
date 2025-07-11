import React from "react";

import ProtectedContentContainer from "@/components/features/protected/ProtectedContentContainer";
import HomeStatus from "@/components/features/protected/home/HomeStatus";

export default function Home() {
  return (
    <ProtectedContentContainer>
      <HomeStatus />
      <div className="flex items-start gap-5 self-stretch">
        
      </div>
    </ProtectedContentContainer>
  );
}
