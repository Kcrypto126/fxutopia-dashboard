import React from "react";

import { Text16 } from "@/components/ui/typography";

export default function DashboardStatusDetailCardHead({
  title,
  icon,
}: {
  title: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 self-stretch">
      <div className="flex items-center justify-center p-[7px] rounded-[7px] bg-button-grey-gradient">
        {icon}
      </div>
      <Text16>{title}</Text16>
    </div>
  );
}
