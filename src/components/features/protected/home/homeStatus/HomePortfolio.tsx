import React from "react";
import Image from "next/image";

import ProtectedCardContainer from "@/components/features/protected/ProtectedCardContainer";
import HomeTotalPortfolio from "@/components/features/protected/home/homeStatus/HomeTotalPortfolio";
import { Button } from "@/components/ui/button";
import { IconAIMagic } from "@/components/ui/icon";

export default function HomePortfolio() {
  return (
    <ProtectedCardContainer className="w-full db:max-w-[397px] bg-card-dark-gradient shadow-subtle">
      <div className="flex justify-between items-start self-stretch">
        <HomeTotalPortfolio />
        <Button
          variant="fancy"
          className="bg-popular-gradient border-transparent shadow-none hover:opacity-80 hover:bg-popular-gradient sm:flex hidden"
        >
          <IconAIMagic />
          Start AI Trading
        </Button>
      </div>
      <div className="relative w-full h-full">
        <Image
          src="/images/portfolio.png"
          alt="portfolio"
          fill
          className="object-contain"
        />
      </div>
    </ProtectedCardContainer>
  );
}
