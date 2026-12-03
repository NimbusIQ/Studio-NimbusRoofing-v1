import React, { useState } from "react";
import { NimbusRoofingSite } from "./components/roofing/NimbusRoofingSite";
import { GhostConsoleOS } from "./components/sovereign/GhostConsoleOS";
import { NimbusEmbeddedWidget } from "./components/widget/NimbusEmbeddedWidget";

export default function App() {
  const [activeMode, setActiveMode] = useState<"roofing" | "ghost_console">("roofing");
  const [consoleInitialTab, setConsoleInitialTab] = useState<
    "command" | "claimcore" | "satcalc" | "storm" | "swarm"
  >("command");

  const handleOpenGhostConsole = (
    tab: "command" | "claimcore" | "satcalc" | "storm" | "swarm" = "command"
  ) => {
    setConsoleInitialTab(tab);
    setActiveMode("ghost_console");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
      {activeMode === "roofing" ? (
        <NimbusRoofingSite onOpenGhostConsole={handleOpenGhostConsole} />
      ) : (
        <GhostConsoleOS
          initialTab={consoleInitialTab}
          onBackToRoofingSite={() => {
            setActiveMode("roofing");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      )}

      {/* Embedded Drop-In Lead Agent Widget (nimbus_agent_widget.html live instance) */}
      <NimbusEmbeddedWidget />
    </div>
  );
}
