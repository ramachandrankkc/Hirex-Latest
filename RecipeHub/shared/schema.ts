import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal, date, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  department: text("department"),
  role: text("role").notNull().default('user'),
  avatar: text("avatar"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Job Requisitions table
export const jobRequisitions = pgTable("job_requisitions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  requisitionNumber: text("requisition_number").notNull().unique(),
  status: text("status").notNull().default('draft'), // draft, submitted, approved, rejected
  workArrangement: text("work_arrangement").notNull(), // offshore, onsite
  
  // Step 1: Basic Details
  jobType: text("job_type").notNull(), // Permanent, Contract, Consultant
  jobTitle: text("job_title").notNull(),
  requestedDate: date("requested_date").notNull(),
  department: text("department").notNull(),
  requestedBy: varchar("requested_by").notNull(),
  hiringManager: varchar("hiring_manager").notNull(),
  numberOfPositions: integer("number_of_positions").notNull(),
  expectedOnboardingStart: date("expected_onboarding_start"),
  expectedOnboardingEnd: date("expected_onboarding_end"),
  idealStartDate: date("ideal_start_date"),
  billable: boolean("billable").notNull(),
  clientBillingRate: decimal("client_billing_rate", { precision: 10, scale: 2 }),
  totalBudgetMin: decimal("total_budget_min", { precision: 12, scale: 2 }),
  totalBudgetMax: decimal("total_budget_max", { precision: 12, scale: 2 }),
  expectedSalaryMin: decimal("expected_salary_min", { precision: 12, scale: 2 }),
  expectedSalaryMax: decimal("expected_salary_max", { precision: 12, scale: 2 }),
  
  // Step 2: Skills & Qualifications
  primarySkills: text("primary_skills").array().notNull(),
  secondarySkills: text("secondary_skills").array(),
  certifications: text("certifications").array(),
  experience: integer("experience").notNull(),
  education: text("education"),
  
  // Step 3: Project & Client Information
  projectName: text("project_name").notNull(),
  clientName: text("client_name").notNull(),
  businessUnit: text("business_unit").notNull(),
  projectLocation: text("project_location"),
  
  // Step 4: Location & Shift Details (for Offshore)
  workMode: text("work_mode"),
  location: text("location"),
  daysInOffice: integer("days_in_office"),
  workShift: text("work_shift"),
  preferredTimezone: text("preferred_timezone"),
  
  // Step 5: Job Descriptions & Expectations
  jobPurpose: text("job_purpose").notNull(),
  primaryDuties: text("primary_duties").notNull(),
  goodToHave: text("good_to_have"),
  jobSpecifications: text("job_specifications").notNull(),
  additionalNotes: text("additional_notes"),
  
  // Step 6: Onsite Specific (only for Onsite)
  onsiteWorkMode: text("onsite_work_mode"),
  onsiteLocation: text("onsite_location"),
  onsiteDaysInOffice: integer("onsite_days_in_office"),
  onsiteWorkShift: text("onsite_work_shift"),
  onsitePreferredTimezone: text("onsite_preferred_timezone"),
  onsiteAdditionalInstructions: text("onsite_additional_instructions"),
  
  // Metadata
  createdBy: varchar("created_by").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  lastSavedStep: integer("last_saved_step").default(1),
});

// Master Data Tables
export const jobTitles = pgTable("job_titles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull().unique(),
  category: text("category"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const departments = pgTable("departments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const skills = pgTable("skills", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  category: text("category"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const certifications = pgTable("certifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  provider: text("provider"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const businessUnits = pgTable("business_units", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const workShifts = pgTable("work_shifts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  startTime: text("start_time"),
  endTime: text("end_time"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  requisitionsCreated: many(jobRequisitions, { relationName: "createdBy" }),
  requisitionsRequested: many(jobRequisitions, { relationName: "requestedBy" }),
  requisitionsManaged: many(jobRequisitions, { relationName: "hiringManager" }),
}));

export const jobRequisitionsRelations = relations(jobRequisitions, ({ one }) => ({
  creator: one(users, {
    fields: [jobRequisitions.createdBy],
    references: [users.id],
    relationName: "createdBy",
  }),
  requester: one(users, {
    fields: [jobRequisitions.requestedBy],
    references: [users.id],
    relationName: "requestedBy",
  }),
  manager: one(users, {
    fields: [jobRequisitions.hiringManager],
    references: [users.id],
    relationName: "hiringManager",
  }),
}));

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertJobRequisitionSchema = createInsertSchema(jobRequisitions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  requisitionNumber: true,
});

export const insertJobTitleSchema = createInsertSchema(jobTitles).omit({
  id: true,
  createdAt: true,
});

export const insertDepartmentSchema = createInsertSchema(departments).omit({
  id: true,
  createdAt: true,
});

export const insertSkillSchema = createInsertSchema(skills).omit({
  id: true,
  createdAt: true,
});

export const insertCertificationSchema = createInsertSchema(certifications).omit({
  id: true,
  createdAt: true,
});

export const insertBusinessUnitSchema = createInsertSchema(businessUnits).omit({
  id: true,
  createdAt: true,
});

export const insertWorkShiftSchema = createInsertSchema(workShifts).omit({
  id: true,
  createdAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertJobRequisition = z.infer<typeof insertJobRequisitionSchema>;
export type JobRequisition = typeof jobRequisitions.$inferSelect;

export type InsertJobTitle = z.infer<typeof insertJobTitleSchema>;
export type JobTitle = typeof jobTitles.$inferSelect;

export type InsertDepartment = z.infer<typeof insertDepartmentSchema>;
export type Department = typeof departments.$inferSelect;

export type InsertSkill = z.infer<typeof insertSkillSchema>;
export type Skill = typeof skills.$inferSelect;

export type InsertCertification = z.infer<typeof insertCertificationSchema>;
export type Certification = typeof certifications.$inferSelect;

export type InsertBusinessUnit = z.infer<typeof insertBusinessUnitSchema>;
export type BusinessUnit = typeof businessUnits.$inferSelect;

export type InsertWorkShift = z.infer<typeof insertWorkShiftSchema>;
export type WorkShift = typeof workShifts.$inferSelect;
