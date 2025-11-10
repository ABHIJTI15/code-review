import { useState } from "react";
import { ScanConfigPanel } from "../ScanConfigPanel";

export default function ScanConfigPanelExample() {
  const [language, setLanguage] = useState<"python" | "javascript">("python");

  return (
    <div className="p-4 max-w-md">
      <ScanConfigPanel
        language={language}
        onLanguageChange={setLanguage}
        onScan={() => console.log("Starting scan...")}
      />
    </div>
  );
}
