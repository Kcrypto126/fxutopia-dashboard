import React from "react";
import Image from "next/image";

import LandingUptrendImage from "@/public/images/landing-uptrend.png";

export default function HomeUptrendImage({ size = 40 }: { size?: number }) {
  return (
    <div className={`relative w-[${size}px] h-[${size}px]`}>
      <div className="absolute inset-0 rounded-full blur-[6.15px] bg-gray-300">
        <Image src={LandingUptrendImage} alt="" priority fill />
      </div>
      <Image
        src={LandingUptrendImage}
        alt="Fxee"
        priority
        className="relative rounded-full"
      />
    </div>
  );
}
