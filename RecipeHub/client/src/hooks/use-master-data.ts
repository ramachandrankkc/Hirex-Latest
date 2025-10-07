import { useQuery } from "@tanstack/react-query";
import type { JobTitle, Department, Skill, Certification, BusinessUnit, WorkShift, User } from "@shared/schema";

// Type definitions for work modes and timezones
interface WorkMode {
  id: string;
  name: string;
}

interface Timezone {
  id: string;
  name: string;
  value: string;
}

export function useMasterData() {
  const jobTitlesQuery = useQuery<JobTitle[]>({
    queryKey: ["/api/master/job-titles"],
  });

  const departmentsQuery = useQuery<Department[]>({
    queryKey: ["/api/master/departments"],
  });

  const skillsQuery = useQuery<Skill[]>({
    queryKey: ["/api/master/skills"],
  });

  const certificationsQuery = useQuery<Certification[]>({
    queryKey: ["/api/master/certifications"],
  });

  const businessUnitsQuery = useQuery<BusinessUnit[]>({
    queryKey: ["/api/master/business-units"],
  });

  const workShiftsQuery = useQuery<WorkShift[]>({
    queryKey: ["/api/master/work-shifts"],
  });

  const usersQuery = useQuery<Omit<User, 'password'>[]>({
    queryKey: ["/api/users"],
  });

  const workModesQuery = useQuery<WorkMode[]>({
    queryKey: ["/api/master/work-modes"],
  });

  const timezonesQuery = useQuery<Timezone[]>({
    queryKey: ["/api/master/timezones"],
  });

  const isLoading = 
    jobTitlesQuery.isLoading ||
    departmentsQuery.isLoading ||
    skillsQuery.isLoading ||
    certificationsQuery.isLoading ||
    businessUnitsQuery.isLoading ||
    workShiftsQuery.isLoading ||
    usersQuery.isLoading ||
    workModesQuery.isLoading ||
    timezonesQuery.isLoading;

  const isError = 
    jobTitlesQuery.isError ||
    departmentsQuery.isError ||
    skillsQuery.isError ||
    certificationsQuery.isError ||
    businessUnitsQuery.isError ||
    workShiftsQuery.isError ||
    usersQuery.isError ||
    workModesQuery.isError ||
    timezonesQuery.isError;

  return {
    jobTitles: jobTitlesQuery.data || [],
    departments: departmentsQuery.data || [],
    skills: skillsQuery.data || [],
    certifications: certificationsQuery.data || [],
    businessUnits: businessUnitsQuery.data || [],
    workShifts: workShiftsQuery.data || [],
    users: usersQuery.data || [],
    workModes: workModesQuery.data || [],
    timezones: timezonesQuery.data || [],
    isLoading,
    isError,
  };
}
