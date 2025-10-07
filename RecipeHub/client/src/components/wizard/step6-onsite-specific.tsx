import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMasterData } from "@/hooks/use-master-data";

interface Step6Props {
  data: any;
  onChange: (data: any) => void;
}

export function Step6OnsiteSpecific({ data, onChange }: Step6Props) {
  const { workShifts, workModes, timezones, isLoading } = useMasterData();
  
  const handleChange = (field: string, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="onsiteWorkMode">Onsite Work Mode *</Label>
          <Select
            value={data.onsiteWorkMode}
            onValueChange={(value) => handleChange("onsiteWorkMode", value)}
            disabled={isLoading}
          >
            <SelectTrigger id="onsiteWorkMode" data-testid="select-onsite-work-mode">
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

        {data.onsiteWorkMode && data.onsiteWorkMode !== "remote" && (
          <>
            <div className="space-y-2">
              <Label htmlFor="onsiteLocation">Onsite Location *</Label>
              <Input
                id="onsiteLocation"
                value={data.onsiteLocation || ""}
                onChange={(e) => handleChange("onsiteLocation", e.target.value)}
                placeholder="Enter onsite location"
                data-testid="input-onsite-location"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="onsiteDaysInOffice">Days in Office *</Label>
              <Input
                id="onsiteDaysInOffice"
                type="number"
                min="1"
                max="7"
                value={data.onsiteDaysInOffice || ""}
                onChange={(e) => handleChange("onsiteDaysInOffice", parseInt(e.target.value) || "")}
                placeholder="Enter number of days"
                data-testid="input-onsite-days-in-office"
              />
            </div>
          </>
        )}

        <div className="space-y-2">
          <Label htmlFor="onsiteWorkShift">Work Shift *</Label>
          <Select
            value={data.onsiteWorkShift}
            onValueChange={(value) => handleChange("onsiteWorkShift", value)}
            disabled={isLoading}
          >
            <SelectTrigger id="onsiteWorkShift" data-testid="select-onsite-work-shift">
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
          <Label htmlFor="onsitePreferredTimezone">Preferred Timezone</Label>
          <Select
            value={data.onsitePreferredTimezone}
            onValueChange={(value) => handleChange("onsitePreferredTimezone", value)}
            disabled={isLoading}
          >
            <SelectTrigger id="onsitePreferredTimezone" data-testid="select-onsite-timezone">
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

      <div className="space-y-2">
        <Label htmlFor="onsiteAdditionalInstructions">Additional Instructions</Label>
        <Textarea
          id="onsiteAdditionalInstructions"
          value={data.onsiteAdditionalInstructions || ""}
          onChange={(e) => handleChange("onsiteAdditionalInstructions", e.target.value)}
          placeholder="Any specific instructions for onsite arrangement"
          rows={4}
          data-testid="textarea-onsite-additional-instructions"
        />
      </div>
    </div>
  );
}
