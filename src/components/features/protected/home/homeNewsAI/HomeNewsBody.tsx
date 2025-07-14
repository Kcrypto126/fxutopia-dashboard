import React from "react";

import HomeNewsBodyItem from "@/components/features/protected/home/homeNewsAI/HomeNewsBodyItem";
import { Separator } from "@/components/ui/separator";

export default function HomeNewsBody() {
  return (
    <div className="flex flex-col items-start self-stretch py-2.5 gap-5 overflow-y-scroll homeNewsScrollbar">
      <HomeNewsBodyItem />
      <Separator className="bg-white/10" />
      <HomeNewsBodyItem />
      <Separator className="bg-white/10" />
      <HomeNewsBodyItem />
      <Separator className="bg-white/10" />
      <HomeNewsBodyItem />
      <Separator className="bg-white/10" />
      <HomeNewsBodyItem />
      <Separator className="bg-white/10" />
      <HomeNewsBodyItem />
    </div>
  );
}
