import React from "react";

import ProtectedContentContainer from "../ProtectedContentContainer";
import SupportCard from "./SupportCard";

export default function Support() {
  return (
    <ProtectedContentContainer>
      <div className="flex items-start gap-5 self-stretch">
        <SupportCard />
        <SupportCard />
        <SupportCard />
      </div>
    </ProtectedContentContainer>
  );
}
