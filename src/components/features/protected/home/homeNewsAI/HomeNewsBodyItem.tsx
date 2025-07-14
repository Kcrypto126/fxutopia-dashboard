import React from "react";

import { US, AU } from "country-flag-icons/react/1x1";
import { Text14, Text16 } from "@/components/ui/typography";
import { IconCircle, IconChevronRight } from "@/components/ui/icon";

export default function HomeNewsBodyItem() {
  return (
    <div className="flex items-center gap-1.5 self-stretch">
      <div className="flex flex-col items-start gap-1.5 flex-[1_0_0]">
        <div className="flex items-center gap-2.5 self-stretch">
          <div className="flex items-center gap-[5px]">
            <div className="w-4 h-4 relative">
              <US className="w-3 h-3 absolute top-0 left-0 rounded-full" />
              <AU className="w-3 h-3 absolute bottom-0 right-0 rounded-full" />
            </div>
            <Text14 className="text-white/40">5 minutes ago</Text14>
            <IconCircle width={2} height={2} />
            <Text14 className="text-white/40">2 min read</Text14>
            <IconCircle width={2} height={2} />
            <Text14>TradingView</Text14>
          </div>
        </div>
        <Text16>
          AUD/USD: Australian Dollar Strengthens Amid Optimism Over China’s
          Economic Recovery
        </Text16>
      </div>
      <IconChevronRight width={20} height={20} />
    </div>
  );
}
