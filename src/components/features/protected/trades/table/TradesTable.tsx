import React from "react";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import CurrencyToCryptoPairConverter from "@/components/features/CurrencyToCryptoPairConverter";
import CurrencyToCountryFlagConverter from "@/components/features/CurrencyToCountryFlagConverter";
import { Text12 } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { IconArrowDown, IconArrowUp, IconEdit } from "@/components/ui/icon";

interface TableRowItemProps {
  type: "forex" | "crypto";
  symbol: string;
  entryPrice: string;
  currentPrice: string;
  pl: string;
  direction: "long" | "short";
  opened: string;
  executionMode: string;
  isOpen: boolean;
}

export default function TradesTable() {
  const rowItems: TableRowItemProps[] = [
    {
      type: "forex",
      symbol: "USD/AUD",
      entryPrice: "3934.43423$",
      currentPrice: "3432.234$",
      pl: "342.4324",
      direction: "long",
      opened: "22:02",
      executionMode: "Manual",
      isOpen: true,
    },
    {
      type: "forex",
      symbol: "JPY/AUD",
      entryPrice: "3934.43423$",
      currentPrice: "3432.234$",
      pl: "342.4324",
      direction: "long",
      opened: "22:02",
      executionMode: "Manual",
      isOpen: true,
    },
    {
      type: "forex",
      symbol: "USD/HKD",
      entryPrice: "3934.43423$",
      currentPrice: "3432.234$",
      pl: "342.4324",
      direction: "long",
      opened: "22:02",
      executionMode: "Manual",
      isOpen: true,
    },
    {
      type: "crypto",
      symbol: "BTC/USD",
      entryPrice: "3934.43423$",
      currentPrice: "3432.234$",
      pl: "342.4324",
      direction: "long",
      opened: "22:02",
      executionMode: "Manual",
      isOpen: false,
    },
    {
      type: "forex",
      symbol: "USD/JPY",
      entryPrice: "3934.43423$",
      currentPrice: "3432.234$",
      pl: "342.4324",
      direction: "short",
      opened: "22:02",
      executionMode: "Manual",
      isOpen: true,
    },
  ];

  return (
    <Table className="flex flex-col justify-start gap-5 self-stretch h-[520px] p-5 rounded-[16px] border border-white/5 bg-card-dashboard-main-gradient">
      <TableCaption>Trades</TableCaption>
      <TableHeader className="bg-table-header-gradient">
        <TableRow className="flex flex-[1_0_0]">
          <TableHead className="py-2 px-3 gap-2.5 flex-[1.5_0_0]">
            Symbol
          </TableHead>
          <TableHead className="py-2 px-3 gap-2.5 flex-[1_0_0]">
            Entry Price
          </TableHead>
          <TableHead className="py-2 px-3 gap-2.5 flex-[1_0_0]">
            Current Price
          </TableHead>
          <TableHead className="py-2 px-3 gap-2.5 flex-[1_0_0]">P&L</TableHead>
          <TableHead className="py-2 px-3 gap-2.5 flex-[1_0_0]">
            Direction
          </TableHead>
          <TableHead className="py-2 px-3 gap-2.5 flex-[1_0_0]">
            Time Opened
          </TableHead>
          <TableHead className="py-2 px-3 gap-2.5 flex-[1_0_0]">
            Execution Mode
          </TableHead>
          <TableHead className="py-2 px-3 gap-2.5 flex-[1.5_0_0]">
            Action
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rowItems.map((item, index) => (
          <TableRowItem {...item} key={index} />
        ))}
      </TableBody>
    </Table>
  );
}

const TableRowItem = ({
  type,
  symbol,
  entryPrice,
  currentPrice,
  pl,
  direction,
  opened,
  executionMode,
  isOpen,
}: TableRowItemProps) => {
  return (
    <TableRow className="flex flex-[1_0_0] items-center">
      <TableCell className="py-2 px-3 gap-2.5 flex-[1.5_0_0]">
        <div className="flex gap-1">
          {type === "crypto" ? (
            <CurrencyToCryptoPairConverter currency={symbol} size={16} />
          ) : (
            <CurrencyToCountryFlagConverter currency={symbol} size={16} />
          )}
          <Text12 className="font-[400] capitalize">{`${type}: ${symbol}`}</Text12>
        </div>
      </TableCell>
      <TableCell className="py-2 px-3 gap-2.5 flex-[1_0_0]">
        <Text12 className="font-[400]">{entryPrice}</Text12>
      </TableCell>
      <TableCell className="py-2 px-3 gap-2.5 flex-[1_0_0]">
        <Text12 className="font-[400]">{currentPrice}</Text12>
      </TableCell>
      <TableCell className="py-2 px-3 gap-2.5 flex-[1_0_0]">
        <Text12 className="font-[400] text-green">{pl}</Text12>
      </TableCell>
      <TableCell className="py-2 px-3 gap-2.5 flex-[1_0_0]">
        <div className="flex gap-1">
          <Text12
            className={cn(
              "font-[400] capitalize",
              direction === "long" ? "text-green" : "text-danger"
            )}
          >
            {direction}
            {direction === "long" ? " ↑" : " ↓"}
          </Text12>
        </div>
      </TableCell>
      <TableCell className="py-2 px-3 gap-2.5 flex-[1_0_0]">
        <Text12 className="font-[400]">{opened}</Text12>
      </TableCell>
      <TableCell className="py-2 px-3 gap-2.5 flex-[1_0_0]">
        <Text12 className="font-[400]">{executionMode}</Text12>
      </TableCell>
      <TableCell className="py-2 px-3 gap-2.5 flex-[1.5_0_0]">
        <div className="flex items-start gap-2.5 flex-[1_0_0]">
          <Button
            variant={isOpen === true ? "danger" : "green"}
            className="py-1.5 px-2.5 gap-1 flex-[1_0_0]"
          >
            {isOpen === true ? "Close Trade" : "Open Trade"}
          </Button>
          <Button variant="fancy" className="p-1.5 gap-1">
            <IconEdit width={20} height={20} />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
};
