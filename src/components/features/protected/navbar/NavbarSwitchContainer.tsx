import React from "react";

export default function NavbarSwitchContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex justify-center items-center gap-2 px-[5px] py-[4px] rounded-[10px] bg-dark-gradient shrink-0">
      {children}
    </div>
  );
}
