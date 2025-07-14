import React from "react";

import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableCell,
  TableBody,
} from "@/components/ui/table";
import { Text14 } from "@/components/ui/typography";
import { IconChevronDown } from "@/components/ui/icon";

export default function HomeTopPicksBody() {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>Symbol</TableHead>
          <TableHead>Last</TableHead>
          <TableHead>Change</TableHead>
          <TableHead>Change %</TableHead>
          <TableHead className="text-right"></TableHead>
        </TableRow>
      </TableHeader>
      <div className="flex items-center gap-1 p-1.5 self-stretch opacity-60">
        <Text14>Forex</Text14>
        <IconChevronDown width={16} height={16} />
      </div>
      <TableBody>
        <TableRow className="hover:bg-transparent">
          <TableCell>EUR/USD</TableCell>
          <TableCell>1.2345</TableCell>
          <TableCell>+0.0012</TableCell>
          <TableCell>+0.10%</TableCell>
          <TableCell className="text-right">view</TableCell>
        </TableRow>
      </TableBody>
      <div className="flex items-center gap-1 p-1.5 self-stretch opacity-60">
        <Text14>Crypto</Text14>
        <IconChevronDown width={16} height={16} />
      </div>
    </Table>
  );
}
