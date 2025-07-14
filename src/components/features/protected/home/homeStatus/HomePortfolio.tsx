import React from "react";
import Image from "next/image";

import ProtectedCardContainer from "@/components/features/protected/ProtectedCardContainer";
import HomeTotalPortfolio from "@/components/features/protected/home/homeStatus/HomeTotalPortfolio";
import { Button } from "@/components/ui/button";
import { IconAIMagic } from "@/components/ui/icon";

export default function HomePortfolio() {
  return (
    <ProtectedCardContainer className="w-full max-w-[397px] bg-card-dark-gradient shadow-subtle">
      <div className="flex justify-between items-start self-stretch">
        <HomeTotalPortfolio />
        <Button
          variant="fancy"
          className="bg-popular-gradient border-transparent shadow-none hover:opacity-80 hover:bg-popular-gradient"
        >
          <IconAIMagic />
          Start AI Trading
        </Button>
      </div>
      <Image
        src="/images/portfolio.png"
        alt="portfolio"
        width={397}
        height={160}
        className="w-full h-full object-cover select-none"
      />
    </ProtectedCardContainer>
  );
}
