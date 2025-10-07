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

interface Step4Props {
  data: any;
  onChange: (data: any) => void;
  workArrangement: string;
}

export function Step4LocationShift({ data, onChange, workArrangement }: Step4Props) {
  const { workShifts, workModes, timezones, isLoading } = useMasterData();
  
  const handleChange = (field: string, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="workMode">Work Mode *</Label>
          <Select
            value={data.workMode}
            onValueChange={(value) => handleChange("workMode", value)}
            disabled={isLoading}
          >
            <SelectTrigger id="workMode" data-testid="select-work-mode">
              <SelectValue placeholder={isLoading ? "Loading..." : "Select work mode"} />
            </SelectTrigger>
            <SelectContent>
              {workModes.map((mode) => (
                <SelectItem key={mode.id} value={mode.name}>
                  {mode.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {data.workMode && data.workMode !== "remote" && (
          <>
            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={data.location || ""}
                onChange={(e) => handleChange("location", e.target.value)}
                placeholder="Enter location"
                data-testid="input-location"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="daysInOffice">Days in Office *</Label>
              <Input
                id="daysInOffice"
                type="number"
                min="1"
                max="7"
                value={data.daysInOffice || ""}
                onChange={(e) => handleChange("daysInOffice", parseInt(e.target.value) || "")}
                placeholder="Enter number of days"
                data-testid="input-days-in-office"
              />
            </div>
          </>
        )}

        <div className="space-y-2">
          <Label htmlFor="workShift">Work Shift *</Label>
          <Select
            value={data.workShift}
            onValueChange={(value) => handleChange("workShift", value)}
            disabled={isLoading}
          >
            <SelectTrigger id="workShift" data-testid="select-work-shift">
              <SelectValue placeholder={isLoading ? "Loading..." : "Select work shift"} />
            </SelectTrigger>
            <SelectContent>
              {workShifts.map((shift) => (
                <SelectItem key={shift.id} value={shift.name}>
                  {shift.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="preferredTimezone">Preferred Timezone</Label>
          <Select
            value={data.preferredTimezone}
            onValueChange={(value) => handleChange("preferredTimezone", value)}
            disabled={isLoading}
          >
            <SelectTrigger id="preferredTimezone" data-testid="select-timezone">
              <SelectValue placeholder={isLoading ? "Loading..." : "Select timezone"} />
            </SelectTrigger>
            <SelectContent>
              {timezones.map((tz) => (
                <SelectItem key={tz.id} value={tz.value}>
                  {tz.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
