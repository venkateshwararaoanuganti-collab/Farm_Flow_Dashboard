import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { regions, cropTypes, timePeriods } from "@/data/agricultureData";

interface Props {
  region: string;
  crop: string;
  period: string;
  onRegionChange: (v: string) => void;
  onCropChange: (v: string) => void;
  onPeriodChange: (v: string) => void;
}

const DashboardFilters = ({ region, crop, period, onRegionChange, onCropChange, onPeriodChange }: Props) => (
  <div className="flex flex-wrap gap-3">
    <Select value={region} onValueChange={onRegionChange}>
      <SelectTrigger className="w-[180px]"><SelectValue placeholder="Region" /></SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Regions</SelectItem>
        {regions.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
      </SelectContent>
    </Select>
    <Select value={crop} onValueChange={onCropChange}>
      <SelectTrigger className="w-[180px]"><SelectValue placeholder="Crop Type" /></SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Crops</SelectItem>
        {cropTypes.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
      </SelectContent>
    </Select>
    <Select value={period} onValueChange={onPeriodChange}>
      <SelectTrigger className="w-[160px]"><SelectValue placeholder="Time Period" /></SelectTrigger>
      <SelectContent>
        {timePeriods.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
      </SelectContent>
    </Select>
  </div>
);

export default DashboardFilters;
