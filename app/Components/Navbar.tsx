"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import React from "react";
import { github } from "../utils/Icons";
import ThemeDropdown from "./ThemeDropdown/ThemeDropdown";
import SearchDialog from "./SearchDialog/SearchDialog";

function Navbar() {
  const router = useRouter();

  return (
    <div className="w-full py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
      <div className="w-full sm:w-auto">
        <SearchDialog />
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <ThemeDropdown />
        <Button
          className="source-code-btn flex items-center gap-2"
          onClick={() => {
            router.push("https://github.com/MrLaggingMan999ms/weather-app");
          }}
        >
          {github} Source Code
        </Button>
      </div>
    </div>
  );
}

export default Navbar;
