import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { recentRecords } from "@/data/agricultureData";

const statusStyle: Record<string, string> = {
  Delivered: "bg-success/15 text-success border-success/30",
  "In Transit": "bg-warning/15 text-warning border-warning/30",
  Delayed: "bg-delay/15 text-delay border-delay/30",
};

const RecordsTable = () => (
  <Card>
    <CardHeader>
      <CardTitle className="text-lg">Recent Supply Records</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Crop Name</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Transport Status</TableHead>
              <TableHead>Market Price</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentRecords.map((r, i) => (
              <TableRow key={i} className="hover:bg-muted/50 transition-colors">
                <TableCell className="font-medium">{r.crop}</TableCell>
                <TableCell>{r.region}</TableCell>
                <TableCell>{r.quantity}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={statusStyle[r.status]}>{r.status}</Badge>
                </TableCell>
                <TableCell>{r.price}</TableCell>
                <TableCell className="text-muted-foreground">{r.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </CardContent>
  </Card>
);

export default RecordsTable;
