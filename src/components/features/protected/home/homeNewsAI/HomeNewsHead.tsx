import React from "react";

import HomeNewsSwitch from "@/components/features/protected/home/homeNewsAI/HomeNewsSwitch";

import { Input } from "@/components/ui/input";
import { Text18 } from "@/components/ui/typography";
import { IconSearch } from "@/components/ui/icon";

export default function HomeNewsHead() {
  return (
    <div className="flex justify-center items-center gap-2.5 self-stretch">
      <Text18 className="flex-[1_0_0] shrink-0">News and Market Impact</Text18>
      <HomeNewsSwitch />
      <Input
        placeholder="Search..."
        className="px-3 py-1 gap-1 border-none w-[260px] h-full"
        icon={<IconSearch height={20} width={20} />}
      />
    </div>
  );
}
