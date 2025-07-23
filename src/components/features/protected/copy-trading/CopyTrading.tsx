import React from "react";

import ProtectedContentContainer from "../ProtectedContentContainer";
import CopyTradingAccounts from "./accounts/CopyTradingAccounts";

export default function CopyTrading() {
  return (
    <ProtectedContentContainer className="sm:gap-10">
      <CopyTradingAccounts />
    </ProtectedContentContainer>
  );
}
