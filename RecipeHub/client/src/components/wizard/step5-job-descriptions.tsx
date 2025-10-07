import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Step5Props {
  data: any;
  onChange: (data: any) => void;
}

export function Step5JobDescriptions({ data, onChange }: Step5Props) {
  const handleChange = (field: string, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="jobPurpose">Job Purpose *</Label>
        <Textarea
          id="jobPurpose"
          value={data.jobPurpose || ""}
          onChange={(e) => handleChange("jobPurpose", e.target.value)}
          placeholder="Describe the main purpose of this job role"
          rows={4}
          data-testid="textarea-job-purpose"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="primaryDuties">Primary Duties *</Label>
        <Textarea
          id="primaryDuties"
          value={data.primaryDuties || ""}
          onChange={(e) => handleChange("primaryDuties", e.target.value)}
          placeholder="List the key responsibilities and duties"
          rows={4}
          data-testid="textarea-primary-duties"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="goodToHave">Good to Have</Label>
        <Textarea
          id="goodToHave"
          value={data.goodToHave || ""}
          onChange={(e) => handleChange("goodToHave", e.target.value)}
          placeholder="Additional skills or qualifications that would be beneficial"
          rows={4}
          data-testid="textarea-good-to-have"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="jobSpecifications">Job Specifications *</Label>
        <Textarea
          id="jobSpecifications"
          value={data.jobSpecifications || ""}
          onChange={(e) => handleChange("jobSpecifications", e.target.value)}
          placeholder="Detailed specifications and requirements for the role"
          rows={4}
          data-testid="textarea-job-specifications"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="additionalNotes">Additional Notes</Label>
        <Textarea
          id="additionalNotes"
          value={data.additionalNotes || ""}
          onChange={(e) => handleChange("additionalNotes", e.target.value)}
          placeholder="Any other information or notes"
          rows={4}
          data-testid="textarea-additional-notes"
        />
      </div>
    </div>
  );
}
