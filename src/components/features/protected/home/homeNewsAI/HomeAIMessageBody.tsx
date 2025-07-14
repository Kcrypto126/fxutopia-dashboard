import React from "react";

import HomeAIMessageBodyIcon from "@/components/features/protected/home/homeNewsAI/HomeAIMessageBodyIcon";
import HomeAIMessageBodyItem from "./HomeAIMessageBodyItem";

export default function HomeAIMessageBody() {
  return (
    <div className="flex flex-col items-start gap-5 self-stretch overflow-y-scroll homeAI-scrollbar max-h-[190px]">
      <div className="flex items-center gap-2 self-stretch">
        <HomeAIMessageBodyIcon />
        <HomeAIMessageBodyItem />
      </div>
      <div className="flex items-center gap-2 self-stretch">
        <HomeAIMessageBodyIcon />
        <HomeAIMessageBodyItem />
      </div>
      <div className="flex items-center gap-2 self-stretch">
        <HomeAIMessageBodyIcon />
        <HomeAIMessageBodyItem />
      </div>
    </div>
  );
}
