import Image from "next/image";

import DashboardHeadBadge from "@/components/features/protected/dashboard/DashboardHeadBadge";
import DashboardAPLSlider from "@/components/features/protected/dashboard/ACP/DashboardAPLSlider";
import { IconPowerService } from "@/components/ui/icon";
import { Text16 } from "@/components/ui/typography";

import WinRateImage from "@/public/images/win-rate.png";

export default function DashboardAPL() {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-2.5 self-stretch py-3.5 px-3 rounded-[10px] bg-white/3 border border-white/2">
      <div className="flex flex-col items-start gap-2.5 shrink-0 self-stretch flex-[1_0_0]">
        <div className="flex items-center gap-2 self-stretch">
          <DashboardHeadBadge>
            <IconPowerService width={14} height={14} />
          </DashboardHeadBadge>
          <Text16>AI Power Level</Text16>
        </div>
        <DashboardAPLSlider />
      </div>
      <div className="relative self-stretch flex-[1_0_0] min-h-[56px] w-full">
        <Image src={WinRateImage} alt="win-rate" fill />
      </div>
    </div>
  );
}
