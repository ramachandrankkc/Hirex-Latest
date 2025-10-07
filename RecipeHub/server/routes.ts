import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertJobRequisitionSchema, insertUserSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // User Routes
  app.get("/api/users", async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      // Remove passwords from response for security
      const usersWithoutPasswords = users.map(({ password, ...user }) => user);
      res.json(usersWithoutPasswords);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  app.put("/api/users/:id", async (req, res) => {
    try {
      const updateData = insertUserSchema.partial().parse(req.body);
      const user = await storage.updateUser(req.params.id, updateData);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Error updating user:", error);
      res.status(400).json({ error: "Invalid user data" });
    }
  });

  // Job Requisition Routes
  app.get("/api/requisitions", async (req, res) => {
    try {
      const { status, department, search } = req.query;
      const requisitions = await storage.getRequisitions({
        status: status as string,
        department: department as string,
        search: search as string,
      });
      res.json(requisitions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch requisitions" });
    }
  });

  app.get("/api/requisitions/:id", async (req, res) => {
    try {
      const requisition = await storage.getRequisition(req.params.id);
      if (!requisition) {
        return res.status(404).json({ error: "Requisition not found" });
      }
      res.json(requisition);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch requisition" });
    }
  });

  app.post("/api/requisitions", async (req, res) => {
    try {
      // For now, use a mock user ID for createdBy
      const mockUserId = "mock-user-id";
      
      const requisitionData = {
        ...req.body,
        createdBy: mockUserId,
        status: req.body.status || "draft",
      };

      const requisition = await storage.createRequisition(requisitionData);
      res.status(201).json(requisition);
    } catch (error) {
      console.error("Error creating requisition:", error);
      res.status(500).json({ error: "Failed to create requisition" });
    }
  });

  app.put("/api/requisitions/:id", async (req, res) => {
    try {
      const requisition = await storage.updateRequisition(req.params.id, req.body);
      if (!requisition) {
        return res.status(404).json({ error: "Requisition not found" });
      }
      res.json(requisition);
    } catch (error) {
      console.error("Error updating requisition:", error);
      res.status(500).json({ error: "Failed to update requisition" });
    }
  });

  app.delete("/api/requisitions/:id", async (req, res) => {
    try {
      await storage.deleteRequisition(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete requisition" });
    }
  });

  // Master Data - Job Titles
  app.get("/api/master/job-titles", async (req, res) => {
    try {
      const jobTitles = await storage.getJobTitles();
      res.json(jobTitles);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch job titles" });
    }
  });

  app.post("/api/master/job-titles", async (req, res) => {
    try {
      const jobTitle = await storage.createJobTitle(req.body);
      res.status(201).json(jobTitle);
    } catch (error) {
      res.status(500).json({ error: "Failed to create job title" });
    }
  });

  // Master Data - Departments
  app.get("/api/master/departments", async (req, res) => {
    try {
      const depts = await storage.getDepartments();
      res.json(depts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch departments" });
    }
  });

  app.post("/api/master/departments", async (req, res) => {
    try {
      const dept = await storage.createDepartment(req.body);
      res.status(201).json(dept);
    } catch (error) {
      res.status(500).json({ error: "Failed to create department" });
    }
  });

  // Master Data - Skills
  app.get("/api/master/skills", async (req, res) => {
    try {
      const skillsList = await storage.getSkills();
      res.json(skillsList);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch skills" });
    }
  });

  app.post("/api/master/skills", async (req, res) => {
    try {
      const skill = await storage.createSkill(req.body);
      res.status(201).json(skill);
    } catch (error) {
      res.status(500).json({ error: "Failed to create skill" });
    }
  });

  // Master Data - Certifications
  app.get("/api/master/certifications", async (req, res) => {
    try {
      const certs = await storage.getCertifications();
      res.json(certs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch certifications" });
    }
  });

  app.post("/api/master/certifications", async (req, res) => {
    try {
      const cert = await storage.createCertification(req.body);
      res.status(201).json(cert);
    } catch (error) {
      res.status(500).json({ error: "Failed to create certification" });
    }
  });

  // Master Data - Business Units
  app.get("/api/master/business-units", async (req, res) => {
    try {
      const units = await storage.getBusinessUnits();
      res.json(units);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch business units" });
    }
  });

  app.post("/api/master/business-units", async (req, res) => {
    try {
      const unit = await storage.createBusinessUnit(req.body);
      res.status(201).json(unit);
    } catch (error) {
      res.status(500).json({ error: "Failed to create business unit" });
    }
  });

  // Master Data - Work Shifts
  app.get("/api/master/work-shifts", async (req, res) => {
    try {
      const shifts = await storage.getWorkShifts();
      res.json(shifts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch work shifts" });
    }
  });

  app.post("/api/master/work-shifts", async (req, res) => {
    try {
      const shift = await storage.createWorkShift(req.body);
      res.status(201).json(shift);
    } catch (error) {
      res.status(500).json({ error: "Failed to create work shift" });
    }
  });

  // Master Data - Work Modes (static data)
  app.get("/api/master/work-modes", async (req, res) => {
    try {
      const workModes = [
        { id: "1", name: "Remote" },
        { id: "2", name: "Hybrid" },
        { id: "3", name: "Work From Office (WFO)" },
      ];
      res.json(workModes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch work modes" });
    }
  });

  // Master Data - Timezones (static data)
  app.get("/api/master/timezones", async (req, res) => {
    try {
      const timezones = [
        { id: "1", name: "UTC", value: "UTC" },
        { id: "2", name: "Eastern Time (EST)", value: "EST" },
        { id: "3", name: "Pacific Time (PST)", value: "PST" },
        { id: "4", name: "India Standard Time (IST)", value: "IST" },
        { id: "5", name: "Greenwich Mean Time (GMT)", value: "GMT" },
        { id: "6", name: "Central European Time (CET)", value: "CET" },
        { id: "7", name: "Australian Eastern Time (AET)", value: "AET" },
      ];
      res.json(timezones);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch timezones" });
    }
  });

  // Stats endpoint for dashboard
  app.get("/api/stats", async (req, res) => {
    try {
      const allRequisitions = await storage.getRequisitions();
      const draftRequisitions = allRequisitions.filter(r => r.status === 'draft');
      const totalPositions = allRequisitions.reduce((sum, r) => sum + r.numberOfPositions, 0);

      res.json({
        totalRequisitions: allRequisitions.length,
        openPositions: totalPositions,
        draftRequisitions: draftRequisitions.length,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
