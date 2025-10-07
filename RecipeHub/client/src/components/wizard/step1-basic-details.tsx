import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { useMasterData } from "@/hooks/use-master-data";

interface Step1Props {
  data: any;
  onChange: (data: any) => void;
  workArrangement: string;
}

export function Step1BasicDetails({ data, onChange, workArrangement }: Step1Props) {
  const { jobTitles, departments, users, isLoading } = useMasterData();
  
  const handleChange = (field: string, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="jobType">Job Type *</Label>
          <Select
            value={data.jobType}
            onValueChange={(value) => handleChange("jobType", value)}
          >
            <SelectTrigger id="jobType" data-testid="select-job-type">
              <SelectValue placeholder="Select job type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="permanent">Permanent</SelectItem>
              <SelectItem value="contract">Contract</SelectItem>
              <SelectItem value="consultant">Consultant</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="jobTitle">Job Title *</Label>
          <Select
            value={data.jobTitle}
            onValueChange={(value) => handleChange("jobTitle", value)}
            disabled={isLoading}
          >
            <SelectTrigger id="jobTitle" data-testid="select-job-title">
              <SelectValue placeholder={isLoading ? "Loading..." : "Select job title"} />
            </SelectTrigger>
            <SelectContent>
              {jobTitles.map((title) => (
                <SelectItem key={title.id} value={title.title}>
                  {title.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="requestedDate">Requested Date *</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal hover-elevate active-elevate-2"
                data-testid="button-requested-date"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {data.requestedDate ? (
                  format(new Date(data.requestedDate), "PPP")
                ) : (
                  <span className="text-muted-foreground">Pick a date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={data.requestedDate ? new Date(data.requestedDate) : undefined}
                onSelect={(date) => handleChange("requestedDate", date?.toISOString())}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label htmlFor="department">Department *</Label>
          <Select
            value={data.department}
            onValueChange={(value) => handleChange("department", value)}
            disabled={isLoading}
          >
            <SelectTrigger id="department" data-testid="select-department">
              <SelectValue placeholder={isLoading ? "Loading..." : "Select department"} />
            </SelectTrigger>
            <SelectContent>
              {departments.map((dept) => (
                <SelectItem key={dept.id} value={dept.name}>
                  {dept.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="requestedBy">Requested By *</Label>
          <Select
            value={data.requestedBy}
            onValueChange={(value) => handleChange("requestedBy", value)}
            disabled={isLoading}
          >
            <SelectTrigger id="requestedBy" data-testid="select-requested-by">
              <SelectValue placeholder={isLoading ? "Loading..." : "Select user"} />
            </SelectTrigger>
            <SelectContent>
              {users.map((user) => (
                <SelectItem key={user.id} value={user.fullName || user.username}>
                  {user.fullName || user.username}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="hiringManager">Hiring Manager *</Label>
          <Select
            value={data.hiringManager}
            onValueChange={(value) => handleChange("hiringManager", value)}
            disabled={isLoading}
          >
            <SelectTrigger id="hiringManager" data-testid="select-hiring-manager">
              <SelectValue placeholder={isLoading ? "Loading..." : "Select manager"} />
            </SelectTrigger>
            <SelectContent>
              {users.map((user) => (
                <SelectItem key={user.id} value={user.fullName || user.username}>
                  {user.fullName || user.username}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="numberOfPositions">Number of Positions *</Label>
          <Input
            id="numberOfPositions"
            type="number"
            min="1"
            value={data.numberOfPositions || ""}
            onChange={(e) => handleChange("numberOfPositions", parseInt(e.target.value) || "")}
            placeholder="Enter number"
            data-testid="input-number-of-positions"
          />
        </div>

        {workArrangement === "offshore" ? (
          <>
            <div className="space-y-2">
              <Label>Expected Onboarding Start *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal hover-elevate active-elevate-2"
                    data-testid="button-onboarding-start"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {data.onboardingStart ? (
                      format(new Date(data.onboardingStart), "PPP")
                    ) : (
                      <span className="text-muted-foreground">Pick start date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={data.onboardingStart ? new Date(data.onboardingStart) : undefined}
                    onSelect={(date) => handleChange("onboardingStart", date?.toISOString())}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label>Expected Onboarding End *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal hover-elevate active-elevate-2"
                    data-testid="button-onboarding-end"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {data.onboardingEnd ? (
                      format(new Date(data.onboardingEnd), "PPP")
                    ) : (
                      <span className="text-muted-foreground">Pick end date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={data.onboardingEnd ? new Date(data.onboardingEnd) : undefined}
                    onSelect={(date) => handleChange("onboardingEnd", date?.toISOString())}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </>
        ) : (
          <div className="space-y-2">
            <Label>Ideal Start Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal hover-elevate active-elevate-2"
                  data-testid="button-ideal-start-date"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {data.idealStartDate ? (
                    format(new Date(data.idealStartDate), "PPP")
                  ) : (
                    <span className="text-muted-foreground">Pick date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={data.idealStartDate ? new Date(data.idealStartDate) : undefined}
                  onSelect={(date) => handleChange("idealStartDate", date?.toISOString())}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="billable">Billable *</Label>
          <Select
            value={data.billable}
            onValueChange={(value) => handleChange("billable", value)}
          >
            <SelectTrigger id="billable" data-testid="select-billable">
              <SelectValue placeholder="Select option" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yes">Yes</SelectItem>
              <SelectItem value="no">No</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {data.billable === "yes" && (
          <div className="space-y-2">
            <Label htmlFor="clientBillingRate">Client Billing Rate *</Label>
            <Input
              id="clientBillingRate"
              type="number"
              step="0.01"
              value={data.clientBillingRate || ""}
              onChange={(e) => handleChange("clientBillingRate", e.target.value)}
              placeholder="Enter rate"
              data-testid="input-billing-rate"
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="budgetMin">Total Budget Min</Label>
          <Input
            id="budgetMin"
            type="number"
            step="0.01"
            value={data.budgetMin || ""}
            onChange={(e) => handleChange("budgetMin", e.target.value)}
            placeholder="Minimum budget"
            data-testid="input-budget-min"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="budgetMax">Total Budget Max</Label>
          <Input
            id="budgetMax"
            type="number"
            step="0.01"
            value={data.budgetMax || ""}
            onChange={(e) => handleChange("budgetMax", e.target.value)}
            placeholder="Maximum budget"
            data-testid="input-budget-max"
          />
        </div>

        {workArrangement === "offshore" && (
          <>
            <div className="space-y-2">
              <Label htmlFor="salaryMin">Expected Salary Min</Label>
              <Input
                id="salaryMin"
                type="number"
                step="0.01"
                value={data.salaryMin || ""}
                onChange={(e) => handleChange("salaryMin", e.target.value)}
                placeholder="Minimum salary"
                data-testid="input-salary-min"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="salaryMax">Expected Salary Max</Label>
              <Input
                id="salaryMax"
                type="number"
                step="0.01"
                value={data.salaryMax || ""}
                onChange={(e) => handleChange("salaryMax", e.target.value)}
                placeholder="Maximum salary"
                data-testid="input-salary-max"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
