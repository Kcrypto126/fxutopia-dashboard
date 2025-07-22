import React from "react";

import AIEngineStatusTGSHead from "./AIEngineStatusTGSHead";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IconCustomGoal, IconBestTrade } from "@/components/ui/icon";
import { Text12, Text14, Text16 } from "@/components/ui/typography";
import { Slider } from "@/components/ui/slider";
import AIEngineStatusTGSSlider from "./AIEngineStatusTGSSlider";
import AIEngineStatusTGSDetail from "./AIEngineStatusTGSDetail";

export default function AIEngineStatusTGS() {
  return (
    <div className="flex flex-col items-center gap-4 p-5 flex-[1_0_0] self-stretch rounded-[16px] border border-white/5 bg-card-green-gradient">
      <AIEngineStatusTGSHead />
      <Tabs defaultValue="best_trade" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="custom_goal">
            <IconCustomGoal width={20} height={20} />
            Custom Goal
          </TabsTrigger>
          <TabsTrigger value="best_trade">
            <IconBestTrade width={20} height={20} />
            Best Trade
          </TabsTrigger>
        </TabsList>
        <TabsContent value="custom_goal">
          <div>Custom Goal</div>
        </TabsContent>
        <TabsContent value="best_trade" className="flex flex-col gap-4">
          <div className="flex items-center gap-4 self-stretch">
            <AIEngineStatusTGSSlider title="Profit Target" value={5000} />
            <AIEngineStatusTGSSlider
              title="Maximum Risk"
              value={5000}
              color="danger"
            />
          </div>
          <div className="flex items-center gap-1 self-stretch">
            <AIEngineStatusTGSDetail
              title="Protentional Profit"
              value="$5,000.00"
            />
            <AIEngineStatusTGSDetail
              title="Maximum Loss"
              value="$2,000.00"
              className="text-danger"
            />
            <AIEngineStatusTGSDetail
              title="Risk/Reward"
              value="1:2.50"
              className="bg-picton-blue text-transparent bg-clip-text"
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
