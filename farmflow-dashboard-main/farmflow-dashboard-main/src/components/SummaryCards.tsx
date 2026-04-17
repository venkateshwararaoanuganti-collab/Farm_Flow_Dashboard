import { Sprout, TrendingUp, Clock, BarChart3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { summaryCards } from "@/data/agricultureData";

const cards = [
  { label: "Total Crop Production", icon: Sprout, data: summaryCards.totalProduction, color: "text-primary" },
  { label: "Supply Efficiency", icon: TrendingUp, data: summaryCards.supplyEfficiency, color: "text-success" },
  { label: "Transportation Delay", icon: Clock, data: summaryCards.transportDelay, color: "text-warning" },
  { label: "Market Demand Level", icon: BarChart3, data: summaryCards.marketDemand, color: "text-accent" },
];

const SummaryCards = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {cards.map((c) => (
      <Card key={c.label} className="hover:shadow-md transition-shadow">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">{c.label}</span>
            <c.icon className={`h-5 w-5 ${c.color}`} />
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold">{c.data.value}{c.data.unit && <span className="text-base font-normal text-muted-foreground ml-1">{c.data.unit}</span>}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">{c.data.change} from last period</p>
        </CardContent>
      </Card>
    ))}
  </div>
);

export default SummaryCards;
