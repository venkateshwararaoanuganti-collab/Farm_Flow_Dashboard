import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
} from "recharts";
import { productionByRegion, supplyVsDemand, transportDelayData, yieldGrowth } from "@/data/agricultureData";

const ChartsSection = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
    {/* Crop Production by Region */}
    <Card>
      <CardHeader><CardTitle className="text-base">Crop Production by Region</CardTitle></CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={productionByRegion}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(40,15%,88%)" />
            <XAxis dataKey="region" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="rice" fill="hsl(142,45%,32%)" radius={[2,2,0,0]} />
            <Bar dataKey="wheat" fill="hsl(38,92%,50%)" radius={[2,2,0,0]} />
            <Bar dataKey="corn" fill="hsl(30,60%,50%)" radius={[2,2,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>

    {/* Supply vs Demand */}
    <Card>
      <CardHeader><CardTitle className="text-base">Supply vs Demand</CardTitle></CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={supplyVsDemand}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(40,15%,88%)" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="supply" stroke="hsl(142,45%,32%)" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="demand" stroke="hsl(0,65%,51%)" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>

    {/* Transport Delay */}
    <Card>
      <CardHeader><CardTitle className="text-base">Transportation Delay Analysis</CardTitle></CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={transportDelayData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
              {transportDelayData.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>

    {/* Yield Growth */}
    <Card>
      <CardHeader><CardTitle className="text-base">Yield Growth Percentage</CardTitle></CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={yieldGrowth}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(40,15%,88%)" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Area type="monotone" dataKey="yield" stroke="hsl(142,45%,32%)" fill="hsl(142,45%,32%)" fillOpacity={0.15} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  </div>
);

export default ChartsSection;
