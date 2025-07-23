import React from "react";
import { Button } from "@/components/ui/button";
import { Text24 } from "@/components/ui/typography";

export default function CopyTradingAccounts() {
  return (
    <div className="flex justify-center items-start gap-4.5 self-stretch">
      <div className="flex flex-col items-center gap-4 flex-[1_0_0] p-6 rounded-[16px] border border-white/3 bg-dark-radial-gradient">
        <div className="flex flex-col items-center gap-5 self-stretch">
          <div className="flex flex-col items-center gap-2.5 self-stretch">
            <Text24 className="self-stretch text-center">
              Broker Backed Simulation Account
            </Text24>
            <Text24 className="self-stretch text-center">$199/month</Text24>
          </div>
          <Button></Button>
        </div>
      </div>
    </div>
  );
}
