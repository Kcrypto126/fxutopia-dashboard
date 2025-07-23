import React from "react";

import ProtectedContentContainer from "../ProtectedContentContainer";
import SupportCards from "./SupportCards";
import SupportFAQ from "./SupportFAQ";

export default function Support() {
  return (
    <ProtectedContentContainer>
      <SupportCards />
      <SupportFAQ />
    </ProtectedContentContainer>
  );
}
