import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, Save, Send, Check, Loader2 } from "lucide-react";
import { Step1BasicDetails } from "@/components/wizard/step1-basic-details";
import { Step2SkillsQualifications } from "@/components/wizard/step2-skills-qualifications";
import { Step3ProjectClient } from "@/components/wizard/step3-project-client";
import { Step4LocationShift } from "@/components/wizard/step4-location-shift";
import { Step5JobDescriptions } from "@/components/wizard/step5-job-descriptions";
import { Step6OnsiteSpecific } from "@/components/wizard/step6-onsite-specific";
import { useToast } from "@/hooks/use-toast";

export default function CreateRequisition() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [workArrangement, setWorkArrangement] = useState<"offshore" | "onsite">("offshore");
  const [formData, setFormData] = useState<any>({});
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [requisitionId, setRequisitionId] = useState<string | null>(null);

  const totalSteps = workArrangement === "offshore" ? 5 : 6;

  const steps = [
    { number: 1, title: "Basic Details", component: Step1BasicDetails },
    { number: 2, title: "Skills & Qualifications", component: Step2SkillsQualifications },
    { number: 3, title: "Project & Client", component: Step3ProjectClient },
    { number: 4, title: "Location & Shift", component: Step4LocationShift },
    { number: 5, title: "Job Descriptions", component: Step5JobDescriptions },
    ...(workArrangement === "onsite"
      ? [{ number: 6, title: "Onsite Specific", component: Step6OnsiteSpecific }]
      : []),
  ];

  const saveMutation = useMutation({
    mutationFn: async (data: any) => {
      const payload = {
        ...data,
        workArrangement,
        status: "draft",
        lastSavedStep: currentStep,
      };

      if (requisitionId) {
        return apiRequest("PUT", `/api/requisitions/${requisitionId}`, payload);
      } else {
        return apiRequest("POST", "/api/requisitions", payload);
      }
    },
    onSuccess: (data) => {
      if (!requisitionId && data.id) {
        setRequisitionId(data.id);
      }
      setLastSaved(new Date());
      queryClient.invalidateQueries({ queryKey: ["/api/requisitions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Draft saved",
        description: "Your progress has been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save draft.",
        variant: "destructive",
      });
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: any) => {
      const payload = {
        ...data,
        workArrangement,
        status: "submitted",
      };

      if (requisitionId) {
        return apiRequest("PUT", `/api/requisitions/${requisitionId}`, payload);
      } else {
        return apiRequest("POST", "/api/requisitions", payload);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/requisitions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Requisition submitted",
        description: "Your job requisition has been submitted for review.",
      });
      setTimeout(() => setLocation("/"), 1500);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit requisition.",
        variant: "destructive",
      });
    },
  });

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaveAndContinue = async () => {
    saveMutation.mutate(formData);
  };

  const handleSubmit = async () => {
    submitMutation.mutate(formData);
  };

  const updateFormData = (stepData: any) => {
    setFormData({ ...formData, ...stepData });
  };

  const CurrentStepComponent = steps[currentStep - 1].component;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold" data-testid="text-page-title">
              Create Job Requisition
            </h1>
            <p className="text-muted-foreground mt-1">
              Step {currentStep} of {totalSteps}
            </p>
          </div>
          {lastSaved && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-success" />
              <span>Last saved {lastSaved.toLocaleTimeString()}</span>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <Progress value={(currentStep / totalSteps) * 100} className="h-2" />
          <div className="flex justify-between">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors ${
                    step.number < currentStep
                      ? "border-primary bg-primary text-primary-foreground"
                      : step.number === currentStep
                      ? "border-primary bg-background text-primary"
                      : "border-border bg-background text-muted-foreground"
                  }`}
                  data-testid={`step-indicator-${step.number}`}
                >
                  {step.number < currentStep ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    step.number
                  )}
                </div>
                <span className="text-xs text-muted-foreground hidden md:block">
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Work Arrangement Selection (Step 1 only) */}
        {currentStep === 1 && (
          <Card className="p-6">
            <div className="space-y-3">
              <label className="text-sm font-medium">Work Arrangement *</label>
              <div className="flex gap-4">
                <Button
                  type="button"
                  variant={workArrangement === "offshore" ? "default" : "outline"}
                  onClick={() => setWorkArrangement("offshore")}
                  className="flex-1 hover-elevate active-elevate-2"
                  data-testid="button-offshore"
                >
                  Offshore
                </Button>
                <Button
                  type="button"
                  variant={workArrangement === "onsite" ? "default" : "outline"}
                  onClick={() => setWorkArrangement("onsite")}
                  className="flex-1 hover-elevate active-elevate-2"
                  data-testid="button-onsite"
                >
                  Onsite
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Step Content */}
        <Card className="p-6">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold" data-testid={`text-step-title-${currentStep}`}>
                {steps[currentStep - 1].title}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Fill in the required information below
              </p>
            </div>
            <CurrentStepComponent
              data={formData}
              onChange={updateFormData}
              workArrangement={workArrangement}
            />
          </div>
        </Card>

        {/* Navigation */}
        <div className="sticky bottom-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t p-4 -mx-6">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentStep === 1}
              className="gap-2 hover-elevate active-elevate-2"
              data-testid="button-prev"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleSaveAndContinue}
                disabled={saveMutation.isPending}
                className="gap-2 hover-elevate active-elevate-2"
                data-testid="button-save-continue"
              >
                {saveMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Save & Continue
              </Button>

              {currentStep < totalSteps ? (
                <Button
                  onClick={handleNext}
                  className="gap-2 hover-elevate active-elevate-2"
                  data-testid="button-next"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={submitMutation.isPending}
                  className="gap-2 hover-elevate active-elevate-2"
                  data-testid="button-submit"
                >
                  {submitMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  Submit
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
