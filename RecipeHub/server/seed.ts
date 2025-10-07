import { db } from "./db";
import {
  users,
  jobTitles,
  departments,
  skills,
  certifications,
  businessUnits,
  workShifts,
} from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Seed Users
    const [testUser] = await db
      .insert(users)
      .values([
        {
          username: "johndoe",
          password: "password123",
          email: "john.doe@company.com",
          firstName: "John",
          lastName: "Doe",
          department: "Engineering",
          role: "admin",
        },
        {
          username: "janesmith",
          password: "password123",
          email: "jane.smith@company.com",
          firstName: "Jane",
          lastName: "Smith",
          department: "HR",
          role: "user",
        },
      ])
      .onConflictDoNothing()
      .returning();
    console.log("✅ Users seeded");

    // Seed Departments
    await db
      .insert(departments)
      .values([
        { name: "Engineering", description: "Software Development" },
        { name: "Marketing", description: "Marketing and Communications" },
        { name: "Sales", description: "Sales and Business Development" },
        { name: "Human Resources", description: "HR and Talent Management" },
        { name: "Finance", description: "Finance and Accounting" },
      ])
      .onConflictDoNothing();
    console.log("✅ Departments seeded");

    // Seed Job Titles
    await db
      .insert(jobTitles)
      .values([
        { title: "Software Engineer", category: "Engineering" },
        { title: "Senior Developer", category: "Engineering" },
        { title: "Project Manager", category: "Management" },
        { title: "Data Analyst", category: "Analytics" },
        { title: "Product Manager", category: "Product" },
        { title: "UX Designer", category: "Design" },
        { title: "DevOps Engineer", category: "Engineering" },
        { title: "QA Engineer", category: "Quality Assurance" },
      ])
      .onConflictDoNothing();
    console.log("✅ Job titles seeded");

    // Seed Skills
    await db
      .insert(skills)
      .values([
        { name: "JavaScript", category: "Programming" },
        { name: "TypeScript", category: "Programming" },
        { name: "React", category: "Frontend" },
        { name: "Node.js", category: "Backend" },
        { name: "Python", category: "Programming" },
        { name: "Java", category: "Programming" },
        { name: "SQL", category: "Database" },
        { name: "MongoDB", category: "Database" },
        { name: "AWS", category: "Cloud" },
        { name: "Docker", category: "DevOps" },
        { name: "Kubernetes", category: "DevOps" },
        { name: "Git", category: "Tools" },
        { name: "REST API", category: "Backend" },
        { name: "GraphQL", category: "Backend" },
      ])
      .onConflictDoNothing();
    console.log("✅ Skills seeded");

    // Seed Certifications
    await db
      .insert(certifications)
      .values([
        { name: "AWS Certified Solutions Architect", provider: "Amazon Web Services" },
        { name: "PMP", provider: "Project Management Institute" },
        { name: "Scrum Master", provider: "Scrum Alliance" },
        { name: "Google Cloud Professional", provider: "Google Cloud" },
        { name: "Microsoft Certified Azure Developer", provider: "Microsoft" },
      ])
      .onConflictDoNothing();
    console.log("✅ Certifications seeded");

    // Seed Business Units
    await db
      .insert(businessUnits)
      .values([
        { name: "Technology", description: "Technology and IT Services" },
        { name: "Finance", description: "Financial Services" },
        { name: "Healthcare", description: "Healthcare and Medical" },
        { name: "Retail", description: "Retail and E-commerce" },
        { name: "Manufacturing", description: "Manufacturing and Production" },
      ])
      .onConflictDoNothing();
    console.log("✅ Business units seeded");

    // Seed Work Shifts
    await db
      .insert(workShifts)
      .values([
        { name: "Morning (9 AM - 5 PM)", startTime: "09:00", endTime: "17:00" },
        { name: "Evening (2 PM - 10 PM)", startTime: "14:00", endTime: "22:00" },
        { name: "Night (10 PM - 6 AM)", startTime: "22:00", endTime: "06:00" },
        { name: "Rotational", startTime: null, endTime: null },
      ])
      .onConflictDoNothing();
    console.log("✅ Work shifts seeded");

    console.log("🎉 Database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

seed()
  .then(() => process.exit(0))
  .catch(() => process.exit(1));
