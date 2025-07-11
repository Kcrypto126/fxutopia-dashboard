import React from "react";

import NavbarAccountSwitch from "@/components/features/protected/navbar/NavbarAccountSwitch";
import NavbarActions from "@/components/features/protected/navbar/NavbarActions";
import NavbarProfile from "@/components/features/protected/navbar/NavbarProfile";
import { Separator } from "@/components/ui/separator";
import { NavbarTitle } from "@/components/ui/typography";

export default function Navbar() {
  return (
    <div className="flex flex-end items-center gap-2 self-stretch select-none">
      <NavbarTitle className="flex-[1_0_0]">Today</NavbarTitle>
      <NavbarAccountSwitch />
      <Separator orientation="vertical" className="opacity-10" />
      <NavbarActions />
      <Separator orientation="vertical" className="opacity-10" />
      <NavbarProfile />
    </div>
  );
}
