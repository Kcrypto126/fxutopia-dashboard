"use client";

import React, { useState } from "react";

import NavbarSwitchContainer from "@/components/features/protected/navbar/NavbarSwitchContainer";
import NavbarSwitchToggleItem from "@/components/features/protected/navbar/NavbarSwitchToggleItem";

export default function HomeNewsSwitch() {
  const [activeTab, setActiveTab] = useState("top");

  return (
    <NavbarSwitchContainer>
      <NavbarSwitchToggleItem
        isActive={activeTab === "top"}
        onClick={() => setActiveTab("top")}
      >
        Top
      </NavbarSwitchToggleItem>
      <NavbarSwitchToggleItem
        isActive={activeTab === "latest"}
        onClick={() => setActiveTab("latest")}
      >
        Latest
      </NavbarSwitchToggleItem>
    </NavbarSwitchContainer>
  );
}
