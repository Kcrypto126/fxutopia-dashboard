import React from "react";
import Image from "next/image";

import LandingUptrendImage from "@/public/images/landing-uptrend.png";

export default function HomeUptrendImage() {
  return (
    <div className="flex flex-col items-center justify-center w-[54px] h-[54px]">
      <div className="relative w-[40px] h-[40px]">
        <div className="absolute inset-0 rounded-full blur-[6.15px] bg-gray-300">
          <Image
            src={LandingUptrendImage}
            alt=""
            priority
            className="w-full h-full"
          />
        </div>
        <Image
          src={LandingUptrendImage}
          alt="Fxee"
          priority
          className="relative w-full h-full rounded-full"
        />
      </div>
    </div>
  );
}
