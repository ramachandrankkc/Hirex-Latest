import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";
import { useState } from "react";
import { useMasterData } from "@/hooks/use-master-data";

interface Step2Props {
  data: any;
  onChange: (data: any) => void;
}

export function Step2SkillsQualifications({ data, onChange }: Step2Props) {
  const { skills, certifications: masterCertifications, isLoading } = useMasterData();
  const [primarySkillInput, setPrimarySkillInput] = useState("");
  const [secondarySkillInput, setSecondarySkillInput] = useState("");
  const [certificationInput, setCertificationInput] = useState("");

  const handleChange = (field: string, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addSkill = (type: "primary" | "secondary", value: string) => {
    if (!value.trim()) return;
    const field = type === "primary" ? "primarySkills" : "secondarySkills";
    const current = data[field] || [];
    if (!current.includes(value)) {
      handleChange(field, [...current, value]);
    }
    if (type === "primary") setPrimarySkillInput("");
    else setSecondarySkillInput("");
  };

  const removeSkill = (type: "primary" | "secondary", value: string) => {
    const field = type === "primary" ? "primarySkills" : "secondarySkills";
    const current = data[field] || [];
    handleChange(field, current.filter((s: string) => s !== value));
  };

  const addCertification = (value: string) => {
    if (!value.trim()) return;
    const current = data.certifications || [];
    if (!current.includes(value)) {
      handleChange("certifications", [...current, value]);
    }
    setCertificationInput("");
  };

  const removeCertification = (value: string) => {
    const current = data.certifications || [];
    handleChange("certifications", current.filter((c: string) => c !== value));
  };


  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="primarySkill">Primary Skills *</Label>
          <div className="flex gap-2">
            <Select
              value={primarySkillInput}
              onValueChange={setPrimarySkillInput}
              disabled={isLoading}
            >
              <SelectTrigger data-testid="select-primary-skill">
                <SelectValue placeholder={isLoading ? "Loading..." : "Select skills"} />
              </SelectTrigger>
              <SelectContent>
                {skills.map((skill) => (
                  <SelectItem key={skill.id} value={skill.name}>
                    {skill.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="button"
              onClick={() => addSkill("primary", primarySkillInput)}
              disabled={!primarySkillInput}
              data-testid="button-add-primary-skill"
              className="hover-elevate active-elevate-2"
            >
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {(data.primarySkills || []).map((skill: string) => (
              <Badge key={skill} variant="secondary" className="gap-1 pr-1" data-testid={`badge-primary-skill-${skill}`}>
                {skill}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 hover:bg-transparent"
                  onClick={() => removeSkill("primary", skill)}
                  data-testid={`button-remove-primary-skill-${skill}`}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="secondarySkill">Secondary Skills</Label>
          <div className="flex gap-2">
            <Select
              value={secondarySkillInput}
              onValueChange={setSecondarySkillInput}
              disabled={isLoading}
            >
              <SelectTrigger data-testid="select-secondary-skill">
                <SelectValue placeholder={isLoading ? "Loading..." : "Select skills"} />
              </SelectTrigger>
              <SelectContent>
                {skills.map((skill) => (
                  <SelectItem key={skill.id} value={skill.name}>
                    {skill.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="button"
              onClick={() => addSkill("secondary", secondarySkillInput)}
              disabled={!secondarySkillInput}
              data-testid="button-add-secondary-skill"
              className="hover-elevate active-elevate-2"
            >
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {(data.secondarySkills || []).map((skill: string) => (
              <Badge key={skill} variant="outline" className="gap-1 pr-1" data-testid={`badge-secondary-skill-${skill}`}>
                {skill}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 hover:bg-transparent"
                  onClick={() => removeSkill("secondary", skill)}
                  data-testid={`button-remove-secondary-skill-${skill}`}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="certification">Certifications</Label>
          <div className="flex gap-2">
            <Select
              value={certificationInput}
              onValueChange={setCertificationInput}
              disabled={isLoading}
            >
              <SelectTrigger data-testid="select-certification">
                <SelectValue placeholder={isLoading ? "Loading..." : "Select certifications"} />
              </SelectTrigger>
              <SelectContent>
                {masterCertifications.map((cert) => (
                  <SelectItem key={cert.id} value={cert.name}>
                    {cert.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="button"
              onClick={() => addCertification(certificationInput)}
              disabled={!certificationInput}
              data-testid="button-add-certification"
              className="hover-elevate active-elevate-2"
            >
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {(data.certifications || []).map((cert: string) => (
              <Badge key={cert} variant="outline" className="gap-1 pr-1" data-testid={`badge-certification-${cert}`}>
                {cert}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 hover:bg-transparent"
                  onClick={() => removeCertification(cert)}
                  data-testid={`button-remove-certification-${cert}`}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="experience">Experience (Years) *</Label>
            <Input
              id="experience"
              type="number"
              min="0"
              value={data.experience || ""}
              onChange={(e) => handleChange("experience", parseInt(e.target.value) || "")}
              placeholder="Enter years"
              data-testid="input-experience"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="education">Education</Label>
            <Input
              id="education"
              value={data.education || ""}
              onChange={(e) => handleChange("education", e.target.value)}
              placeholder="e.g., Bachelor's in Computer Science"
              data-testid="input-education"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
