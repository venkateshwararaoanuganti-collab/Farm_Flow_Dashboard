import { useState } from "react";
import { Sprout } from "lucide-react";
import SummaryCards from "@/components/SummaryCards";
import SupplyChainFlow from "@/components/SupplyChainFlow";
import ChartsSection from "@/components/ChartsSection";
import DashboardFilters from "@/components/DashboardFilters";
import RecordsTable from "@/components/RecordsTable";

const Index = () => {
  const [region, setRegion] = useState("all");
  const [crop, setCrop] = useState("all");
  const [period, setPeriod] = useState("Monthly");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
            <Sprout className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">Agricultural Supply Chain Analytics</h1>
            <p className="text-xs text-muted-foreground">Farm → Storage → Transport → Market</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Filters */}
        <DashboardFilters
          region={region} crop={crop} period={period}
          onRegionChange={setRegion} onCropChange={setCrop} onPeriodChange={setPeriod}
        />

        {/* Summary */}
        <SummaryCards />

        {/* Supply Chain Flow */}
        <SupplyChainFlow />

        {/* Charts */}
        <ChartsSection />

        {/* Table */}
        <RecordsTable />
      </main>

      <footer className="border-t py-4 text-center text-xs text-muted-foreground">
        Agricultural Supply Chain Analytics Dashboard — Student Project © 2024
      </footer>
    </div>
  );
};

export default Index;
