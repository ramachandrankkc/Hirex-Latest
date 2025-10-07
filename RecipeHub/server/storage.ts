import {
  users,
  jobRequisitions,
  jobTitles,
  departments,
  skills,
  certifications,
  businessUnits,
  workShifts,
  type User,
  type InsertUser,
  type JobRequisition,
  type InsertJobRequisition,
  type JobTitle,
  type InsertJobTitle,
  type Department,
  type InsertDepartment,
  type Skill,
  type InsertSkill,
  type Certification,
  type InsertCertification,
  type BusinessUnit,
  type InsertBusinessUnit,
  type WorkShift,
  type InsertWorkShift,
} from "@shared/schema";
import { db } from "./db";
import { eq, like, and, or, desc, sql } from "drizzle-orm";

export interface IStorage {
  // Users
  getAllUsers(): Promise<User[]>;
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;

  // Job Requisitions
  getRequisitions(filters?: {
    status?: string;
    department?: string;
    search?: string;
  }): Promise<JobRequisition[]>;
  getRequisition(id: string): Promise<JobRequisition | undefined>;
  createRequisition(req: InsertJobRequisition): Promise<JobRequisition>;
  updateRequisition(id: string, req: Partial<InsertJobRequisition>): Promise<JobRequisition | undefined>;
  deleteRequisition(id: string): Promise<boolean>;

  // Master Data - Job Titles
  getJobTitles(): Promise<JobTitle[]>;
  createJobTitle(title: InsertJobTitle): Promise<JobTitle>;

  // Master Data - Departments
  getDepartments(): Promise<Department[]>;
  createDepartment(dept: InsertDepartment): Promise<Department>;

  // Master Data - Skills
  getSkills(): Promise<Skill[]>;
  createSkill(skill: InsertSkill): Promise<Skill>;

  // Master Data - Certifications
  getCertifications(): Promise<Certification[]>;
  createCertification(cert: InsertCertification): Promise<Certification>;

  // Master Data - Business Units
  getBusinessUnits(): Promise<BusinessUnit[]>;
  createBusinessUnit(unit: InsertBusinessUnit): Promise<BusinessUnit>;

  // Master Data - Work Shifts
  getWorkShifts(): Promise<WorkShift[]>;
  createWorkShift(shift: InsertWorkShift): Promise<WorkShift>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: string, userData: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...userData })
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  // Job Requisitions
  async getRequisitions(filters?: {
    status?: string;
    department?: string;
    search?: string;
  }): Promise<JobRequisition[]> {
    let query = db.select().from(jobRequisitions);

    const conditions = [];
    
    if (filters?.status && filters.status !== "all") {
      conditions.push(eq(jobRequisitions.status, filters.status));
    }
    
    if (filters?.department && filters.department !== "all") {
      conditions.push(eq(jobRequisitions.department, filters.department));
    }
    
    if (filters?.search) {
      conditions.push(
        or(
          like(jobRequisitions.jobTitle, `%${filters.search}%`),
          like(jobRequisitions.requisitionNumber, `%${filters.search}%`),
          like(jobRequisitions.department, `%${filters.search}%`)
        )
      );
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as typeof query;
    }

    const results = await query.orderBy(desc(jobRequisitions.createdAt));
    return results;
  }

  async getRequisition(id: string): Promise<JobRequisition | undefined> {
    const [requisition] = await db
      .select()
      .from(jobRequisitions)
      .where(eq(jobRequisitions.id, id));
    return requisition || undefined;
  }

  async createRequisition(req: InsertJobRequisition): Promise<JobRequisition> {
    // Generate requisition number
    const count = await db.select({ count: sql<number>`count(*)` }).from(jobRequisitions);
    const requisitionNumber = `REQ-${String(Number(count[0].count) + 1).padStart(6, '0')}`;

    const [requisition] = await db
      .insert(jobRequisitions)
      .values({
        ...req,
        requisitionNumber,
        updatedAt: new Date(),
      })
      .returning();
    return requisition;
  }

  async updateRequisition(id: string, req: Partial<InsertJobRequisition>): Promise<JobRequisition | undefined> {
    const [requisition] = await db
      .update(jobRequisitions)
      .set({
        ...req,
        updatedAt: new Date(),
      })
      .where(eq(jobRequisitions.id, id))
      .returning();
    return requisition || undefined;
  }

  async deleteRequisition(id: string): Promise<boolean> {
    const result = await db
      .delete(jobRequisitions)
      .where(eq(jobRequisitions.id, id));
    return true;
  }

  // Master Data - Job Titles
  async getJobTitles(): Promise<JobTitle[]> {
    return await db.select().from(jobTitles);
  }

  async createJobTitle(title: InsertJobTitle): Promise<JobTitle> {
    const [jobTitle] = await db.insert(jobTitles).values(title).returning();
    return jobTitle;
  }

  // Master Data - Departments
  async getDepartments(): Promise<Department[]> {
    return await db.select().from(departments);
  }

  async createDepartment(dept: InsertDepartment): Promise<Department> {
    const [department] = await db.insert(departments).values(dept).returning();
    return department;
  }

  // Master Data - Skills
  async getSkills(): Promise<Skill[]> {
    return await db.select().from(skills);
  }

  async createSkill(skill: InsertSkill): Promise<Skill> {
    const [newSkill] = await db.insert(skills).values(skill).returning();
    return newSkill;
  }

  // Master Data - Certifications
  async getCertifications(): Promise<Certification[]> {
    return await db.select().from(certifications);
  }

  async createCertification(cert: InsertCertification): Promise<Certification> {
    const [certification] = await db.insert(certifications).values(cert).returning();
    return certification;
  }

  // Master Data - Business Units
  async getBusinessUnits(): Promise<BusinessUnit[]> {
    return await db.select().from(businessUnits);
  }

  async createBusinessUnit(unit: InsertBusinessUnit): Promise<BusinessUnit> {
    const [businessUnit] = await db.insert(businessUnits).values(unit).returning();
    return businessUnit;
  }

  // Master Data - Work Shifts
  async getWorkShifts(): Promise<WorkShift[]> {
    return await db.select().from(workShifts);
  }

  async createWorkShift(shift: InsertWorkShift): Promise<WorkShift> {
    const [workShift] = await db.insert(workShifts).values(shift).returning();
    return workShift;
  }
}

export const storage = new DatabaseStorage();
