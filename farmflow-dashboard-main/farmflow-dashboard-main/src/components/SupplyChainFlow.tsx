import { Sprout, Warehouse, Truck, Store, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supplyChainStages } from "@/data/agricultureData";

const iconMap: Record<string, React.ElementType> = {
  sprout: Sprout,
  warehouse: Warehouse,
  truck: Truck,
  store: Store,
};

const statusColor: Record<string, string> = {
  Good: "bg-success/15 text-success border-success/30",
  Delay: "bg-warning/15 text-warning border-warning/30",
  "Low Stock": "bg-delay/15 text-delay border-delay/30",
};

const SupplyChainFlow = () => (
  <Card>
    <CardHeader>
      <CardTitle className="text-lg">Supply Chain Flow</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        {supplyChainStages.map((stage, i) => {
          const Icon = iconMap[stage.icon];
          return (
            <div key={stage.name} className="flex items-center gap-3 flex-1">
              <div className="flex-1 border rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-medium text-sm">{stage.name}</span>
                </div>
                <p className="text-lg font-bold">{stage.quantity}</p>
                <div className="flex items-center justify-between mt-2">
                  <Badge variant="outline" className={statusColor[stage.status]}>{stage.status}</Badge>
                  <span className="text-xs text-muted-foreground">{stage.updated}</span>
                </div>
              </div>
              {i < supplyChainStages.length - 1 && (
                <ArrowRight className="h-5 w-5 text-muted-foreground hidden md:block shrink-0" />
              )}
            </div>
          );
        })}
      </div>
    </CardContent>
  </Card>
);

export default SupplyChainFlow;
