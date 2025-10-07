import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMasterData } from "@/hooks/use-master-data";

interface Step3Props {
  data: any;
  onChange: (data: any) => void;
}

export function Step3ProjectClient({ data, onChange }: Step3Props) {
  const { businessUnits, isLoading } = useMasterData();
  
  const handleChange = (field: string, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="projectName">Project Name *</Label>
          <Input
            id="projectName"
            value={data.projectName || ""}
            onChange={(e) => handleChange("projectName", e.target.value)}
            placeholder="Enter project name"
            data-testid="input-project-name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="clientName">Client Name *</Label>
          <Input
            id="clientName"
            value={data.clientName || ""}
            onChange={(e) => handleChange("clientName", e.target.value)}
            placeholder="Enter client name"
            data-testid="input-client-name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="businessUnit">Business Unit *</Label>
          <Select
            value={data.businessUnit}
            onValueChange={(value) => handleChange("businessUnit", value)}
            disabled={isLoading}
          >
            <SelectTrigger id="businessUnit" data-testid="select-business-unit">
              <SelectValue placeholder={isLoading ? "Loading..." : "Select business unit"} />
            </SelectTrigger>
            <SelectContent>
              {businessUnits.map((unit) => (
                <SelectItem key={unit.id} value={unit.name}>
                  {unit.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="projectLocation">Project Location</Label>
          <Input
            id="projectLocation"
            value={data.projectLocation || ""}
            onChange={(e) => handleChange("projectLocation", e.target.value)}
            placeholder="Enter project location"
            data-testid="input-project-location"
          />
        </div>
      </div>
    </div>
  );
}
